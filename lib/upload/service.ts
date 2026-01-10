/**
 * Upload Service - Abstração para upload de arquivos
 * Mock MVP - Estrutura pronta para presigned URLs (S3/R2)
 */

export interface UploadConfig {
  maxSizeMB: number
  allowedTypes: string[]
}

export interface PresignedUrlResponse {
  uploadUrl: string
  fileKey: string
  expiresIn: number
}

export interface UploadProgress {
  loaded: number
  total: number
  percentage: number
}

const DEFAULT_CONFIG: UploadConfig = {
  maxSizeMB: 10,
  allowedTypes: ['image/jpeg', 'image/png', 'application/pdf'],
}

/**
 * Obter URL pré-assinada para upload
 * TODO: Integrar com S3/R2 real
 */
export async function getUploadUrl(
  fileName: string,
  fileType: string,
  fileSize: number
): Promise<PresignedUrlResponse> {
  // Validação básica
  if (!DEFAULT_CONFIG.allowedTypes.includes(fileType)) {
    throw new Error(`Tipo de arquivo não permitido: ${fileType}`)
  }

  const maxSizeBytes = DEFAULT_CONFIG.maxSizeMB * 1024 * 1024
  if (fileSize > maxSizeBytes) {
    throw new Error(
      `Arquivo muito grande. Máximo: ${DEFAULT_CONFIG.maxSizeMB}MB`
    )
  }

  // Mock: retornar estrutura pronta para integração real
  // TODO: Fazer requisição para /api/upload/presigned-url
  return {
    uploadUrl: `https://mock-upload-url.example.com/${fileName}`,
    fileKey: `uploads/${Date.now()}-${fileName}`,
    expiresIn: 3600, // 1 hora
  }
}

/**
 * Upload de arquivo para presigned URL
 * TODO: Implementar upload real para S3/R2
 */
export async function uploadFileToPresignedUrl(
  file: File,
  presignedUrl: string,
  onProgress?: (progress: UploadProgress) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    // Mock: simular upload com progresso
    // TODO: Implementar upload real com XMLHttpRequest ou fetch
    const total = file.size
    let loaded = 0

    const interval = setInterval(() => {
      loaded += total / 10
      if (loaded >= total) {
        loaded = total
        clearInterval(interval)
        resolve()
      } else if (onProgress) {
        onProgress({
          loaded,
          total,
          percentage: Math.round((loaded / total) * 100),
        })
      }
    }, 100)
  })
}

/**
 * Finalizar upload e confirmar
 * TODO: Notificar backend que arquivo foi enviado
 */
export async function finalizeUpload(fileKey: string): Promise<void> {
  // Mock: apenas logar
  // TODO: Fazer requisição para /api/upload/finalize
  console.log('Upload finalizado:', fileKey)
}

/**
 * Validar arquivo antes do upload
 */
export function validateFile(
  file: File,
  config: UploadConfig = DEFAULT_CONFIG
): { valid: boolean; error?: string } {
  const maxSizeBytes = config.maxSizeMB * 1024 * 1024

  if (file.size > maxSizeBytes) {
    return {
      valid: false,
      error: `Arquivo muito grande. Máximo: ${config.maxSizeMB}MB. Tamanho atual: ${(file.size / (1024 * 1024)).toFixed(2)}MB`,
    }
  }

  if (!config.allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: `Tipo de arquivo não permitido. Permitidos: ${config.allowedTypes.join(', ')}`,
    }
  }

  return { valid: true }
}
