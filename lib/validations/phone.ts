/**
 * Formatação de telefone E.164
 * Reusado de script.js (linhas 663-674)
 */
export function formatPhoneE164(value: string): string {
  value = value.replace(/\D/g, '')
  if (value.startsWith('55')) {
    return '+' + value
  } else if (value.length === 11 && value.startsWith('0')) {
    return '+55' + value.substring(1)
  } else if (value.length === 10 || value.length === 11) {
    return '+55' + value
  }
  return value
}

export function validatePhone(phone: string): boolean {
  const formatted = formatPhoneE164(phone)
  // Formato E.164: +55 seguido de 10 ou 11 dígitos
  return /^\+55\d{10,11}$/.test(formatted)
}
