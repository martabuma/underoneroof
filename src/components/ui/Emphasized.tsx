import { splitEmphasis } from '@/lib/content/emphasis'
import { cn } from '@/lib/utils'

type EmphasizedProps = { text: string; emphasisClassName?: string }

export function Emphasized({ text, emphasisClassName }: EmphasizedProps) {
  return splitEmphasis(text).map((segment, index) =>
    segment.emphasis ? (
      <em key={index} className={cn('font-normal italic', emphasisClassName)}>
        {segment.text}
      </em>
    ) : (
      <span key={index}>{segment.text}</span>
    ),
  )
}
