import { NextRequest, NextResponse } from 'next/server'

/**
 * API Route para gerar presigned URL para upload
 * Mock MVP - Estrutura pronta para S3/R2
 * TODO: Integrar com S3/R2 real
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fileName, fileType, fileSize } = body

    if (!fileName || !fileType || !fileSize) {
      return NextResponse.json(
        { error: 'fileName, fileType e fileSize são obrigatórios' },
        { status: 400 }
      )
    }

    // Validação de tipo de arquivo
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf']
    if (!allowedTypes.includes(fileType)) {
      return NextResponse.json(
        { error: `Tipo de arquivo não permitido: ${fileType}` },
        { status: 400 }
      )
    }

    // Validação de tamanho (máx 10MB)
    const maxSizeBytes = 10 * 1024 * 1024
    if (fileSize > maxSizeBytes) {
      return NextResponse.json(
        {
          error: `Arquivo muito grande. Máximo: 10MB. Tamanho atual: ${(fileSize / (1024 * 1024)).toFixed(2)}MB`,
        },
        { status: 400 }
      )
    }

    // Mock: Gerar estrutura de presigned URL
    // TODO: Integrar com S3/R2 para gerar URL real
    const fileKey = `uploads/${Date.now()}-${fileName}`
    const expiresIn = 3600 // 1 hora

    console.log('📤 [MOCK] Presigned URL gerada:', {
      fileName,
      fileType,
      fileSize: `${(fileSize / 1024).toFixed(2)} KB`,
      fileKey,
      expiresIn,
    })

    return NextResponse.json(
      {
        uploadUrl: `https://mock-upload-url.example.com/${fileKey}`, // Mock URL
        fileKey,
        expiresIn,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('❌ Erro ao gerar presigned URL:', error)
    return NextResponse.json(
      {
        error: 'Erro ao gerar URL de upload',
        message: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    )
  }
}
