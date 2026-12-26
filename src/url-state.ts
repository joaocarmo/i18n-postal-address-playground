/** Returns the query string for the form entries, without empty values, so a shared link stays short. */
export const toSearch = (entries: Iterable<[string, FormDataEntryValue]>) => {
  const params = new URLSearchParams()
  for (const [name, value] of entries) {
    if (typeof value === 'string' && value.trim()) params.append(name, value)
  }
  return params.toString()
}

/** Fills the form from a query string. A value with no matching control is ignored. */
export const applySearch = (form: HTMLFormElement, params: URLSearchParams) => {
  for (const control of form.elements) {
    if (control instanceof HTMLSelectElement) {
      control.value = params.get(control.name) ?? ''
    } else if (control instanceof HTMLInputElement) {
      const value = params.get(control.name)
      if (control.type === 'checkbox') {
        control.checked = value !== null
      } else if (control.type === 'radio') {
        if (value !== null) control.checked = control.value === value
      } else {
        control.value = value ?? ''
      }
    }
  }
}
