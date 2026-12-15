import { toParagraphs } from '@/lib/content/paragraphs'
import { cn } from '@/lib/utils'

type ParagraphsProps = { text: string | null | undefined; className?: string; paragraphClassName?: string }

export function Paragraphs({ text, className, paragraphClassName }: ParagraphsProps) {
  const paragraphs = toParagraphs(text)
  if (paragraphs.length === 0) return null
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={cn('whitespace-pre-line text-pretty', paragraphClassName)}>
          {paragraph}
        </p>
      ))}
    </div>
  )
}
