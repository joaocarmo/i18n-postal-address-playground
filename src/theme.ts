export type Theme = 'system' | 'light' | 'dark'

const storageKey = 'theme'
const themes: Theme[] = ['system', 'light', 'dark']

/** Returns the theme a stored value names, or `system` for anything else. */
export const parseTheme = (value: string | null): Theme =>
  themes.find((theme) => theme === value) ?? 'system'

/** Returns the saved theme. Storage that the browser blocks reads as `system`. */
export const savedTheme = (): Theme => {
  try {
    return parseTheme(localStorage.getItem(storageKey))
  } catch (error: unknown) {
    if (error instanceof DOMException) return 'system'
    throw error
  }
}

/** Applies the theme to the page and saves it. `system` clears both. */
export const applyTheme = (theme: Theme) => {
  const root = document.documentElement
  if (theme === 'system') delete root.dataset.theme
  else root.dataset.theme = theme
  try {
    if (theme === 'system') localStorage.removeItem(storageKey)
    else localStorage.setItem(storageKey, theme)
  } catch (error: unknown) {
    // The choice still holds for this visit when storage is blocked.
    if (!(error instanceof DOMException)) throw error
  }
}
