# 📧 Como Configurar o Email (Resend)

## ✅ Email Destinatário Configurado

O email que receberá os cadastros já está configurado:
- **Email**: `novasolidumfinances@gmail.com`

## 🔑 Passo a Passo para Ativar o Envio

### 1. Criar Conta no Resend (GRÁTIS)

1. Acesse: https://resend.com
2. Clique em **"Sign Up"**
3. Use seu email: `novasolidumfinances@gmail.com`
4. Confirme o email

### 2. Obter API Key

1. Faça login no Resend
2. Vá em **"API Keys"** no menu lateral
3. Clique em **"Create API Key"**
4. Dê um nome: `Nova Solidum Dev`
5. Copie a chave (começa com `re_`)
   - ⚠️ **IMPORTANTE**: Salve em um lugar seguro, ela só aparece uma vez!

### 3. Configurar no Projeto

Edite o arquivo `.env.local` na raiz do projeto e descomente estas linhas:

```env
# Resend Email
RESEND_API_KEY=re_sua_chave_aqui_cole_a_chave_que_copiou
EMAIL_FROM=onboarding@resend.dev
ONBOARDING_RECIPIENT_EMAIL=novasolidumfinances@gmail.com
```

**Substitua** `re_sua_chave_aqui_cole_a_chave_que_copiou` pela chave que você copiou.

### 4. Reiniciar o Servidor

No terminal, pare o servidor (Ctrl+C) e inicie novamente:

```bash
npm run dev
```

## ✅ Pronto! Agora os emails serão enviados

### Como Testar

1. Acesse: http://localhost:3000/app/onboarding
2. Preencha o formulário completo
3. Envie os documentos obrigatórios
4. Clique em "Enviar Cadastro"
5. Verifique o email: `novasolidumfinances@gmail.com`

## 📧 O que você vai receber

- **Assunto**: "Novo Cadastro KYC - PF/PJ - DD/MM/AAAA"
- **Corpo**: Todos os dados formatados em HTML
- **Anexos**: Todos os documentos (RG/CNH, comprovantes, etc.)

## 🆓 Plano Gratuito

- **100 emails por dia** (mais que suficiente para começar)
- **Sem cartão de crédito necessário**
- **Upgrade depois se precisar**

## 🔧 Configuração Avançada (Opcional)

### Usar Email Personalizado

Se você quiser usar `onboarding@novasolidum.com` em vez de `onboarding@resend.dev`:

1. No Resend, vá em **"Domains"**
2. Clique em **"Add Domain"**
3. Digite: `novasolidum.com`
4. Siga as instruções para configurar DNS
5. Aguarde verificação (pode levar algumas horas)
6. Depois, altere no `.env.local`:
   ```env
   EMAIL_FROM=onboarding@novasolidum.com
   ```

## 🐛 Problemas?

### Email não está chegando

1. Verifique a pasta de **Spam/Lixo Eletrônico**
2. Adicione `onboarding@resend.dev` aos contatos
3. Verifique se a API Key está correta no `.env.local`
4. Verifique os logs do servidor no terminal

### Erro "RESEND_API_KEY não configurada"

- Verifique se descomentou a linha no `.env.local`
- Verifique se reiniciou o servidor após editar
- Verifique se a chave começa com `re_`

## 📞 Suporte

- Documentação: https://resend.com/docs
- Discord: https://resend.com/discord
- Email: support@resend.com
