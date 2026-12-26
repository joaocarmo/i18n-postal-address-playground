/** Returns the query string for the form entries, without empty values, so a shared link stays short. */
export const toSearch = (entries: Iterable<[string, FormDataEntryValue]>) => {
  const params = new URLSearchParams()
  for (const [name, value] of entries) {
    if (typeof value === 'string' && value.trim()) params.append(name, value)
  }
  return params.toString()
}
