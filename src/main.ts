import PostalAddress, {
  addressFormats,
  PostalAddressError,
} from 'i18n-postal-address'
import type { PostalAddressType } from 'i18n-postal-address'
import { exampleParams, examples } from './examples'
import { fieldNames, fields } from './fields'
import { snippet } from './snippet'
import { toSearch } from './url-state'
import type { FieldName } from './fields'
import './style.css'

const form = document.querySelector<HTMLFormElement>('#address-form')!
const countrySelect = form.elements.namedItem(
  'countryAlpha2',
) as HTMLSelectElement
const fieldList = document.querySelector<HTMLDivElement>('#fields')!
const layoutGroup = document.querySelector<HTMLFieldSetElement>('#layout')!
const scriptGroup = document.querySelector<HTMLFieldSetElement>('#script')!
const result = document.querySelector<HTMLOutputElement>('#result')!
const status = document.querySelector<HTMLParagraphElement>('#status')!
const snippetCode = document.querySelector<HTMLElement>('#snippet')!
const linesCode = document.querySelector<HTMLElement>('#lines')!

document.querySelector('#version')!.textContent = `v${__LIB_VERSION__}`

const regionName = (names: Intl.DisplayNames, code: string) => {
  try {
    return names.of(code) ?? code
  } catch {
    return code
  }
}

const localNames = new Intl.DisplayNames(navigator.languages, {
  type: 'region',
})
// Mail crossing borders carries the country line in English or French.
const englishNames = new Intl.DisplayNames(['en'], { type: 'region' })

const countries = Object.keys(addressFormats)
  .map((code) => ({ code, name: regionName(localNames, code) }))
  .sort((a, b) => a.name.localeCompare(b.name))
countrySelect.append(...countries.map((c) => new Option(c.name, c.code)))

const rows = new Map(
  fieldNames.map((name) => {
    const { label, autocomplete } = fields[name]
    const row = document.createElement('div')
    row.className = 'field'
    const labelElement = document.createElement('label')
    labelElement.htmlFor = `field-${name}`
    labelElement.textContent = label
    const input = document.createElement('input')
    input.id = `field-${name}`
    input.name = name
    input.type = 'text'
    input.setAttribute('autocomplete', autocomplete)
    row.append(labelElement, input)
    return [name, row]
  }),
)
fieldList.append(...rows.values())

const setChoice = (name: string, value: string) => {
  const input = form.querySelector<HTMLInputElement>(
    `input[name="${name}"][value="${value}"]`,
  )
  if (input) input.checked = true
}

const toggleGroup = (group: HTMLFieldSetElement, show: boolean) => {
  group.hidden = !show
  // A disabled fieldset keeps its value out of the form data.
  group.disabled = !show
}

const syncCountryOptions = () => {
  const entry = addressFormats[countrySelect.value]
  toggleGroup(layoutGroup, Boolean(entry?.business))
  toggleGroup(scriptGroup, Boolean(entry?.local && entry?.latin))
}

const setDefaultScript = () =>
  setChoice('script', addressFormats[countrySelect.value]?.default ?? 'local')

const onCountryChange = () => {
  syncCountryOptions()
  setDefaultScript()
  const countryInput = form.elements.namedItem('country') as HTMLInputElement
  countryInput.value = regionName(englishNames, countrySelect.value)
}

const readSettings = (data: FormData) => ({
  country: String(data.get('countryAlpha2')),
  type: (data.get('type') ?? undefined) as
    PostalAddressType.FormatTypes | undefined,
  script: (data.get('script') ?? undefined) as
    PostalAddressType.FormatScripts | undefined,
  useTransforms: data.has('transforms'),
})

let lastLayout = ''

// Shows the fields the format reads, in the order it prints them.
const syncFields = (
  postalAddress: PostalAddress,
  settings: ReturnType<typeof readSettings>,
  showAll: boolean,
) => {
  const layout = JSON.stringify({ ...settings, useTransforms: 0, showAll })
  // Moving a focused input drops its focus, so reorder only on a layout change.
  if (layout === lastLayout) return
  lastLayout = layout

  const format = postalAddress.getFormat(settings) ?? []
  const used = new Set(
    format
      .flat()
      .map((part) => (typeof part === 'string' ? part : part.attribute)),
  )
  const ordered = [...used].filter((name) => rows.has(name as FieldName))
  for (const name of ordered) fieldList.append(rows.get(name as FieldName)!)
  for (const [name, row] of rows) {
    if (!used.has(name)) fieldList.append(row)
    row.hidden = !showAll && !used.has(name)
  }
}

