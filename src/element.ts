/** Returns the element for the selector, and throws when the markup lacks it. */
export const element = <T extends Element>(
  selector: string,
  type: { new (): T; prototype: T },
): T => {
  const found = document.querySelector(selector)
  if (!(found instanceof type)) {
    throw new Error(`Expected ${type.name} at ${selector}`)
  }
  return found
}
