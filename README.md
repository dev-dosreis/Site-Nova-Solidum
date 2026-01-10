# Nova Solidum Finances - Next.js Full-Stack

Landing page e aplicação web desenvolvida para Nova Solidum Finances LTDA, migrada para Next.js 14 com TypeScript e TailwindCSS.

## 🚀 Tecnologias

- **Next.js 14** (App Router) - Framework React
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização
- **NextAuth** - Autenticação
- **React Hook Form + Zod** - Formulários e validação
- **Playwright** - Testes E2E
- **Sentry** - Observabilidade e tracking de erros

## 📁 Estrutura do Projeto

```
nova-solidum-dev/
├── app/
│   ├── (marketing)/          # Marketing pages (home)
│   ├── app/                  # App pages (requer auth)
│   │   ├── onboarding/       # KYC em etapas (stepper)
│   │   ├── quote/            # Cotação de cripto
│   │   ├── login/            # Login
│   │   └── dashboard/        # Dashboard pós-cadastro
│   ├── status/               # Status da API (público)
│   ├── termos/               # Termos de Uso
│   ├── privacidade/          # Política de Privacidade
│   ├── compliance/           # Políticas de Compliance
│   ├── tarifas/              # Tarifas (em revisão)
│   └── api/                  # API Routes
│       ├── quote/            # API de cotação
│       ├── onboarding/       # API de onboarding
│       ├── upload/           # API de upload (presigned URLs)
│       ├── status/           # Health check
│       └── auth/             # NextAuth
├── components/               # Componentes React
│   ├── onboarding/          # Componentes do onboarding
│   ├── Header.tsx           # Header com navegação
│   ├── Footer.tsx           # Footer
│   └── ...
├── lib/                     # Utilitários e serviços
│   ├── onboarding/          # Schemas e storage
│   ├── upload/              # Service de upload
│   ├── crypto/              # Service de cripto
│   ├── validations/         # Validações (CPF, CNPJ, etc.)
│   └── providers/           # Providers (Session)
├── tests/                   # Testes E2E (Playwright)
├── public/                  # Assets estáticos
└── ...
```

## 🛠️ Como Rodar

### Instalação

```bash
# Instalar dependências
npm install

# Ou com yarn
yarn install
```

### Desenvolvimento

```bash
# Rodar servidor de desenvolvimento
npm run dev

# Abrir http://localhost:3000
```

### Build

```bash
# Build para produção
npm run build

# Rodar build de produção
npm start
```

### Testes

```bash
# Type check
npm run typecheck

# Lint
npm run lint

# Testes E2E
npm run test:e2e

# Testes E2E com UI
npm run test:e2e:ui

# Testes E2E em modo headed
npm run test:e2e:headed
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env.local` baseado em `.env.local.example`:

```bash
# Next.js
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Sentry (opcional)
NEXT_PUBLIC_SENTRY_DSN=
SENTRY_ORG=
SENTRY_PROJECT=
```

## 📋 Funcionalidades

### ✅ Implementado

- ✅ Landing page marketing com estados de loading/error
- ✅ Onboarding KYC em 5 etapas (stepper)
- ✅ Validações completas (CPF, CNPJ, CEP, telefone, idade)
- ✅ Upload de documentos com preview e validação
- ✅ API de cotação com fallback (CoinGecko/Binance)
- ✅ Páginas legais versionadas (/termos, /privacidade, /compliance, /tarifas)
- ✅ Página de status da API (/status)
- ✅ Login placeholder com NextAuth (mock MVP)
- ✅ Dashboard placeholder pós-cadastro
- ✅ Sentry integrado (opcional)
- ✅ Testes E2E com Playwright
- ✅ CI pipeline com GitHub Actions

### 🚧 Em Desenvolvimento (Mock MVP)

- 🚧 Upload real para S3/R2 (estrutura pronta, usando mock)
- 🚧 Autenticação real (NextAuth com mock)
- 🚧 Email service (estrutura pronta, usando mock)
- 🚧 Backend real de onboarding (estrutura pronta, usando mock)

## 🧪 Testes

### E2E com Playwright

Os testes E2E cobrem:
- Home page renderiza e CTAs funcionam
- Onboarding PF: fluxo completo com validações
- Onboarding PJ: fluxo completo com validações
- Upload: validação de tipo/tamanho, preview

### Rodar Testes

```bash
# Todos os testes
npm run test:e2e

# Com UI interativa
npm run test:e2e:ui

# Modo debug
npm run test:e2e:debug
```

## 🔒 Segurança

- ✅ CSP headers configurados
- ✅ Validação server-side em todos os endpoints
- ✅ Validação de tipos de arquivo e tamanho
- ✅ Proteção anti-bot (honeypot)
- ✅ NextAuth com JWT seguro
- ✅ Sentry para tracking de erros (sem expor dados sensíveis)

## 📊 Observabilidade

- **Sentry**: Captura erros de frontend e API
- **Logs detalhados**: Console logs em desenvolvimento
- **Health check**: `/status` monitora estado dos serviços

## 🚀 Deploy

### Vercel (Recomendado)

O projeto está configurado para deploy na Vercel:

1. Conecte seu repositório na Vercel
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

### Build Manual

```bash
npm run build
npm start
```

## 📝 Notas Técnicas

1. **Upload**: Estrutura pronta para S3/R2, mas usa mock no MVP. TODOs marcados no código.
2. **Auth**: NextAuth com mock. Integrar com backend real posteriormente.
3. **Email**: Service pronto mas envia mock. Integrar Resend/SendGrid depois.
4. **CSP**: Next.js gerencia automaticamente.
5. **Design**: Cores/tipografia reusadas de `styles.css` no Tailwind config.
6. **Validações**: Lógica de CPF/CNPJ reusada de `script.js` original.

## 📄 Licença

© 2025 Nova Solidum Finances LTDA. Todos os direitos reservados.

---

**Desenvolvido por CODNODO**
