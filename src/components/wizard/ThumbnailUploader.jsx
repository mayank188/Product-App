import React, { useCallback, useMemo, useState } from 'react'
import { Upload, Image as ImageIcon, RotateCcw } from 'lucide-react'
import { useImageUpload } from '@/hooks/useImageUpload'

const ThumbnailUploader = ({ value, onChange, onRemove }) => {
  const { uploadImage, uploading, error } = useImageUpload()
  const [localPreview, setLocalPreview] = useState(value || '')

  const preview = value || localPreview

  const onFile = async (file) => {
    if (!file) return
    // Immediately preview
    const objUrl = URL.createObjectURL(file)
    setLocalPreview(objUrl)

    try {
      const res = await uploadImage(file)
      onChange?.(res.url ? res : res.data)
      // mockAPI.uploadImage returns {data:{url,...}}
      if (res?.data?.url) onChange?.(res.data)
      else if (res?.url) onChange?.({ url: res.url })
      else onChange?.({ url: objUrl, name: file.name, size: file.size })
    } catch {
      // keep local preview
    }
  }

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      const file = e.dataTransfer?.files?.[0]
      onFile(file)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const handleBrowse = useCallback(
    (e) => {
      const file = e.target.files?.[0]
      if (file) onFile(file)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const currentLabel = useMemo(() => {
    if (uploading) return 'Uploading…'
    if (preview) return 'Replace thumbnail'
    return 'Upload thumbnail'
  }, [preview, uploading])

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">Product Thumbnail</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Drag & drop, preview, and replace.</div>
        </div>
      </div>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="relative rounded-2xl border-2 border-dashed border-gray-300 dark:border-dark-700 bg-white/40 dark:bg-dark-900/20 p-4"
      >
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/15 to-purple-600/15 border border-gray-200/70 dark:border-dark-700/60 flex items-center justify-center">
            {preview ? (
              <img src={preview} alt="" className="w-8 h-8 object-cover rounded-lg" />
            ) : (
              <ImageIcon className="w-6 h-6 text-gray-500 dark:text-gray-300" />
            )}
          </div>

          <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">{currentLabel}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">PNG/JPG up to 5MB</div>

          <div className="flex items-center gap-3">
            <label className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer border border-gray-200 dark:border-dark-700 bg-white/70 dark:bg-dark-800/40 hover:bg-white dark:hover:bg-dark-800 transition-colors ${uploading ? 'opacity-70 pointer-events-none' : ''}`}>
              <Upload className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              <span className="text-sm font-medium">Choose file</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleBrowse} disabled={uploading} />
            </label>

            {preview && (
              <button
                type="button"
                onClick={() => {
                  onRemove?.()
                  setLocalPreview('')
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-dark-700 bg-white/60 dark:bg-dark-800/30 hover:bg-white dark:hover:bg-dark-800 transition-colors"
              >
                <RotateCcw className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                <span className="text-sm font-medium">Remove</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {error && <div className="text-sm text-red-500">{error}</div>}

      {uploading && (
        <div className="text-xs text-gray-500 dark:text-gray-400">Uploading…</div>
      )}
    </div>
  )
}

export default ThumbnailUploader

