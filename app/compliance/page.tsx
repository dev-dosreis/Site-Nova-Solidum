import LegalPageLayout from '@/components/LegalPageLayout'

export default function CompliancePage() {
  return (
    <LegalPageLayout
      title="Políticas de Compliance"
      version="1.0"
      lastUpdated="2026-01-10"
    >
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">1. Compromisso com Compliance</h2>
          <p>
            A Nova Solidum Finances LTDA está comprometida em operar em total conformidade com
            todas as leis, regulamentos e normas aplicáveis, incluindo o Marco Legal dos
            Criptoativos (Lei 14.478/2022), a LGPD (Lei 13.709/2018), e as diretrizes do Banco
            Central do Brasil.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">2. Prestadora de Serviços de Ativos Virtuais (PSAV)</h2>
          <p>
            A Nova Solidum é classificada como intermediária, nos termos da Consulta Pública nº
            109/2024 do Banco Central do Brasil. O licenciamento junto ao Banco Central será
            requerido tão logo o regulador inicie a fase de adequação legal, etapa que, até o
            presente momento, ainda não foi formalmente implementada.
          </p>
          <p className="mt-4">
            <strong>CNPJ:</strong> 63.010.454/0001-63
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">3. Know Your Customer (KYC) e Anti-Lavagem de Dinheiro (AML)</h2>
          <p>
            Implementamos procedimentos rigorosos de KYC e AML para:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Verificar a identidade de todos os clientes antes de permitir transações</li>
            <li>Monitorar transações em busca de padrões suspeitos</li>
            <li>Reportar atividades suspeitas às autoridades competentes</li>
            <li>Manter registros detalhados de todas as operações</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">4. Proteção de Dados (LGPD)</h2>
          <p>
            Cumprimos integralmente a Lei Geral de Proteção de Dados (LGPD), garantindo:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Tratamento de dados apenas para finalidades específicas e legítimas</li>
            <li>Segurança adequada dos dados pessoais</li>
            <li>Transparência sobre o uso dos dados</li>
            <li>Respeito aos direitos dos titulares de dados</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">5. Transparência e Prestação de Contas</h2>
          <p>
            Mantemos políticas claras e acessíveis sobre nossos processos, taxas, e condições de
            serviço. Todas as transações são registradas e podem ser rastreadas para fins de
            auditoria e compliance.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">6. Auditoria e Monitoramento</h2>
          <p>
            Realizamos auditorias internas regulares e monitoramento contínuo de nossos processos
            para garantir conformidade e identificar oportunidades de melhoria. Estamos abertos a
            auditorias externas quando necessário para fins regulatórios.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">7. Treinamento e Capacitação</h2>
          <p>
            Nossa equipe recebe treinamento contínuo sobre regulamentações, políticas de
            compliance, e melhores práticas do setor para garantir que todos compreendam e sigam
            os procedimentos corretos.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">8. Canal de Denúncias</h2>
          <p>
            Mantemos um canal confidencial para receber denúncias de possíveis violações de
            compliance ou irregularidades. Para reportar questões relacionadas a compliance:
          </p>
          <ul className="list-none space-y-2 ml-4 mt-4">
            <li>
              <strong>Email:</strong>{' '}
              <a href="mailto:compliance@novasolidum.com" className="text-red hover:underline">
                compliance@novasolidum.com
              </a>
            </li>
            <li>
              <strong>WhatsApp:</strong>{' '}
              <a href="https://wa.me/5511914998141" className="text-red hover:underline" target="_blank" rel="noopener noreferrer">+55 11 91499-8141</a>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">9. Atualizações Regulatórias</h2>
          <p>
            Monitoramos ativamente mudanças na regulamentação e atualizamos nossas políticas e
            procedimentos conforme necessário para garantir conformidade contínua. Notificaremos
            os clientes sobre mudanças significativas que possam afetá-los.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4">10. Contato</h2>
          <p>
            Para questões sobre compliance ou políticas regulatórias, entre em contato através dos
            canais indicados acima.
          </p>
        </section>
      </div>
    </LegalPageLayout>
  )
}
