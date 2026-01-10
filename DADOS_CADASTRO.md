# 📋 Como Funcionam os Dados de Cadastro

## 🔄 Fluxo de Coleta de Dados

### 1. Preenchimento do Formulário (5 Steps)

```
Step 1: Conta (Email, Telefone, Senha)
   ↓
Step 2: Dados Pessoais (CPF/CNPJ, Nome, etc.)
   ↓
Step 3: Endereço (CEP, Rua, Número, etc.)
   ↓
Step 4: Documentos (RG/CNH Frente e Verso, Comprovantes, etc.)
   ↓
Step 5: Revisão e Envio
```

### 2. Armazenamento Temporário

- **Dados do formulário**: Salvos em `localStorage` (podem ser recuperados se o usuário fechar a página)
- **Arquivos (documentos)**: Salvos em `window.__onboarding_documents` (memória temporária do navegador)

> ⚠️ Os arquivos são perdidos se o usuário atualizar a página (F5), pois estão na memória RAM.

### 3. Envio Final

Quando o usuário clica em **"Enviar Cadastro"**:

1. Todos os dados são coletados
2. Arquivos são convertidos para formato enviável
3. Tudo é enviado para `/api/onboarding/submit`
4. A API processa e envia por email
5. `localStorage` e `window.__onboarding_documents` são limpos
6. Usuário é redirecionado para home

## 📧 Onde os Dados São Enviados

### Opção 1: Email (IMPLEMENTADO)

- **Serviço**: Resend (https://resend.com)
- **Formato**: Email HTML com todos os dados
- **Anexos**: Todos os documentos (RG/CNH, comprovantes, etc.)
- **Destinatário**: Configurado em `.env.local` (`ONBOARDING_RECIPIENT_EMAIL`)

**Como funciona:**
```
Usuário preenche → API recebe → Email é enviado → Você recebe no email
```

### Opção 2: Console Log (FALLBACK)

Se o Resend não estiver configurado:
- Dados são logados no console do servidor
- Arquivos NÃO são salvos (apenas seus metadados)
- Útil apenas para desenvolvimento/testes

## 🔧 Configuração Atual

### SEM Resend configurado:
```
✅ Formulário funciona
✅ Dados são validados
⚠️ Email NÃO é enviado
⚠️ Documentos são perdidos
📋 Logs aparecem no console
```

### COM Resend configurado:
```
✅ Formulário funciona
✅ Dados são validados
✅ Email É enviado
✅ Documentos são anexados
📧 Você recebe tudo por email
```

## 📝 Dados Coletados

### Para Pessoa Física (PF):
- Email, telefone, senha
- Nome completo, CPF, RG/CNH, data de nascimento
- Endereço completo
- Documentos:
  - RG/CNH (frente e verso) ⚠️ OBRIGATÓRIOS
  - Selfie (opcional)
  - Comprovante de endereço (opcional)

### Para Pessoa Jurídica (PJ):
- Email, telefone, senha
- Razão social, CNPJ, nome fantasia, data de fundação
- CNAE principal
- Email e telefone da empresa
- Dados do administrador/representante legal
- Endereço da empresa
- Documentos:
  - Contrato social (opcional)
  - Cartão CNPJ (opcional)
  - RG/CNH do administrador (frente e verso) ⚠️ OBRIGATÓRIOS
  - Comprovante de endereço da empresa (opcional)

## 🔒 Segurança

### O que NÃO fazemos:
- ❌ Não salvamos em banco de dados (por enquanto)
- ❌ Não armazenamos em servidores terceiros
- ❌ Não compartilhamos com ninguém

### O que fazemos:
- ✅ Enviamos diretamente para seu email
- ✅ Validamos os dados antes de enviar
- ✅ Usamos HTTPS para transmissão
- ✅ Limpamos dados temporários após envio

## 🚀 Próximos Passos (Opcional)

Se você quiser escalar no futuro:

1. **Banco de Dados**: PostgreSQL/MongoDB para armazenar dados estruturados
2. **Storage**: AWS S3/Cloudflare R2 para documentos
3. **Webhook**: Notificar sistemas externos quando chega cadastro
4. **Dashboard Admin**: Interface para revisar cadastros
5. **CRM Integration**: Enviar para Salesforce, HubSpot, etc.

## 🆘 Troubleshooting

### "Documentos obrigatórios faltando"
- Verifique se enviou RG/CNH frente E verso
- Não atualize a página (F5) após upload
- Formatos aceitos: PDF, JPG, PNG
- Tamanho máximo: 5MB por arquivo

### "Email não está sendo enviado"
1. Verifique se `RESEND_API_KEY` está configurada em `.env.local`
2. Reinicie o servidor: `npm run dev`
3. Verifique logs do servidor no terminal
4. Teste com email de teste: `onboarding@resend.dev`

### "Erro ao enviar formulário"
1. Abra o Console do navegador (F12)
2. Veja os logs detalhados
3. Verifique se todos os campos obrigatórios estão preenchidos
4. Tente novamente
