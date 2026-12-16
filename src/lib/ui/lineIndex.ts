export function lastIndexAboveLine(tops: number[], line: number) {
  let index = 0
  tops.forEach((top, current) => {
    if (top <= line) index = current
  })
  return index
}
