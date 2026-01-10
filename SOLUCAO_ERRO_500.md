# 🔧 Solução para Erro 500 - "Unexpected token '<', "<!DOCTYPE"..."

## ✅ O que foi corrigido

### Problema Identificado
O Resend estava sendo instanciado **antes** de verificar se a API key estava configurada, causando um erro que fazia o Next.js retornar uma página HTML de erro em vez de JSON.

### Correção Aplicada
Movemos a instanciação do `Resend` para **dentro** da função, **após** verificar se a chave existe.

**Antes (❌ causava erro):**
```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY) // ❌ undefined causa erro

export async function sendOnboardingEmail(...) {
  // ...
}
```

**Depois (✅ correto):**
```typescript
import { Resend } from 'resend'

export async function sendOnboardingEmail(...) {
  if (!process.env.RESEND_API_KEY) {
    // Retorna erro amigável
    return { success: false, error: 'RESEND_API_KEY não configurada' }
  }
  
  const resend = new Resend(process.env.RESEND_API_KEY) // ✅ só instancia se existir
  // ...
}
```

## 🧪 Como Testar

### Teste 1: Página de Teste da API

1. Acesse: http://localhost:3000/test-api.html
2. Clique em "🧪 Testar API"
3. Deve aparecer:
   ```json
   {
     "success": true,
     "kycId": "KYC-...",
     "message": "Cadastro enviado com sucesso!",
     "emailSent": false
   }
   ```

### Teste 2: Formulário Completo

1. Acesse: http://localhost:3000/app/onboarding
2. Preencha todos os dados
3. Envie documentos (RG/CNH frente e verso)
4. Clique em "Enviar Cadastro"
5. Deve aparecer mensagem de sucesso
6. Verifique o console do navegador (F12) para ver os logs

## 📊 O que acontece agora

### SEM Resend configurado (situação atual):
```
1. Usuário envia cadastro
   ↓
2. API recebe e valida dados ✅
   ↓
3. API processa documentos ✅
   ↓
4. API tenta enviar email ⚠️
   → Email não é enviado (apenas log)
   → API retorna sucesso mesmo assim
   ↓
5. Usuário vê "Cadastro enviado com sucesso!" ✅
   ↓
6. Dados e arquivos são logados no console do servidor 📋
```

### COM Resend configurado:
```
1. Usuário envia cadastro
   ↓
2. API recebe e valida dados ✅
   ↓
3. API processa documentos ✅
   ↓
4. API envia email 📧
   → Email enviado para novasolidumfinances@gmail.com
   → Documentos anexados
   ↓
5. Usuário vê "Cadastro enviado com sucesso!" ✅
   ↓
6. Você recebe email com todos os dados 📧
```

## 🔍 Logs Esperados no Console do Servidor

Quando um cadastro é enviado, você deve ver:

```
📥 Recebendo submissão de onboarding...
📎 Arquivo recebido - documentFront: { name: 'rg-frente.jpg', type: 'image/jpeg', size: '123.45 KB' }
📎 Arquivo recebido - documentBack: { name: 'rg-verso.jpg', type: 'image/jpeg', size: '98.76 KB' }
✅ Total de arquivos recebidos: 2
📧 Preparando anexos para email...
📧 Enviando email com dados do cadastro...
⚠️ RESEND_API_KEY não configurada. Email não será enviado.
📋 [MOCK] Dados que seriam enviados por email: { accountType: 'PF', email: 'teste@teste.com', attachmentsCount: 2 }
💾 Dados do cadastro recebidos: { kycId: 'KYC-...', accountType: 'PF', email: 'teste@teste.com', filesCount: 2, emailSent: false }
✅ Cadastro processado com sucesso!
```

## ⚡ Próximos Passos

1. **Testar agora**: Use a página `test-api.html` ou o formulário completo
2. **Configurar email (opcional)**: Siga `CONFIGURAR_EMAIL.md`
3. **Limpar arquivo de teste**: Depois de testar, pode deletar `test-api.html`

## 🆘 Se ainda der erro

1. **Limpe o cache do navegador**:
   - Chrome/Edge: Ctrl+Shift+Del → "Imagens e arquivos em cache"
   - Ou abra em aba anônima: Ctrl+Shift+N

2. **Force refresh na página**:
   - Windows: Ctrl+Shift+R
   - Mac: Cmd+Shift+R

3. **Verifique o console do navegador (F12)**:
   - Procure por erros em vermelho
   - Copie e envie a mensagem completa

4. **Verifique o terminal onde o servidor está rodando**:
   - Procure por erros em vermelho
   - Stack traces completas ajudam a debugar
