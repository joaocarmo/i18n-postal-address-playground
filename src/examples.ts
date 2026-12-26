import type { FieldName } from './fields.ts'

interface Example {
  label: string
  countryAlpha2: string
  type?: 'business'
  fields: Partial<Record<FieldName, string>>
}

// Sample addresses for the example buttons. The people and companies are made up.
export const examples: Example[] = [
  {
    label: 'United States',
    countryAlpha2: 'US',
    fields: {
      honorificPrefix: 'Ms.',
      givenName: 'Alice',
      familyName: 'Smith',
      address1: 'Apartment 1c',
      address2: '213 Derrick Street',
      city: 'Boston',
      state: 'MA',
      postalCode: '02130',
      country: 'United States',
    },
  },
  {
    label: 'Portugal',
    countryAlpha2: 'PT',
    fields: {
      honorificPrefix: 'Sra.',
      givenName: 'Ana',
      familyName: 'Ferreira',
      address1: 'Rua Augusta 100, 2.º Esq.',
      postalCode: '1100-053',
      city: 'Lisboa',
      country: 'Portugal',
    },
  },
  {
    label: 'Japan',
    countryAlpha2: 'JP',
    fields: {
      familyName: '郵政',
      givenName: '太郎',
      honorificSuffix: '様',
      postalCode: '100-8994',
      prefecture: '東京都',
      city: '中央区',
      address1: '八重洲一丁目5番3号',
      country: 'Japan',
    },
  },
  {
    label: 'South Korea',
    countryAlpha2: 'KR',
    fields: {
      familyName: '김',
      givenName: '민수',
      honorificSuffix: '님',
      do: '서울특별시',
      gu: '종로구',
      dong: '세종대로',
      addressNum: '209',
      postalCode: '03154',
      country: 'South Korea',
    },
  },
  {
    label: 'Norway (business)',
    countryAlpha2: 'NO',
    type: 'business',
    fields: {
      companyName: 'Nordlys AS',
      givenName: 'Kari',
      familyName: 'Nordmann',
      address1: 'Storgata 1',
      postalCode: '0155',
      city: 'Oslo',
      country: 'Norway',
    },
  },
]

/** Returns the example as the query string the form reads. */
export const exampleParams = ({ countryAlpha2, type, fields }: Example) =>
  new URLSearchParams({
    countryAlpha2,
    ...(type && { type }),
    transforms: 'on',
    ...fields,
  })