let addressText = ''

const render = () => {
  const data = new FormData(form)
  const settings = readSettings(data)
  const address = Object.fromEntries(
    fieldNames.map((name) => [name, String(data.get(name) ?? '')]),
  )
  const postalAddress = new PostalAddress({
    formats: addressFormats,
    defaultFormat: 'US',
  })

  try {
    postalAddress
      .fromObject({ ...address, countryAlpha2: settings.country })
      .setFormat(settings)
    syncFields(postalAddress, settings, data.has('showAll'))
    const text = postalAddress.toString()
    addressText = text
    snippetCode.textContent = snippet(
      { ...address, countryAlpha2: settings.country },
      settings,
    )
    linesCode.textContent = JSON.stringify(postalAddress.toArray(), null, 2)
    result.classList.remove('error')
    result.replaceChildren()
    if (text) {
      const block = document.createElement('address')
      block.textContent = text
      result.append(block)
    } else {
      result.textContent = 'Fill in the fields to see the address.'
    }
  } catch (error: unknown) {
    if (!(error instanceof PostalAddressError)) throw error
    addressText = ''
    snippetCode.textContent = ''
    linesCode.textContent = ''
    result.classList.add('error')
    result.textContent = error.message
  }
}

// Fills the form from a shared link. A value with no matching control is ignored.
const applySearch = (params: URLSearchParams) => {
  for (const element of form.elements) {
    if (
      !(element instanceof HTMLInputElement) &&
      !(element instanceof HTMLSelectElement)
    )
      continue
    const value = params.get(element.name)
    if (element.type === 'checkbox') {
      ;(element as HTMLInputElement).checked = value !== null
    } else if (element.type === 'radio') {
      if (value !== null)
        (element as HTMLInputElement).checked = element.value === value
    } else {
      element.value = value ?? ''
    }
  }
}

form.addEventListener('submit', (event) => event.preventDefault())
form.addEventListener('input', (event) => {
  if (event.target === countrySelect) onCountryChange()
  render()
  history.replaceState(null, '', `?${toSearch(new FormData(form))}`)
})

let statusTimer: number | undefined

const notify = (message: string) => {
  status.textContent = message
  clearTimeout(statusTimer)
  statusTimer = setTimeout(() => (status.textContent = ''), 2000)
}

const copy = async (text: string, done: string) => {
  try {
    await navigator.clipboard.writeText(text)
    notify(done)
  } catch {
    notify('Copying failed. Select the text and copy it yourself.')
  }
}

const start = (params: URLSearchParams) => {
  if (params.size) applySearch(params)
  // An unknown country in the link leaves the select empty.
  if (!params.size || !countrySelect.value) countrySelect.value = 'US'
  if (!params.has('script')) setDefaultScript()
  syncCountryOptions()
  render()
}

document.querySelector('#copy')!.addEventListener('click', () => {
  if (addressText) copy(addressText, 'Copied')
  else notify('There is no address to copy yet.')
})
document
  .querySelector('#share')!
  .addEventListener('click', () => copy(location.href, 'Link copied'))
document.querySelector('#reset')!.addEventListener('click', () => {
  form.reset()
  history.replaceState(null, '', location.pathname)
  start(new URLSearchParams())
})

const exampleList = document.querySelector<HTMLDivElement>('.examples')!
for (const example of examples) {
  const button = document.createElement('button')
  button.type = 'button'
  button.textContent = example.label
  button.addEventListener('click', () => {
    form.reset()
    const params = exampleParams(example)
    history.replaceState(null, '', `?${params}`)
    start(params)
  })
  exampleList.append(button)
}

const linkParams = new URLSearchParams(location.search)
start(linkParams.size ? linkParams : exampleParams(examples[0]))
