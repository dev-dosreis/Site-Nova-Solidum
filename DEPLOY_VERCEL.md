# 🚀 Deploy no Vercel - Nova Solidum

## ✅ Correções aplicadas

O `vercel.json` foi atualizado para Next.js. O erro do `routes-manifest.json` foi corrigido.

## 📋 Passo a Passo para Deploy

### 1. Conectar ao Vercel

1. Acesse: https://vercel.com
2. Faça login com GitHub
3. Clique em **"Add New..."** → **"Project"**
4. Selecione o repositório: `dev-dosreis/Site-Nova-Solidum`

### 2. Configurar Projeto

O Vercel detectará automaticamente que é Next.js:

- **Framework Preset**: Next.js
- **Build Command**: `npm run build` (já configurado)
- **Output Directory**: `.next` (já configurado)
- **Install Command**: `npm install` (já configurado)

### 3. Configurar Variáveis de Ambiente

Na seção **Environment Variables**, adicione:

```env
# NextAuth (se quiser adicionar autenticação depois)
NEXTAUTH_URL=https://seu-dominio.vercel.app
NEXTAUTH_SECRET=gere-uma-secret-aqui

# Resend (para envio de emails)
RESEND_API_KEY=re_sua_chave_aqui
EMAIL_FROM=onboarding@resend.dev
ONBOARDING_RECIPIENT_EMAIL=novasolidumfinances@gmail.com

# Sentry (opcional - monitoramento de erros)
SENTRY_DSN=
SENTRY_ORG=
SENTRY_PROJECT=
SENTRY_AUTH_TOKEN=
```

**Importante**: Só adicione as variáveis que você já configurou. O site funciona sem elas.

### 4. Deploy

Clique em **"Deploy"** e aguarde.

O Vercel irá:
- Instalar dependências
- Fazer build do Next.js
- Deploy automático

### 5. Verificar Deploy

Após o deploy, acesse a URL gerada (exemplo: `nova-solidum.vercel.app`)

Teste:
- ✅ Home page carrega
- ✅ Gráfico TradingView aparece
- ✅ Formulário de onboarding funciona
- ✅ Cotações aparecem

## 🔄 Deploy Automático

Cada push para `main` fará deploy automático no Vercel.

## 🌐 Domínio Customizado

### Adicionar domínio próprio

1. No projeto do Vercel, vá em **Settings** → **Domains**
2. Adicione seu domínio (ex: `novasolidum.com`)
3. Configure DNS conforme instruções do Vercel:

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com

Type: A
Name: @
Value: 76.76.21.21
```

## 🆘 Problemas Comuns

### Build falhou

1. Verifique os logs no Vercel
2. Teste o build localmente: `npm run build`
3. Verifique se todas as dependências estão no `package.json`

### Site carrega mas formulário não funciona

1. Verifique se as variáveis de ambiente estão configuradas
2. Verifique os logs da função (Vercel Dashboard → Functions)

### Emails não estão sendo enviados

1. Configure `RESEND_API_KEY` nas variáveis de ambiente
2. Verifique se o domínio está verificado no Resend
3. Veja os logs no painel do Resend

### Gráfico TradingView não aparece

1. Verifique Content Security Policy no `next.config.js`
2. Certifique-se de que `https://*.tradingview.com` está permitido
3. Force refresh no navegador (Ctrl+Shift+R)

## 📊 Monitoramento

### Vercel Analytics (gratuito)

No dashboard do Vercel, acesse **Analytics** para ver:
- Número de visitantes
- Páginas mais visitadas
- Performance

### Sentry (opcional)

Para monitorar erros em produção:
1. Crie conta em https://sentry.io
2. Crie um projeto Next.js
3. Configure as variáveis de ambiente

## 💰 Custos

**Vercel Free Tier** inclui:
- 100 GB de banda
- Builds ilimitados
- Domínios customizados ilimitados
- SSL automático
- Deploy automático

Suficiente para começar!

## 🔗 Links Úteis

- Dashboard Vercel: https://vercel.com/dashboard
- Documentação: https://vercel.com/docs
- Suporte: https://vercel.com/support
