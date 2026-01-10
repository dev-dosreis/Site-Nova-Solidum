import LegalPageLayout from '@/components/LegalPageLayout'
import Link from 'next/link'

export default function TarifasPage() {
  return (
    <LegalPageLayout
      title="Tarifas e Custos"
      version="1.0"
      lastUpdated="2026-01-10"
    >
      <div className="space-y-6">
        <div className="bg-gray-lighter border border-gray rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-navy mb-4">
            Informações em Revisão
          </h2>
          <p className="text-gray mb-6">
            Nossa tabela de tarifas e custos está em processo de atualização para garantir
            transparência total e conformidade com as melhores práticas do mercado.
          </p>
          <p className="text-gray mb-6">
            Estamos trabalhando para disponibilizar informações detalhadas sobre:
          </p>
          <ul className="list-disc list-inside space-y-2 text-left max-w-md mx-auto mb-6 text-gray">
            <li>Taxas de compra e venda de criptoativos</li>
            <li>Spread e margens aplicadas</li>
            <li>Custos de transação e liquidação</li>
            <li>Taxas de depósito e saque</li>
            <li>Condições especiais para clientes PJ</li>
          </ul>
          <p className="text-gray mb-6">
            Em breve, você terá acesso a todas as informações de tarifas de forma clara e
            transparente.
          </p>
          <div className="space-y-3">
            <p className="text-navy font-medium">
              Precisa de informações sobre tarifas agora?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/5511914998141"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red inline-block"
              >
                Falar com Suporte
              </a>
              <Link
                href="/compliance"
                className="px-6 py-3 bg-gray text-white rounded-lg hover:bg-gray-dark transition-colors font-medium inline-block"
              >
                Ver Políticas de Compliance
              </Link>
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">Transparência de Preços</h2>
          <p>
            Quando disponíveis, nossas tarifas serão exibidas de forma clara e transparente em
            todas as etapas da transação. Você sempre saberá exatamente quanto está pagando antes
            de confirmar qualquer operação.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">Sem Custos Ocultos</h2>
          <p>
            Comprometemo-nos a não aplicar custos ocultos. Todas as taxas e condições serão
            comunicadas antecipadamente e documentadas adequadamente.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">Competitividade de Mercado</h2>
          <p>
            Nossas tarifas são projetadas para serem competitivas e justas, oferecendo valor aos
            nossos clientes enquanto mantemos a sustentabilidade e qualidade do serviço.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">Atualizações</h2>
          <p>
            Esta página será atualizada assim que as informações de tarifas estiverem
            finalizadas. Recomendamos verificar periodicamente para ficar informado sobre nossas
            condições comerciais.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">Contato</h2>
          <p>
            Para informações específicas sobre tarifas ou condições comerciais, entre em contato:
          </p>
          <ul className="list-none space-y-2 ml-4 mt-4">
            <li>
              <strong>WhatsApp:</strong>{' '}
              <a href="https://wa.me/5511914998141" className="text-red hover:underline" target="_blank" rel="noopener noreferrer">+55 11 91499-8141</a>
            </li>
            <li>
              <strong>Email:</strong>{' '}
              <a href="mailto:contato@novasolidum.com" className="text-red hover:underline">
                contato@novasolidum.com
              </a>
            </li>
          </ul>
        </section>
      </div>
    </LegalPageLayout>
  )
}
