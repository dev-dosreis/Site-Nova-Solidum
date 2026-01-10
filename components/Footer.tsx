import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-navy text-white py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <p className="text-sm opacity-90">
            © 2025 Nova Solidum Finances LTDA. Todos os direitos reservados{' '}
            <Link href="/termos" className="hover:underline">
              | Termos de Uso
            </Link>{' '}
            <Link href="/compliance" className="hover:underline">
              | Políticas de Compliance
            </Link>{' '}
            <Link href="/privacidade" className="hover:underline">
              | Política de Privacidade
            </Link>
          </p>
        </div>

        <div className="mb-8 pt-8 border-t border-navy-light">
          <p className="text-sm text-center opacity-80 leading-relaxed">
            &ldquo;Disclaimer - A Nova Solidum Finances é uma Prestadora de
            Serviços de Ativos Virtuais (PSAV), constituída no território
            brasileiro, inscrita no CNPJ sob o nº 63.010.454/0001-63, com a
            finalidade de prestar serviços de intermediação em operações com
            ativos virtuais — compreendendo compra e/ou venda de criptoativos.
            A empresa é classificada como intermediária, nos termos da Consulta
            Pública nº 109/2024 do Banco Central do Brasil. O licenciamento
            junto ao Banco Central será requerido tão logo o regulador inicie a
            fase de adequação legal, etapa que, até o presente momento, ainda
            não foi formalmente implementada. Não há necessidade de registro da
            CVM, uma vez que não se trata de operações/serviços com valores
            mobiliários&rdquo;.
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <Image
            src="/assets/Nova.jpeg"
            alt="Nova Solidum Finances"
            width={100}
            height={100}
            className="h-20 w-auto"
          />
        </div>

        <div className="text-center mt-6">
          <a
            href="https://wa.me/5511914998141"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm opacity-80 hover:opacity-100 transition-opacity"
          >
            Desenvolvido por CODNODO
          </a>
        </div>
      </div>
    </footer>
  )
}
