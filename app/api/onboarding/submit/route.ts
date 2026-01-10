import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { sendOnboardingEmail } from '@/lib/email/service'

function generateKYCId(): string {
  return `KYC-${Date.now()}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`
}

// Schema de validação server-side (simplificado para MVP)
const onboardingSchema = z.object({
  accountType: z.enum(['PF', 'PJ']),
  account: z.object({
    email: z.string().email(),
    phone: z.string(),
  }),
  personalData: z.any(), // Será validado pelo schema completo do cliente
  address: z.any(),
})

export async function POST(request: NextRequest) {
  try {
    console.log('📥 Recebendo submissão de onboarding...')

    const formData = await request.formData()
    const formDataJSON = formData.get('formData')

    if (!formDataJSON || typeof formDataJSON !== 'string') {
      return NextResponse.json(
        { error: 'Dados do formulário não encontrados' },
        { status: 400 }
      )
    }

    const parsedData = JSON.parse(formDataJSON)

    // Validar dados básicos
    const validation = onboardingSchema.safeParse(parsedData)
    if (!validation.success) {
      console.error('❌ Erro de validação:', validation.error)
      return NextResponse.json(
        { error: 'Dados inválidos', details: validation.error.errors },
        { status: 400 }
      )
    }

    // Contar arquivos recebidos
    const files: Record<string, File> = {}
    let filesCount = 0

    formData.forEach((value, key) => {
      if (value instanceof File) {
        files[key] = value
        filesCount++

        // Mock: Logar arquivo (estrutura pronta para S3)
        console.log(`📎 Arquivo recebido - ${key}:`, {
          name: value.name,
          type: value.type,
          size: `${(value.size / 1024).toFixed(2)} KB`,
        })
        // TODO: Upload real para S3/R2
      }
    })

    console.log(`✅ Total de arquivos recebidos: ${filesCount}`)

    // Validar documentos obrigatórios
    if (parsedData.accountType === 'PF') {
      if (!files['documentFront'] || !files['documentBack']) {
        return NextResponse.json(
          { error: 'Documentos obrigatórios faltando (RG/CNH - Frente e Verso)' },
          { status: 400 }
        )
      }
    } else {
      if (!files['adminIdFront'] || !files['adminIdBack']) {
        return NextResponse.json(
          {
            error: 'Documentos obrigatórios faltando (RG/CNH Administrador - Frente e Verso)',
          },
          { status: 400 }
        )
      }
    }

    // Gerar ID único para o cadastro
    const kycId = generateKYCId()

    // Preparar anexos para email
    console.log('📧 Preparando anexos para email...')
    const emailAttachments = await Promise.all(
      Object.entries(files).map(async ([key, file]) => {
        const buffer = await file.arrayBuffer()
        return {
          filename: `${key}_${file.name}`,
          content: Buffer.from(buffer),
          contentType: file.type || 'application/octet-stream',
        }
      })
    )

    // Enviar email com dados e arquivos
    console.log('📧 Enviando email com dados do cadastro...')
    const emailResult = await sendOnboardingEmail(parsedData, emailAttachments)

    if (!emailResult.success) {
      console.error('⚠️ Erro ao enviar email:', emailResult.error)
      // Não falhar o cadastro se o email falhar, apenas logar
    } else {
      console.log('✅ Email enviado com sucesso!', emailResult.messageId)
    }

    // Log dos dados recebidos
    console.log('💾 Dados do cadastro recebidos:', {
      kycId,
      accountType: parsedData.accountType,
      email: parsedData.account?.email || parsedData.personalData?.companyEmail,
      filesCount,
      emailSent: emailResult.success,
    })

    console.log('✅ Cadastro processado com sucesso!', { kycId, filesCount })

    return NextResponse.json(
      {
        success: true,
        kycId,
        message: 'Cadastro enviado com sucesso! Entraremos em contato em breve.',
        attachmentsCount: filesCount,
        emailSent: emailResult.success,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('❌ Erro ao processar onboarding:', error)

    return NextResponse.json(
      {
        error: 'Erro ao processar cadastro',
        message: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    )
  }
}
