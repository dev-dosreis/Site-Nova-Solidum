import { Resend } from 'resend'

interface OnboardingData {
  accountType: 'PF' | 'PJ'
  account?: {
    email: string
    phone: string
  }
  personalData?: any
  address?: any
}

interface EmailAttachment {
  filename: string
  content: Buffer | string
  contentType?: string
}

/**
 * Enviar email de confirmação de cadastro com dados e arquivos
 */
export async function sendOnboardingEmail(
  data: OnboardingData,
  attachments: EmailAttachment[] = []
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.warn('⚠️ RESEND_API_KEY não configurada. Email não será enviado.')
      console.log('📋 [MOCK] Dados que seriam enviados por email:', {
        accountType: data.accountType,
        email: data.account?.email || data.personalData?.companyEmail,
        attachmentsCount: attachments.length,
      })
      return { success: false, error: 'RESEND_API_KEY não configurada' }
    }

    // Instanciar Resend apenas se a chave estiver configurada
    const resend = new Resend(process.env.RESEND_API_KEY)

    const recipientEmail = process.env.ONBOARDING_RECIPIENT_EMAIL || 'contato@novasolidum.com'
    const fromEmail = process.env.EMAIL_FROM || 'onboarding@resend.dev'

    // Formatar dados para o email
    const emailBody = formatOnboardingEmailBody(data)

    // Preparar anexos
    const emailAttachments = attachments.map((att) => ({
      filename: att.filename,
      content: typeof att.content === 'string' ? Buffer.from(att.content) : att.content,
      contentType: att.contentType || 'application/octet-stream',
    }))

    const result = await resend.emails.send({
      from: `Nova Solidum <${fromEmail}>`,
      to: [recipientEmail],
      subject: `Novo Cadastro KYC - ${data.accountType} - ${new Date().toLocaleDateString('pt-BR')}`,
      html: emailBody,
      attachments: emailAttachments.length > 0 ? emailAttachments : undefined,
    })

    if (result.error) {
      console.error('❌ Erro ao enviar email:', result.error)
      return { success: false, error: result.error.message }
    }

    console.log('✅ Email enviado com sucesso!', result.data?.id)
    return { success: true, messageId: result.data?.id }
  } catch (error) {
    console.error('❌ Erro ao enviar email:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erro desconhecido',
    }
  }
}

/**
 * Formatar corpo do email com os dados do cadastro
 */
function formatOnboardingEmailBody(data: OnboardingData): string {
  const isPF = data.accountType === 'PF'
  const personalData = data.personalData || {}
  const address = data.address || {}
  const account = data.account || {}

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 800px; margin: 0 auto; padding: 20px; }
    .header { background-color: #1a2744; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
    .content { background-color: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
    .section { margin-bottom: 20px; padding: 15px; background-color: white; border-radius: 6px; }
    .section-title { font-weight: bold; color: #1a2744; margin-bottom: 10px; font-size: 18px; }
    .field { margin-bottom: 8px; }
    .field-label { font-weight: bold; color: #6b7280; }
    .field-value { color: #1a2744; }
    .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Novo Cadastro KYC Recebido</h1>
      <p>Tipo: ${isPF ? 'Pessoa Física (PF)' : 'Pessoa Jurídica (PJ)'}</p>
      <p>Data: ${new Date().toLocaleString('pt-BR')}</p>
    </div>
    
    <div class="content">
      <!-- Dados da Conta -->
      <div class="section">
        <div class="section-title">📧 Dados da Conta</div>
        <div class="field">
          <span class="field-label">Email:</span>
          <span class="field-value">${(account as any)?.email || 'N/A'}</span>
        </div>
        <div class="field">
          <span class="field-label">Telefone:</span>
          <span class="field-value">${(account as any)?.phone || 'N/A'}</span>
        </div>
      </div>

      <!-- Dados Pessoais / Empresa -->
      <div class="section">
        <div class="section-title">${isPF ? '👤 Dados Pessoais' : '🏢 Dados da Empresa'}</div>
        ${isPF
          ? `
          <div class="field">
            <span class="field-label">Nome Completo:</span>
            <span class="field-value">${personalData.fullName || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">CPF:</span>
            <span class="field-value">${personalData.cpf || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Data de Nascimento:</span>
            <span class="field-value">${personalData.birthDate || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">RG:</span>
            <span class="field-value">${personalData.rg || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">CNH:</span>
            <span class="field-value">${personalData.cnh || 'N/A'}</span>
          </div>
          ${personalData.isForeigner ? '<div class="field"><span class="field-label">Estrangeiro:</span> <span class="field-value">Sim</span></div>' : ''}
          ${personalData.pepStatus ? `<div class="field"><span class="field-label">PEP:</span> <span class="field-value">Sim${personalData.pepPosition ? ` - ${personalData.pepPosition}` : ''}</span></div>` : ''}
          `
          : `
          <div class="field">
            <span class="field-label">Razão Social:</span>
            <span class="field-value">${personalData.companyName || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Nome Fantasia:</span>
            <span class="field-value">${personalData.tradeName || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">CNPJ:</span>
            <span class="field-value">${personalData.cnpj || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Data de Fundação:</span>
            <span class="field-value">${personalData.foundationDate || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">CNAE Principal:</span>
            <span class="field-value">${personalData.mainCNAE || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Email da Empresa:</span>
            <span class="field-value">${personalData.companyEmail || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Telefone da Empresa:</span>
            <span class="field-value">${personalData.companyPhone || 'N/A'}</span>
          </div>
          <div class="section-title" style="margin-top: 15px;">👤 Administrador/Representante Legal</div>
          <div class="field">
            <span class="field-label">Nome:</span>
            <span class="field-value">${personalData.majorityAdminName || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">CPF:</span>
            <span class="field-value">${personalData.majorityAdminCpf || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Email:</span>
            <span class="field-value">${personalData.majorityAdminEmail || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Telefone:</span>
            <span class="field-value">${personalData.majorityAdminPhone || 'N/A'}</span>
          </div>
          `
        }
      </div>

      <!-- Endereço -->
      <div class="section">
        <div class="section-title">📍 Endereço</div>
        ${address.isForeign
          ? `
          <div class="field">
            <span class="field-label">Logradouro:</span>
            <span class="field-value">${address.street || 'N/A'}, ${address.number || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Complemento:</span>
            <span class="field-value">${address.complement || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Cidade:</span>
            <span class="field-value">${address.city || 'N/A'}, ${address.state || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">CEP/Código Postal:</span>
            <span class="field-value">${address.zipCode || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">País:</span>
            <span class="field-value">${address.country || 'N/A'}</span>
          </div>
          `
          : `
          <div class="field">
            <span class="field-label">CEP:</span>
            <span class="field-value">${address.cep || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Logradouro:</span>
            <span class="field-value">${address.street || 'N/A'}, ${address.number || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Complemento:</span>
            <span class="field-value">${address.complement || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Bairro:</span>
            <span class="field-value">${address.district || 'N/A'}</span>
          </div>
          <div class="field">
            <span class="field-label">Cidade/UF:</span>
            <span class="field-value">${address.city || 'N/A'}, ${address.state || 'N/A'}</span>
          </div>
          `
        }
      </div>

      <div class="section">
        <div class="section-title">📎 Documentos Anexados</div>
        <p>Os documentos foram enviados como anexos neste email.</p>
      </div>
    </div>

    <div class="footer">
      <p>Este é um email automático do sistema de cadastro Nova Solidum Finances.</p>
      <p>Não responda este email.</p>
    </div>
  </div>
</body>
</html>
  `
}
