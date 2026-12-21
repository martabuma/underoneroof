'use client'

import { LockKeyhole } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { OpenInMapsButton } from './OpenInMapsButton'
import { useMapInteraction } from './useMapInteraction'

type MyMapsEmbedProps = { href: string }

export function MyMapsEmbed({ href }: MyMapsEmbedProps) {
  const { containerRef, src, active, activate } = useMapInteraction()

  return (
    <div
      ref={containerRef}
      className={cn('absolute inset-0', !active && 'touch-pan-x touch-pan-y')}
    >
      {!active && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-sea/35">
          <Button
            type="button"
            disabled={!src}
            variant="light"
            onClick={activate}
            className="cursor-pointer bg-sea text-sand shadow-soft after:absolute after:inset-0 hover:bg-sea-soft active:scale-none disabled:invisible"
          >
            <LockKeyhole />
            <span className="pointer-coarse:hidden">Click to activate map</span>
            <span className="hidden pointer-coarse:inline">Tap to activate map</span>
          </Button>
        </div>
      )}
      <iframe
        inert={!active}
        title="Map of the area around the villa"
        src={src}
        loading="lazy"
        className="absolute inset-x-0 -top-my-maps-header h-[calc(100%+var(--spacing-my-maps-header))] w-full border-0 inert:pointer-events-none"
      />
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group absolute top-4 right-4 z-10"
      >
        <OpenInMapsButton className="group-hover:bg-white" />
      </a>
    </div>
  )
}
