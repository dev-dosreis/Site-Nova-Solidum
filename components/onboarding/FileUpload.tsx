'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { validateFile, getUploadUrl, uploadFileToPresignedUrl } from '@/lib/upload/service'

interface FileUploadProps {
  label: string
  name: string
  required?: boolean
  accept?: string
  value?: File | null
  onChange: (file: File | null) => void
  onError?: (error: string) => void
}

export default function FileUpload({
  label,
  name,
  required = false,
  accept = 'image/jpeg,image/png,application/pdf',
  value,
  onChange,
  onError,
}: FileUploadProps) {
  const [preview, setPreview] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) {
      onChange(null)
      setPreview(null)
      setError(null)
      return
    }

    // Validar arquivo
    const validation = validateFile(file)
    if (!validation.valid) {
      const errorMsg = validation.error || 'Arquivo inválido'
      setError(errorMsg)
      onError?.(errorMsg)
      e.target.value = ''
      return
    }

    setError(null)
    onChange(file)

    // Criar preview se for imagem
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      setPreview(null)
    }

    // Upload mock (será substituído por upload real)
    try {
      setUploading(true)
      const { uploadUrl } = await getUploadUrl(file.name, file.type, file.size)
      await uploadFileToPresignedUrl(file, uploadUrl, (prog) => {
        setProgress(prog.percentage)
      })
      setUploading(false)
      setProgress(0)
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Erro ao fazer upload'
      setError(errorMsg)
      onError?.(errorMsg)
      setUploading(false)
    }
  }

  const handleRemove = () => {
    onChange(null)
    setPreview(null)
    setError(null)
    setProgress(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  return (
    <div className="space-y-3">
      <label htmlFor={name} className="block text-sm font-medium text-navy">
        {label} {required && <span className="text-red">*</span>}
      </label>

      {!value && (
        <div className="border-2 border-dashed border-gray-lighter rounded-lg p-6 text-center hover:border-red transition-colors cursor-pointer">
          <input
            ref={fileInputRef}
            type="file"
            id={name}
            name={name}
            accept={accept}
            required={required}
            onChange={handleFileChange}
            className="hidden"
          />
          <label
            htmlFor={name}
            className="cursor-pointer block"
            onClick={(e) => {
              if (uploading) e.preventDefault()
            }}
          >
            <svg
              className="mx-auto h-12 w-12 text-gray mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p className="text-sm text-gray mb-1">
              Clique para fazer upload ou arraste o arquivo aqui
            </p>
            <p className="text-xs text-gray">
              {accept.includes('image/') ? 'JPG, PNG' : ''}
              {accept.includes('pdf') ? (accept.includes('image/') ? ' ou PDF' : 'PDF') : ''}{' '}
              (máx. 10MB)
            </p>
          </label>
        </div>
      )}

      {value && (
        <div className="border border-gray-lighter rounded-lg p-4 bg-gray-lighter">
          <div className="flex items-start gap-4">
            {preview && (
              <div className="relative w-24 h-24 flex-shrink-0">
                <Image
                  src={preview}
                  alt="Preview"
                  fill
                  className="object-cover rounded"
                />
              </div>
            )}

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-navy truncate">{value.name}</p>
                <button
                  type="button"
                  onClick={handleRemove}
                  className="text-red hover:text-red-dark ml-2 flex-shrink-0"
                  disabled={uploading}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <p className="text-xs text-gray mb-2">
                {formatFileSize(value.size)} • {value.type}
              </p>

              {uploading && (
                <div className="space-y-1">
                  <div className="w-full bg-gray-light rounded-full h-2">
                    <div
                      className="bg-red h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray">Enviando... {progress}%</p>
                </div>
              )}

              {!uploading && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm text-red hover:text-red-dark font-medium"
                >
                  Trocar arquivo
                </button>
              )}

              <input
                ref={fileInputRef}
                type="file"
                id={`${name}-replace`}
                accept={accept}
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>
        </div>
      )}

      {error && (
        <p className="text-sm text-red flex items-center gap-2">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {error}
        </p>
      )}

      <p className="text-xs text-gray">
        {accept.includes('image/') && accept.includes('pdf')
          ? 'JPG, PNG ou PDF'
          : accept.includes('image/')
          ? 'JPG, PNG'
          : 'PDF'}{' '}
        (máx. 10MB para upload, imagens serão comprimidas automaticamente)
      </p>
    </div>
  )
}
