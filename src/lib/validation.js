// Shared, dependency-free validation and option lists used by the quote form.
// The serverless handler (api/enquiry.js) deliberately inlines a copy so it
// stays self-contained — keep the two in sync.

export const CATEGORY_YARNS = 'Yarns'
export const CATEGORY_FABRICS = 'Fabrics'
export const CATEGORY_WEAVING = 'Textile Accessories & Weaving'

// category -> allowed product types (the "Product Type" dropdown)
export const PRODUCT_TYPES = {
  [CATEGORY_YARNS]: [
    '100% Cotton Yarn',
    'Combed Cotton Yarn',
    'Carded Cotton Yarn',
    'Ring Spun Cotton Yarn',
    'Open End Cotton Yarn',
    'Compact Cotton Yarn',
    'Polyester Spun Yarn',
    'Polyester Filament Yarn',
    'Textured Polyester Yarn',
    'Polyester Cotton Yarn',
    'Cotton Viscose Blend Yarn',
    'Other Blended Yarn',
    'Other Yarn',
  ],
  [CATEGORY_FABRICS]: [
    'Cotton Fabric',
    'Polyester Fabric',
    'Cotton-Polyester Blended Fabric',
    'Knitted Fabric',
    'Woven Fabric',
    'Other Fabric',
  ],
  [CATEGORY_WEAVING]: [
    'Skew Heald Wires',
    'O-Type Heald Wires',
    'C-Type Heald Wires',
    'J-Type Heald Wires',
    'Leno Healds',
    'Magnetic Leno Heald Doup',
    'Drop Wires',
    'Ridderless Healds',
    'Skew Reeds',
    'Textile Healds',
    'Heald Frames & Accessories',
    'Other Weaving Machinery Accessories',
    'Technical Catalogue Request',
  ],
}

export const CATEGORY_OPTIONS = Object.keys(PRODUCT_TYPES)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function isEmail(value) {
  return EMAIL_RE.test(String(value || '').trim())
}

export function isBlank(value) {
  return String(value || '').trim().length === 0
}

/**
 * Validate the enquiry payload. Returns an object of { field: message }.
 * An empty object means the payload is valid.
 */
export function validateEnquiry(data = {}) {
  const errors = {}

  if (isBlank(data.fullName)) errors.fullName = 'Please enter your full name.'
  if (isBlank(data.company)) errors.company = 'Please enter your company name.'
  if (isBlank(data.email)) errors.email = 'Please enter your business email.'
  else if (!isEmail(data.email)) errors.email = 'Please enter a valid email address.'
  if (isBlank(data.country)) errors.country = 'Please enter your country.'

  if (isBlank(data.category)) errors.category = 'Please select a product category.'
  else if (!CATEGORY_OPTIONS.includes(data.category)) errors.category = 'Please select a valid category.'
  else if (!isBlank(data.product) && !PRODUCT_TYPES[data.category].includes(data.product))
    errors.product = 'Please select a valid product type.'

  if (String(data.message || '').length > 4000)
    errors.message = 'Please keep the message under 4000 characters.'

  return errors
}
