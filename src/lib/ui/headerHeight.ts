export const HEADER_HEIGHT_VAR = '--header-height'

export function publishHeaderHeight(header: HTMLElement): void {
  document.documentElement.style.setProperty(HEADER_HEIGHT_VAR, `${header.offsetHeight}px`)
}
