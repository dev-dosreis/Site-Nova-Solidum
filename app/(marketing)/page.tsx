import Link from 'next/link'
import CryptoCarousel from '@/components/CryptoCarousel'
import QuoteTransparency from '@/components/QuoteTransparency'
import TradingViewChart from '@/components/TradingViewChart'

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section id="inicio" className="bg-white py-20 min-h-screen flex items-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6 text-center">
            Nova Solidum
          </h1>
          <p className="text-xl md:text-2xl text-gray mb-12 text-center max-w-3xl mx-auto">
            Somos a ponte entre o real e o digital. Transformando ativos digitais
            em soluções reais para o seu dia a dia.
          </p>

          {/* Crypto Carousel */}
          <CryptoCarousel />

          {/* Quote Transparency Section */}
          <div className="mt-12">
            <QuoteTransparency />
          </div>

          {/* TradingView Chart */}
          <div className="mt-12">
            <TradingViewChart symbol="BINANCE:USDTBRL" height={500} />
          </div>
        </div>
      </section>

      {/* Trading Section */}
      <section id="negociar" className="py-20 bg-gray-lighter">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">
              Negocie Cripto em Segundos
            </h2>
            <p className="text-lg text-gray max-w-2xl mx-auto">
              Compre, venda e troque criptoativos de forma simples e segura. Faça
              operação via PIX
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg mb-12 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-navy mb-4">Comece a Negociar</h3>
            <p className="text-gray mb-6">
              Faça o onboarding ou crie uma conta para comprar e vender ativos digitais
              (criptoativos).
            </p>
            <Link
              href="/app/onboarding"
              className="inline-block px-8 py-3 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red"
            >
              Entrar / Cadastrar
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-red mb-4">{feature.icon}</div>
                <h4 className="text-xl font-semibold text-navy mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Quem Somos</h2>
            <p className="text-xl text-gray italic">
              &ldquo;Somos a ponte entre o real e o digital.&rdquo;
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-lg text-gray mb-6 leading-relaxed">
              Na Nova Solidum Finances, acreditamos que o futuro das finanças deve ser
              simples, acessível e conectado. Não se trata de escolher entre o mundo
              tradicional ou o digital, mas de construir uma ponte entre os dois.
              Criamos o melhor e mais seguro ecossistema cripto para que qualquer pessoa
              possa comprar, usar e viver o cripto de forma prática e confiável. Nosso
              compromisso é transformar ativos digitais em soluções reais, aproximando a
              tecnologia da vida cotidiana de pessoas e empresas.
            </p>
            <p className="text-xl font-semibold text-navy italic text-center">
              &ldquo;O melhor e mais seguro elo entre o real e o digital.&rdquo;
            </p>
          </div>

          {/* Mission, Vision, Values */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {mvv.map((item, index) => (
              <div key={index} className="bg-gray-lighter rounded-lg p-6">
                <h3 className="text-2xl font-bold text-navy mb-4">{item.title}</h3>
                {item.type === 'list' && Array.isArray(item.content) ? (
                  <ul className="space-y-2 text-gray">
                    {item.content.map((li: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-red mt-1">•</span>
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray leading-relaxed">{typeof item.content === 'string' ? item.content : ''}</p>
                )}
              </div>
            ))}
          </div>

          {/* History */}
          <div className="max-w-4xl mx-auto mb-12">
            <h3 className="text-3xl font-bold text-navy mb-4 text-center">
              Nossa História
            </h3>
            <p className="text-lg text-gray mb-4 leading-relaxed">
              A Nova Solidum nasceu para resolver um problema real: a barreira de entrada
              no mercado cripto. Enquanto muitos se perdiam em plataformas complexas,
              criamos uma experiência simples, segura e intuitiva. De compras rápidas com
              PIX até a possibilidade de comerciantes aceitarem criptomoedas, a Nova
              Solidum surgiu para empoderar pessoas e empresas e conectar o real ao
              digital.
            </p>
            <p className="text-xl font-semibold text-navy italic text-center">
              &ldquo;Democratizando o acesso às finanças digitais.&rdquo;
            </p>
          </div>

          {/* Final CTA */}
          <div className="text-center bg-red text-white rounded-xl p-12 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-6">
              Junte-se à Nova Solidum Finances.
            </h3>
            <Link
              href="/app/onboarding"
              className="inline-block px-8 py-4 bg-white text-red rounded-lg hover:bg-gray-lighter transition-colors font-bold text-lg shadow-lg"
            >
              Começar
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

const features = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
        <path
          d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Transações Instantâneas',
    description:
      'Transações seguras. compre e venda cripto de maneira segura e sem depender de interfaces complexas e procedimentos burocratizados.',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
        <path
          d="M7 11V7C7 4.79086 8.79086 3 11 3H13C15.2091 3 17 4.79086 17 7V11"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="16.5" r="1.5" fill="currentColor" />
      </svg>
    ),
    title: 'Máxima Segurança',
    description:
      'Segurança de nível bancário com compliance total. Seus ativos protegidos 24/7.',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2V22M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Melhores Taxas',
    description:
      'As melhores taxas do mercado. Transparência total em cada transação.',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
        {/* Círculo externo */}
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="2"
        />
        {/* Símbolo Bitcoin ₿ */}
        <path
          d="M12 6V8M12 16V18M9 9C9 8.44772 9.44772 8 10 8H14C14.5523 8 15 8.44772 15 9V10C15 10.5523 14.5523 11 14 11H10C9.44772 11 9 11.4477 9 12V13C9 13.5523 9.44772 14 10 14H14C14.5523 14 15 14.4477 15 15V16C15 16.5523 14.5523 17 14 17H10C9.44772 17 9 16.5523 9 16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Múltiplas Criptos',
    description:
      'Variedade de ativos digitais. Diversifique as suas operações de maneira facilitada e intuitiva.',
  },
]

const mvv = [
  {
    title: 'Missão',
    type: 'text',
    content:
      'Conectar pessoas, empresas e comunidades ao universo das criptomoedas, oferecendo soluções seguras e acessíveis que simplificam o uso das finanças digitais no dia a dia.',
  },
  {
    title: 'Visão',
    type: 'text',
    content:
      'Até 2030, ser a principal referência no Brasil e América Latina em integração entre economia tradicional e digital, consolidando a Nova Solidum como o melhor e mais seguro ecossistema cripto.',
  },
  {
    title: 'Valores',
    type: 'list',
    content: [
      'Acessibilidade – democratizar o uso do cripto',
      'Inovação – tecnologia como motor',
      'Segurança – confiança em cada transação',
      'Transparência – atuação ética',
      'Liberdade – empoderar escolhas',
      'Impacto Positivo – gerar inclusão',
    ],
  },
]
