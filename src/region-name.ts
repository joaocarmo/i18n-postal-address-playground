/** Returns the region's display name, or the code when the browser has no name for it. */
export const regionName = (names: Intl.DisplayNames, code: string) => {
  try {
    return names.of(code) ?? code
  } catch {
    return code
  }
}
