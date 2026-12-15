type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } }

export function prefersReducedData(navigator: Navigator): boolean {
  return (navigator as NavigatorWithConnection).connection?.saveData === true
}
