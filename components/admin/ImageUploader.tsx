'use client'

import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'
import imageCompression from 'browser-image-compression'
import { createClient } from '@/lib/supabase/client'

const bucket = 'photos'

type Props = {
  currentImageUrl?: string | null
  onUpload: (url: string | null) => void
  label?: string
}

function randomString(length = 8) {
  return Math.random().toString(36).substring(2, 2 + length)
}

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_SIZE = 10 * 1024 * 1024

export default function ImageUploader({ currentImageUrl, onUpload, label }: Props) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(currentImageUrl ?? null)
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFile(file: File) {
    setError(null)
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Format non supporté. Utilisez JPG, PNG ou WEBP.')
      return
    }
    if (file.size > MAX_SIZE) {
      setError('Fichier trop volumineux (max 10 Mo).')
      return
    }
    setUploading(true)
    try {
      const compressed = await imageCompression(file, {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
        fileType: 'image/webp',
      })
      const filename = `${Date.now()}-${randomString()}.webp`
      const supabase = createClient()
      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filename, compressed, { contentType: 'image/webp', upsert: false })
      if (uploadError) throw uploadError
      const { data } = supabase.storage.from(bucket).getPublicUrl(filename)
      setPreview(data.publicUrl)
      onUpload(data.publicUrl)
    } catch {
      setError("Erreur lors de l'upload. Réessayez.")
    } finally {
      setUploading(false)
    }
  }

  function handleDelete() {
    setPreview(null)
    onUpload(null)
  }

  function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    e.target.value = ''
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  return (
    <div className="space-y-2">
      {label && (
        <p className="text-xs uppercase tracking-wider text-sauge/60 mb-1">{label}</p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={onInputChange}
      />

      {preview ? (
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Aperçu" className="w-full h-full object-cover" />
          {uploading ? (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3">
              <p className="text-white text-sm">Compression et envoi...</p>
              <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-sauge rounded-full animate-pulse w-2/3" />
              </div>
            </div>
          ) : (
            <div className="absolute inset-x-0 bottom-0 bg-black/50 p-3 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="bg-white text-sauge text-xs font-medium px-4 py-2 rounded hover:bg-lin transition-colors"
              >
                Changer
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="bg-brique text-white text-xs font-medium px-4 py-2 rounded hover:bg-brique/80 transition-colors"
              >
                Supprimer
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          onClick={() => !uploading && inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          className={[
            'border-2 border-dashed rounded-lg p-12 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors',
            isDragging
              ? 'border-sauge bg-sauge/5'
              : 'border-sauge/40 bg-lin hover:border-sauge/70',
          ].join(' ')}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-3">
              <p className="text-sm text-sauge/70">Compression et envoi...</p>
              <div className="w-48 h-1 bg-sauge/10 rounded-full overflow-hidden">
                <div className="h-full bg-sauge rounded-full animate-pulse w-2/3" />
              </div>
            </div>
          ) : (
            <>
              <Upload className="w-8 h-8 text-sauge/60" />
              <p className="text-sm text-sauge/70 text-center">
                Glissez une image ou cliquez pour sélectionner
              </p>
              <p className="text-xs text-sauge/40">JPG, PNG, WEBP — max 10 Mo</p>
            </>
          )}
        </div>
      )}

      {error && <p className="text-xs text-brique mt-1">{error}</p>}
    </div>
  )
}
