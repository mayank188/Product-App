import React, { useMemo, useState } from 'react'
import { X, Plus } from 'lucide-react'
import { motion } from 'framer-motion'

const defaultSuggestions = ['watch', 'smartwatch', 'fitness', 'premium', 'wireless', 'waterproof']

const EditableTextChipInput = ({
  label,
  value = [],
  onChange,
  placeholder = 'Add a tag and press Enter',
  suggestions = defaultSuggestions,
}) => {
  const [text, setText] = useState('')

  const normalizedValue = useMemo(() => new Set(value.map((v) => v.toLowerCase())), [value])

  const add = (raw) => {
    const t = raw.trim()
    if (!t) return
    if (normalizedValue.has(t.toLowerCase())) return
    onChange([...value, t])
    setText('')
  }

  const remove = (t) => {
    onChange(value.filter((x) => x !== t))
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      add(text)
    }
    if (e.key === ',' && text.trim()) {
      e.preventDefault()
      add(text)
    }
  }

  const filteredSuggestions = useMemo(() => {
    const q = text.trim().toLowerCase()
    if (!q) return suggestions.slice(0, 6)
    return suggestions.filter((s) => s.toLowerCase().includes(q) && !normalizedValue.has(s.toLowerCase())).slice(0, 6)
  }, [suggestions, text, normalizedValue])

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
        </label>
      )}

      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            className="flex-1 px-4 py-2.5 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100"
          />
          <button
            type="button"
            onClick={() => add(text)}
            className="px-4 py-2.5 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {filteredSuggestions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {filteredSuggestions.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => add(s)}
                className="text-xs px-3 py-1 rounded-full border border-gray-200 dark:border-dark-700 bg-white/60 dark:bg-dark-800/40 hover:bg-white dark:hover:bg-dark-800 transition-colors text-gray-700 dark:text-gray-200"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {value.map((t, index) => (
            <motion.span
              key={`${t}-${index}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-full text-sm border border-primary-200/60 dark:border-primary-900/30"
            >
              {t}
              <button
                type="button"
                onClick={() => remove(t)}
                className="hover:text-primary-900 dark:hover:text-primary-200"
                aria-label={`Remove tag ${t}`}
              >
                <X className="w-3 h-3" />
              </button>
            </motion.span>
          ))}

          {value.length === 0 && (
            <div className="text-sm text-gray-500 dark:text-gray-400">No tags yet</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default EditableTextChipInput

