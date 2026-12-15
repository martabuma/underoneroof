'use client'

import { motion, useReducedMotion } from 'motion/react'

import { WEEK_DAYS, type WeekPlacement, type WeekTone } from '@/lib/content/week'
import { colorBlockVariants } from '@/components/ui/colorBlock'
import { BLOCK_STAGGER, POP_SPRING } from '@/lib/motion'
import { cn } from '@/lib/utils'


export type WeekCalendarEvent = {
  id: string
  title: string
  text: string | null
  tone: WeekTone
  label: string
  placement: WeekPlacement
}

type WeekCalendarProps = { events: WeekCalendarEvent[]; rows: number }

export function WeekCalendar({ events, rows }: WeekCalendarProps) {
  const reduce = useReducedMotion()
  return (
    <>
      <div
        className="hidden gap-3 md:grid"
        style={{ gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gridTemplateRows: `auto repeat(${rows}, minmax(9.5rem, auto))` }}
      >
        {WEEK_DAYS.map((day) => (
          <p key={day.value} className="pb-3 font-display text-day font-bold">
            <span className="xl:hidden">{day.short}</span>
            <span className="hidden xl:inline">{day.label}</span>
          </p>
        ))}
        {events.map((event) => (
          <motion.article
            key={event.id}
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ ...POP_SPRING, delay: event.placement.start * BLOCK_STAGGER }}
            style={{
              gridColumn: `${event.placement.start + 1} / span ${event.placement.span}`,
              gridRow: `${event.placement.row + 2}`,
            }}
            className={cn(
              colorBlockVariants({ tone: event.tone }),
              'flex flex-col gap-1.5 p-6 transition-transform duration-200 ease-rise hover:-translate-y-1',
            )}
          >
            <h3 className="font-display text-h3 font-semibold text-balance">{event.title}</h3>
            {event.text ? <p className="text-caption text-pretty">{event.text}</p> : null}
          </motion.article>
        ))}
      </div>
      <ol className="flex flex-col gap-3 md:hidden">
        {events.map((event) => (
          <li key={event.id} className="grid grid-cols-[5.5rem_1fr] items-start gap-4">
            <p className="pt-5 font-display text-xl leading-tight font-bold">{event.label}</p>
            <article className={cn(colorBlockVariants({ tone: event.tone }), 'flex flex-col gap-1.5 p-5')}>
              <h3 className="font-display text-h3 font-semibold">{event.title}</h3>
              {event.text ? <p className="text-caption">{event.text}</p> : null}
            </article>
          </li>
        ))}
      </ol>
    </>
  )
}
