import type { PostalAddressType } from 'i18n-postal-address'

export type FieldName = Exclude<PostalAddressType.AddressParts, 'countryAlpha2'>

interface Field {
  label: string
  autocomplete: string
}

// The country select sets countryAlpha2, so it has no text field here.
// Order is the fallback order for fields the selected format does not use.
export const fields: Record<FieldName, Field> = {
  honorificPrefix: {
    label: 'Honorific prefix',
    autocomplete: 'honorific-prefix',
  },
  title: { label: 'Title', autocomplete: 'off' },
  givenName: { label: 'Given name', autocomplete: 'given-name' },
  additionalName: { label: 'Middle name', autocomplete: 'additional-name' },
  familyName: { label: 'Family name', autocomplete: 'family-name' },
  firstFamilyName: { label: 'First family name', autocomplete: 'off' },
  secondFamilyName: { label: 'Second family name', autocomplete: 'off' },
  honorificSuffix: {
    label: 'Honorific suffix',
    autocomplete: 'honorific-suffix',
  },
  jobTitle: { label: 'Job title', autocomplete: 'organization-title' },
  companyName: { label: 'Company', autocomplete: 'organization' },
  careOf: { label: 'Care of', autocomplete: 'off' },
  address1: { label: 'Address line 1', autocomplete: 'address-line1' },
  address2: { label: 'Address line 2', autocomplete: 'address-line2' },
  dong: { label: 'Street address (dong)', autocomplete: 'address-line1' },
  addressNum: { label: 'Building number', autocomplete: 'off' },
  dependentLocality: {
    label: 'Dependent locality',
    autocomplete: 'address-level3',
  },
  gu: { label: 'District (gu, eup, myeon)', autocomplete: 'address-level3' },
  city: { label: 'City', autocomplete: 'address-level2' },
  si: { label: 'City or county (si, gun)', autocomplete: 'address-level2' },
  state: { label: 'State', autocomplete: 'address-level1' },
  province: { label: 'Province', autocomplete: 'address-level1' },
  region: { label: 'Region', autocomplete: 'address-level1' },
  prefecture: { label: 'Prefecture', autocomplete: 'address-level1' },
  do: { label: 'Province (do)', autocomplete: 'address-level1' },
  republic: { label: 'Republic', autocomplete: 'address-level1' },
  postalCode: { label: 'Postal code', autocomplete: 'postal-code' },
  country: { label: 'Country name (as printed)', autocomplete: 'country-name' },
}

export const fieldNames = Object.keys(fields).filter(
  (name): name is FieldName => Object.hasOwn(fields, name),
)
