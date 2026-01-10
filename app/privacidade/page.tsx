import LegalPageLayout from '@/components/LegalPageLayout'

export default function PrivacidadePage() {
  return (
    <LegalPageLayout
      title="Política de Privacidade"
      version="1.0"
      lastUpdated="2026-01-10"
    >
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">1. Introdução</h2>
          <p>
            A Nova Solidum Finances LTDA (&ldquo;Nova Solidum&rdquo;, &ldquo;nós&rdquo;,
            &ldquo;nosso&rdquo;) está comprometida em proteger a privacidade e segurança dos dados
            pessoais de nossos usuários. Esta Política de Privacidade descreve como coletamos,
            usamos, armazenamos e protegemos suas informações pessoais em conformidade com a Lei
            Geral de Proteção de Dados (LGPD - Lei 13.709/2018) e demais normas aplicáveis.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">2. Dados Coletados</h2>
          <p className="mb-4">Coletamos os seguintes tipos de dados pessoais:</p>
          <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
            <li>
              <strong>Dados de Identificação:</strong> Nome completo, CPF/CNPJ, RG/CNH, data de
              nascimento
            </li>
            <li>
              <strong>Dados de Contato:</strong> Email, telefone, endereço
            </li>
            <li>
              <strong>Dados Financeiros:</strong> Informações relacionadas a transações com
              criptoativos (conforme exigido por regulamentação)
            </li>
            <li>
              <strong>Documentos:</strong> Fotos de documentos de identidade, comprovantes de
              endereço, selfies (quando aplicável)
            </li>
            <li>
              <strong>Dados de Uso:</strong> Logs de acesso, endereços IP, informações do
              navegador
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">3. Finalidade do Uso</h2>
          <p>Utilizamos seus dados pessoais para:</p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Verificar sua identidade e cumprir obrigações de KYC/AML</li>
            <li>Processar transações e operações com criptoativos</li>
            <li>Comunicar-nos com você sobre nossos serviços</li>
            <li>Cumprir obrigações legais e regulatórias</li>
            <li>Melhorar nossos serviços e experiência do usuário</li>
            <li>Prevenir fraudes e atividades ilícitas</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">4. Compartilhamento de Dados</h2>
          <p>
            Compartilhamos seus dados apenas com terceiros quando necessário para:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Cumprir obrigações legais e regulatórias</li>
            <li>Prestar serviços essenciais (processamento de pagamentos, armazenamento seguro)</li>
            <li>Proteger nossos direitos e prevenir fraudes</li>
          </ul>
          <p className="mt-4">
            Não vendemos seus dados pessoais a terceiros para fins comerciais.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">5. Segurança dos Dados</h2>
          <p>
            Implementamos medidas técnicas e organizacionais adequadas para proteger seus dados
            pessoais contra acesso não autorizado, alteração, divulgação ou destruição. Isso
            inclui criptografia, controles de acesso e monitoramento contínuo de segurança.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">6. Retenção de Dados</h2>
          <p>
            Mantemos seus dados pessoais apenas pelo tempo necessário para cumprir as finalidades
            descritas nesta política e para atender às obrigações legais e regulatórias. Após esse
            período, os dados são excluídos ou anonimizados de forma segura.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">7. Seus Direitos (LGPD)</h2>
          <p>Você tem os seguintes direitos sobre seus dados pessoais:</p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Acesso aos seus dados pessoais</li>
            <li>Correção de dados incompletos ou desatualizados</li>
            <li>Anonimização, bloqueio ou exclusão de dados desnecessários</li>
            <li>Portabilidade dos dados</li>
            <li>Revogação do consentimento (quando aplicável)</li>
            <li>Oposição ao tratamento de dados</li>
          </ul>
          <p className="mt-4">
            Para exercer seus direitos, entre em contato através do email{' '}
            <a href="mailto:privacidade@novasolidum.com" className="text-red hover:underline">
              privacidade@novasolidum.com
            </a>
            {' '}ou WhatsApp:{' '}
            <a href="https://wa.me/5511914998141" className="text-red hover:underline" target="_blank" rel="noopener noreferrer">+55 11 91499-8141</a>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">8. Cookies e Tecnologias Similares</h2>
          <p>
            Utilizamos cookies e tecnologias similares para melhorar sua experiência, analisar o
            uso do site e personalizar conteúdo. Você pode gerenciar suas preferências de cookies
            através das configurações do seu navegador.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">9. Alterações nesta Política</h2>
          <p>
            Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos sobre
            alterações significativas por email ou através de nosso site. Recomendamos revisar
            esta política regularmente.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">10. Contato</h2>
          <p>
            Para questões sobre privacidade ou proteção de dados, entre em contato:
          </p>
          <ul className="list-none space-y-2 ml-4 mt-4">
            <li>
              <strong>Email:</strong>{' '}
              <a href="mailto:privacidade@novasolidum.com" className="text-red hover:underline">
                privacidade@novasolidum.com
              </a>
            </li>
            <li>
              <strong>WhatsApp:</strong>{' '}
              <a href="https://wa.me/5511914998141" className="text-red hover:underline" target="_blank" rel="noopener noreferrer">+55 11 91499-8141</a>
            </li>
            <li>
              <strong>CNPJ:</strong> 63.010.454/0001-63
            </li>
          </ul>
        </section>
      </div>
    </LegalPageLayout>
  )
}
