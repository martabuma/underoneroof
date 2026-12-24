import * as migration_20261215_150439_initial from './20261215_150439_initial'
import * as migration_20261216_083718_hero_video_portrait from './20261216_083718_hero_video_portrait'
import * as migration_20261216_094325_area_map_circle from './20261216_094325_area_map_circle'
import * as migration_20261216_125153_early_bird from './20261216_125153_early_bird'
import * as migration_20261216_135129_about_heading_intro from './20261216_135129_about_heading_intro'
import * as migration_20261216_141238_early_bird_note from './20261216_141238_early_bird_note'
import * as migration_20261222_055351_room_status from './20261222_055351_room_status'
import * as migration_20261223_143157_nomad_journal from './20261223_143157_nomad_journal'

export const migrations = [
  {
    up: migration_20261215_150439_initial.up,
    down: migration_20261215_150439_initial.down,
    name: '20261215_150439_initial',
  },
  {
    up: migration_20261216_083718_hero_video_portrait.up,
    down: migration_20261216_083718_hero_video_portrait.down,
    name: '20261216_083718_hero_video_portrait',
  },
  {
    up: migration_20261216_094325_area_map_circle.up,
    down: migration_20261216_094325_area_map_circle.down,
    name: '20261216_094325_area_map_circle',
  },
  {
    up: migration_20261216_125153_early_bird.up,
    down: migration_20261216_125153_early_bird.down,
    name: '20261216_125153_early_bird',
  },
  {
    up: migration_20261216_135129_about_heading_intro.up,
    down: migration_20261216_135129_about_heading_intro.down,
    name: '20261216_135129_about_heading_intro',
  },
  {
    up: migration_20261216_141238_early_bird_note.up,
    down: migration_20261216_141238_early_bird_note.down,
    name: '20261216_141238_early_bird_note',
  },
  {
    up: migration_20261222_055351_room_status.up,
    down: migration_20261222_055351_room_status.down,
    name: '20261222_055351_room_status',
  },
  {
    up: migration_20261223_143157_nomad_journal.up,
    down: migration_20261223_143157_nomad_journal.down,
    name: '20261223_143157_nomad_journal',
  },
]
