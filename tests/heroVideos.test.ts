import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test, type TestContext } from 'node:test'
import type { Payload } from 'payload'

import { syncHeroVideos } from '@/lib/heroVideos/deploy'
import { resolveHeroVideos, selectedVideos, selectionChanged } from '@/lib/heroVideos/videos'

import { copyVideo } from '../scripts/heroVideoFiles'

const video = {
  id: 1,
  alt: 'House',
  url: 'https://store.public.blob.vercel-storage.com/house.mp4',
  createdAt: '2026-12-15',
  updatedAt: '2026-12-15',
  filesize: 4,
  mimeType: 'video/mp4',
}
const hero = { id: 1, title: 'Under One Roof', poster: 4, video }
const copy = { ...video, source: video.url, path: '/hero-videos/house.mp4', etag: '"original"' }

test('IDs and populated relationships match, even with a shared video', async () => {
  assert.equal(selectionChanged({ video: 1 }, hero), false)
  assert.equal(selectionChanged(hero, { ...hero, videoPortrait: 2 }), true)
  assert.equal(selectionChanged(hero, { video: null }), true)
  const shared = { ...hero, videoPortrait: video }
  assert.equal(selectedVideos(shared).length, 1)
  const result = await resolveHeroVideos(shared, [copy])
  assert.equal(result.needsBuild, false)
  assert.equal(result.hero.videoPortrait?.url, copy.path)
  assert.equal(result.hero.video?.url, copy.path)
})

test('only the missing orientation uses Blob until the next successful build', async () => {
  const portrait = { ...video, id: 2, url: video.url.replace('house', 'portrait') }
  const result = await resolveHeroVideos({ ...hero, videoPortrait: portrait }, [copy])
  assert.equal(result.needsBuild, true)
  assert.equal(result.hero.video?.url, copy.path)
  assert.equal(result.hero.videoPortrait?.url, portrait.url + '?v=' + portrait.updatedAt)
  const removed = await resolveHeroVideos({ ...hero, video: null }, [copy])
  assert.equal(removed.hero.video, null)
  assert.equal(removed.needsBuild, true)
})

test('same name and size distinguish metadata edits from file replacements', async (t) => {
  const edited = { ...hero, video: { ...video, updatedAt: '2026-12-16' } }
  let etag = copy.etag
  t.mock.method(globalThis, 'fetch', async (_url: string, options: RequestInit) => {
    assert.equal(options.method, 'HEAD')
    return new Response(null, { headers: { etag } })
  })
  assert.equal((await resolveHeroVideos(edited, [copy])).needsBuild, false)
  etag = '"replacement"'
  const result = await resolveHeroVideos(edited, [copy])
  assert.equal(result.needsBuild, true)
  assert.equal(result.hero.video?.url, video.url + '?v=2026-12-16')
})

test('only complete files from Blob become content-addressed assets', async (t) => {
  const dir = await mkdtemp(path.join(tmpdir(), 'hero-videos-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  let body = '1234'
  const fetchMock = t.mock.method(
    globalThis,
    'fetch',
    async () => new Response(body, { headers: { 'content-type': 'video/mp4', etag: copy.etag } }),
  )
  await assert.rejects(copyVideo({ ...video, url: 'https://example.com/a.mp4' }, dir))
  assert.equal(fetchMock.mock.callCount(), 0)
  const original = await copyVideo(video, dir)
  assert.equal(await readFile(path.join(dir, path.basename(original.path)), 'utf8'), body)
  assert.equal(original.etag, copy.etag)
  body = '5678'
  assert.notEqual((await copyVideo(video, dir)).path, original.path)
  body = '12'
  await assert.rejects(copyVideo(video, dir), /Incomplete/)
})

function productionHook(t: TestContext) {
  const env = { ...process.env }
  t.after(() => {
    process.env = env
  })
  process.env.VERCEL_ENV = 'production'
  process.env.HERO_VIDEO_DEPLOY_HOOK_URL =
    'https://api.vercel.com/v1/integrations/deploy/prj_test/mock'
}

test('a recovered version check refreshes cached fallback HTML without a build', async (t) => {
  productionHook(t)
  const edited = { ...hero, video: { ...video, updatedAt: '2026-12-16' } }
  const payload = { findGlobal: async () => edited } as unknown as Payload
  let status = 503
  const requests = t.mock.method(
    globalThis,
    'fetch',
    async (_url: string, options: RequestInit) => {
      assert.equal(options.method, 'HEAD')
      return new Response(null, { status, headers: { etag: copy.etag } })
    },
  )
  assert.equal(
    (await resolveHeroVideos(edited, [copy])).hero.video?.url,
    video.url + '?v=2026-12-16',
  )
  status = 200
  assert.equal(await syncHeroVideos(payload, undefined, [copy]), 'refresh')
  assert.equal((await resolveHeroVideos(edited, [copy])).hero.video?.url, copy.path)
  assert.equal(requests.mock.callCount(), 3)
})

test('changing the old file after switching videos does not request a second build', async (t) => {
  productionHook(t)
  const next = { ...hero, video: { ...video, id: 2 } }
  const payload = { findGlobal: async () => next } as unknown as Payload
  const post = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ job: { id: 'test' } }),
  )
  assert.equal(await syncHeroVideos(payload, undefined, [copy]), 'requested')
  assert.equal(await syncHeroVideos(payload, video.id, [copy]), 'unrelated')
  assert.equal(post.mock.callCount(), 1)
})

test('only production requests a deployment and the next check retries failures', async (t) => {
  productionHook(t)
  const payload = { findGlobal: async () => hero } as unknown as Payload
  let status = 503
  const post = t.mock.method(globalThis, 'fetch', async (_url: string, options: RequestInit) => {
    assert.equal(options.method, 'POST')
    return Response.json({ job: { id: 'test' } }, { status })
  })
  const hook = process.env.HERO_VIDEO_DEPLOY_HOOK_URL
  delete process.env.HERO_VIDEO_DEPLOY_HOOK_URL
  assert.equal(await syncHeroVideos(payload), 'disabled')
  process.env.HERO_VIDEO_DEPLOY_HOOK_URL = hook
  process.env.VERCEL_ENV = 'preview'
  assert.equal(await syncHeroVideos(payload), 'disabled')
  process.env.VERCEL_ENV = 'production'
  assert.equal(await syncHeroVideos(payload, 999), 'unrelated')
  assert.equal(post.mock.callCount(), 0)
  assert.equal(await syncHeroVideos(payload, video.id), 'failed')
  status = 201
  assert.equal(await syncHeroVideos(payload), 'requested')
  assert.equal(post.mock.callCount(), 2)
})
