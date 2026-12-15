export type TextSegment = { text: string; emphasis: boolean }

export function splitEmphasis(text: string): TextSegment[] {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('*') && part.endsWith('*') && part.length > 2
        ? { text: part.slice(1, -1), emphasis: true }
        : { text: part, emphasis: false },
    )
}

export function stripEmphasis(text: string): string {
  return splitEmphasis(text)
    .map((segment) => segment.text)
    .join('')
}
