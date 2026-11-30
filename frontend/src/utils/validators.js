// S1-7: Frontend validation helpers, field-level errors for auth forms

export function validateName(value) {
  if (!value || !value.trim()) return 'Please enter your full name.'
  if (value.trim().length < 3) return 'Name must be at least 3 characters.'
  return ''
}

export function validateEmail(value) {
  if (!value || !value.trim()) return 'Please enter your email address.'
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!pattern.test(value.trim())) return 'Please enter a valid email address.'
  return ''
}

export function validatePassword(value) {
  if (!value) return 'Please enter a password.'
  if (value.length < 8) return 'Password must be at least 8 characters.'
  return ''
}

export function validateRole(value) {
  if (!value) return 'Please select your role.'
  return ''
}

export function validateRegisterForm(form) {
  const errors = {
    name: validateName(form.name),
    email: validateEmail(form.email),
    password: validatePassword(form.password),
    role: validateRole(form.role),
  }
  return errors
}

export function validateLoginForm(form) {
  const errors = {
    email: validateEmail(form.email),
    password: form.password ? '' : 'Please enter your password.',
  }
  return errors
}

export function hasErrors(errors) {
  return Object.values(errors).some((msg) => msg !== '')
}

// Shared upload checks used by the image uploader components
export const MAX_FILE_MB = 10
export const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png']

export function validateImageFile(file) {
  if (!file) return 'Please choose an image file.'
  const name = file.name.toLowerCase()
  const okExt = ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext))
  if (!okExt) return 'Only JPG and PNG images are allowed.'
  if (file.size > MAX_FILE_MB * 1024 * 1024) return 'File is too large. Maximum size is 10 MB.'
  return ''
}
