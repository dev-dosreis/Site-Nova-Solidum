import { NextRequest, NextResponse } from 'next/server'

/**
 * API Route para finalizar upload e confirmar
 * Mock MVP - Estrutura pronta para notificar backend
 * TODO: Integrar com backend real para confirmar upload
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fileKey } = body

    if (!fileKey) {
      return NextResponse.json({ error: 'fileKey é obrigatório' }, { status: 400 })
    }

    // Mock: Confirmar upload
    // TODO: Notificar backend que arquivo foi enviado com sucesso
    console.log('✅ [MOCK] Upload finalizado:', {
      fileKey,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Upload finalizado com sucesso',
        fileKey,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('❌ Erro ao finalizar upload:', error)
    return NextResponse.json(
      {
        error: 'Erro ao finalizar upload',
        message: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    )
  }
}
