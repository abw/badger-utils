import test from './library/ava-vitest'
import {
  setNumberDefaults, currency
} from '../src/index'

test(
  "currency(12345, { locale: 'en-GB', currency: 'GBP' })",
  t => t.is(currency(12345, { locale: 'en-GB', currency: 'GBP' }), '£12,345.00')
)
test(
  "currency(12345, { locale: 'en-US', currency: 'USD' })",
  t => t.is(currency(12345, { locale: 'en-US', currency: 'USD' }), '$12,345.00')
)
test(
  'currency(12345) with GBP defaults',
  t => {
    setNumberDefaults({ locale: 'en-GB', currency: 'GBP' })
    t.is(currency(12345), '£12,345.00')
  }
)
test(
  'currency(12345) with USD defaults',
  t => {
    setNumberDefaults({ locale: 'en-US', currency: 'USD' })
    // Depending on the version of Node and its ICU data, the US dollar
    // sign may or may not have a US prefix, e.g. 'US$12,345.00'
    t.is(currency(12345).replace(/^US\$/, '$'), '$12,345.00')
  }
)

