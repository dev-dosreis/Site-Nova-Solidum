import { z } from 'zod'
import { validateCPF } from '@/lib/validations/cpf'
import { validateCNPJ } from '@/lib/validations/cnpj'
import { validatePhone } from '@/lib/validations/phone'

/**
 * Validação de idade (>= 18 anos)
 * Reusado de script.js (linhas 312-322)
 */
export function validateAge(birthDate: string): boolean {
  const today = new Date()
  const birth = new Date(birthDate)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  return age >= 18
}

// Step 1: Account
export const accountSchema = z.object({
  email: z.string().email('Email inválido'),
  phone: z.string().refine(validatePhone, 'Telefone inválido. Use o formato +5511999999999'),
  password: z
    .string()
    .min(8, 'Senha deve ter no mínimo 8 caracteres')
    .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
    .regex(/[0-9]/, 'Senha deve conter pelo menos um número'),
  confirmPassword: z.string(),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: 'Você deve aceitar os termos de uso',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmPassword'],
})

// Step 2: Personal Data (PF)
export const personalDataPFSchema = z.object({
  accountType: z.literal('PF'),
  fullName: z.string().min(3, 'Nome completo é obrigatório'),
  cpf: z.string().refine((val) => {
    const cleanCPF = val.replace(/\D/g, '')
    return cleanCPF.length === 11 && validateCPF(cleanCPF)
  }, 'CPF inválido'),
  rg: z.string().optional(),
  cnh: z.string().optional(),
  birthDate: z.string().refine(validateAge, {
    message: 'Você deve ter pelo menos 18 anos',
  }),
  isForeigner: z.boolean().default(false),
  pepStatus: z.boolean().default(false),
  pepPosition: z.string().optional(),
})

// Step 2: Company Data (PJ)
export const personalDataPJSchema = z.object({
  accountType: z.literal('PJ'),
  companyName: z.string().min(3, 'Razão Social é obrigatória'),
  tradeName: z.string().min(3, 'Nome Fantasia é obrigatório'),
  cnpj: z.string().refine((val) => {
    const cleanCNPJ = val.replace(/\D/g, '')
    return cleanCNPJ.length === 14 && validateCNPJ(cleanCNPJ)
  }, 'CNPJ inválido'),
  foundationDate: z.string().min(1, 'Data de Fundação é obrigatória'),
  mainCNAE: z.string().min(1, 'CNAE Principal é obrigatório'),
  companyEmail: z.string().email('Email inválido'),
  companyPhone: z.string().refine(validatePhone, 'Telefone inválido'),
  legalNature: z.string().optional(),
  // Admin data
  majorityAdminName: z.string().min(3, 'Nome do administrador é obrigatório'),
  majorityAdminCpf: z.string().refine((val) => {
    const cleanCPF = val.replace(/\D/g, '')
    return cleanCPF.length === 11 && validateCPF(cleanCPF)
  }, 'CPF do administrador inválido'),
  majorityAdminEmail: z.string().email('Email inválido'),
  majorityAdminPhone: z.string().refine(validatePhone, 'Telefone inválido'),
})

// Step 3: Address (Brazil)
export const addressBrazilSchema = z.object({
  cep: z.string().min(8, 'CEP é obrigatório'),
  street: z.string().min(3, 'Logradouro é obrigatório'),
  number: z.string().min(1, 'Número é obrigatório'),
  complement: z.string().optional(),
  district: z.string().min(1, 'Bairro é obrigatório'),
  city: z.string().min(1, 'Cidade é obrigatória'),
  state: z.string().length(2, 'UF deve ter 2 caracteres'),
})

// Step 3: Address (Foreign)
export const addressForeignSchema = z.object({
  street: z.string().min(3, 'Logradouro é obrigatório'),
  number: z.string().min(1, 'Número é obrigatório'),
  complement: z.string().optional(),
  district: z.string().optional(),
  city: z.string().min(1, 'Cidade é obrigatória'),
  state: z.string().min(1, 'Estado/Província é obrigatório'),
  zipCode: z.string().min(1, 'CEP/Código Postal é obrigatório'),
  country: z.string().optional(),
})

// Combined schemas
export type AccountData = z.infer<typeof accountSchema>
export type PersonalDataPF = z.infer<typeof personalDataPFSchema>
export type PersonalDataPJ = z.infer<typeof personalDataPJSchema>
export type AddressBrazil = z.infer<typeof addressBrazilSchema>
export type AddressForeign = z.infer<typeof addressForeignSchema>
