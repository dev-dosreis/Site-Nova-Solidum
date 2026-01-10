# 📧 Configuração de Email - Resend

## Como configurar o envio de emails

### 1. Criar conta no Resend

1. Acesse: https://resend.com
2. Crie uma conta gratuita (100 emails/dia grátis)
3. Vá em **API Keys** e crie uma nova chave
4. Copie a chave (começa com `re_`)

### 2. Configurar domínio (Opcional mas recomendado)

Para usar um email personalizado como `onboarding@novasolidum.com`:

1. No Resend, vá em **Domains**
2. Adicione seu domínio `novasolidum.com`
3. Configure os registros DNS conforme instruções
4. Aguarde verificação (pode levar algumas horas)

**OU** use o email de teste do Resend temporariamente:
- `onboarding@resend.dev` (funciona imediatamente, mas pode ir para spam)

### 3. Configurar variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Resend API Key
RESEND_API_KEY=re_sua_chave_aqui

# Email remetente (use seu domínio verificado ou resend.dev)
EMAIL_FROM=onboarding@novasolidum.com

# Email destinatário (onde você quer receber os cadastros)
ONBOARDING_RECIPIENT_EMAIL=seu-email@exemplo.com
```

### 4. Testar

1. Faça um cadastro de teste no formulário
2. Verifique se o email chegou na caixa de entrada
3. Se não chegou, verifique a pasta de spam

## 📋 O que é enviado no email

- **Assunto**: "Novo Cadastro KYC - PF/PJ - DD/MM/AAAA"
- **Corpo**: Todos os dados do formulário formatados em HTML
- **Anexos**: Todos os documentos enviados (RG/CNH, comprovantes, etc.)

## 🔒 Segurança

- A API key do Resend deve ficar **SOMENTE** no `.env.local`
- **NUNCA** commite o `.env.local` no Git (já está no .gitignore)
- Use variáveis de ambiente no servidor de produção também

## 💰 Custos

- **Plano Gratuito**: 100 emails/dia
- **Plano Pro**: $20/mês - 50.000 emails/mês
- Mais informações: https://resend.com/pricing

## 🐛 Troubleshooting

### Email não está sendo enviado

1. Verifique se `RESEND_API_KEY` está configurada
2. Verifique os logs do servidor (console)
3. Verifique se o domínio está verificado (se usando email personalizado)
4. Use `onboarding@resend.dev` temporariamente para testes

### Emails indo para spam

1. Configure SPF/DKIM no seu domínio
2. Use um domínio verificado
3. Adicione o email do Resend aos contatos
