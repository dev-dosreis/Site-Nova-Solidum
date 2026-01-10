/**
 * Formatação de CEP
 * Reusado de script.js (linhas 654-661)
 */
export function formatCEP(value: string): string {
  value = value.replace(/\D/g, '')
  if (value.length <= 8) {
    value = value.replace(/(\d{5})(\d)/, '$1-$2')
  }
  return value
}

export interface CEPData {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
  erro?: boolean
}

/**
 * Buscar CEP via ViaCEP
 * Reusado de script.js (linhas 616-629)
 */
export async function fetchCEP(cep: string): Promise<CEPData | null> {
  cep = cep.replace(/[^\d]/g, '')
  if (cep.length !== 8) return null

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await response.json()
    if (data.erro) return null
    return data
  } catch (error) {
    console.error('Erro ao buscar CEP:', error)
    return null
  }
}
