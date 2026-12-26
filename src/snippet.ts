interface SnippetSettings {
  country: string
  type?: string
  script?: string
  useTransforms: boolean
}

/** Returns JavaScript that prints the same address with the library. */
export const snippet = (
  address: Record<string, string>,
  { country, type, script, useTransforms }: SnippetSettings,
) => {
  const values = Object.fromEntries(
    Object.entries(address).filter(([, value]) => value.trim()),
  )
  const options = { country, type, script, useTransforms }
  return `import PostalAddress, { addressFormats } from 'i18n-postal-address'

const postalAddress = new PostalAddress({
  formats: addressFormats,
  defaultFormat: 'US',
})

const address = ${JSON.stringify(values, null, 2)}

postalAddress
  .fromObject(address)
  .setFormat(${JSON.stringify(options)})
  .toString()
`
}
