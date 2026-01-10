import LegalPageLayout from '@/components/LegalPageLayout'

export default function TermosPage() {
  return (
    <LegalPageLayout
      title="Termos de Uso"
      version="1.0"
      lastUpdated="2026-01-10"
    >
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">1. Aceitação dos Termos</h2>
          <p>
            Ao acessar e usar os serviços da Nova Solidum Finances LTDA, você concorda em
            cumprir e estar vinculado aos seguintes termos e condições de uso. Se você não
            concorda com qualquer parte destes termos, não deve utilizar nossos serviços.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">2. Descrição dos Serviços</h2>
          <p>
            A Nova Solidum Finances é uma Prestadora de Serviços de Ativos Virtuais (PSAV),
            constituída no território brasileiro, inscrita no CNPJ sob o nº 63.010.454/0001-63,
            com a finalidade de prestar serviços de intermediação em operações com ativos
            virtuais — compreendendo compra e/ou venda de criptoativos.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">3. Elegibilidade</h2>
          <p>
            Para usar nossos serviços, você deve ter pelo menos 18 anos de idade e ter capacidade
            legal para celebrar contratos juridicamente vinculativos. Você deve fornecer
            informações precisas e completas durante o processo de cadastro (onboarding/KYC).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">4. Processo de Cadastro (KYC)</h2>
          <p>
            Para utilizar nossos serviços, é obrigatório completar o processo de Cadastro de
            Conhecimento do Cliente (KYC). Isso inclui fornecer documentos de identificação válidos
            e informações precisas sobre sua identidade e origem dos fundos.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">5. Responsabilidades do Usuário</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Manter a confidencialidade de suas credenciais de acesso</li>
            <li>Notificar imediatamente sobre qualquer uso não autorizado de sua conta</li>
            <li>Fornecer informações verdadeiras, precisas e atualizadas</li>
            <li>Usar os serviços apenas para fins legais e em conformidade com as leis aplicáveis</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">6. Limitação de Responsabilidade</h2>
          <p>
            A Nova Solidum não será responsável por perdas ou danos decorrentes de variações no
            preço de criptoativos, ações de terceiros, ou falhas técnicas além de nosso controle
            razoável.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">7. Modificações dos Termos</h2>
          <p>
            Reservamo-nos o direito de modificar estes termos a qualquer momento. Alterações
            significativas serão notificadas por email ou através de nosso site. O uso continuado
            dos serviços após tais modificações constitui sua aceitação dos novos termos.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">8. Lei Aplicável</h2>
          <p>
            Estes termos são regidos pelas leis do Brasil. Qualquer disputa será resolvida nos
            tribunais competentes da cidade de São Paulo, SP.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">9. Contato</h2>
          <p>
            Para questões sobre estes termos, entre em contato através de nosso{' '}
            <a href="/privacidade" className="text-red hover:underline">
              Política de Privacidade
            </a>{' '}
            ou pelo WhatsApp: <a href="https://wa.me/5511914998141" className="text-red hover:underline" target="_blank" rel="noopener noreferrer">+55 11 91499-8141</a>.
          </p>
        </section>
      </div>
    </LegalPageLayout>
  )
}
