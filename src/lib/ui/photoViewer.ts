export function isPhotoOrControl(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest('img, button, a') !== null
}
