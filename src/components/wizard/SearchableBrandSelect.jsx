import React, { useEffect, useMemo, useState } from 'react'
import { Search, Plus } from 'lucide-react'

const SearchableBrandSelect = ({
  label,
  required = false,
  brands = [],
  value,
  onChange,
  onCreateClick,
  error,
  helperText,
  loading = false,
  emptyText = 'No brands found',
}) => {
  const [query, setQuery] = useState('')

  useEffect(() => {
    // keep query stable while typing
  }, [])

  const normalizedQuery = query.trim().toLowerCase()

  const filtered = useMemo(() => {
    if (!normalizedQuery) return brands
    return brands.filter((b) => (b.name || '').toLowerCase().includes(normalizedQuery))
  }, [brands, normalizedQuery])

  const selectedLabel = useMemo(() => {
    return brands.find((b) => b.name === value)?.name || ''
  }, [brands, value])

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="rounded-2xl border border-gray-200/70 dark:border-dark-700/60 bg-white/50 dark:bg-dark-900/20 backdrop-blur-xl p-3 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search or Select Brand"
              className={`w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-dark-800 border transition-colors outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100 ${
                error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-dark-600'
              }`}
            />
          </div>
        </div>

        <div className="mt-3">
          {loading ? (
            <div className="py-6 text-sm text-gray-500 dark:text-gray-400">Loading brands…</div>
          ) : filtered.length === 0 ? (
            <div className="py-6 text-sm text-gray-500 dark:text-gray-400">{emptyText}</div>
          ) : (
            <div className="max-h-52 overflow-auto pr-1">
              {filtered.map((b) => (
                <button
                  type="button"
                  key={b.id ?? b.name}
                  onClick={() => {
                    onChange(b.name)
                    setQuery('')
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl mb-2 transition-colors border ${
                    value === b.name
                      ? 'border-primary-200 dark:border-primary-900/60 bg-primary-50/70 dark:bg-primary-900/20'
                      : 'border-transparent hover:bg-gray-50 dark:hover:bg-dark-800/50'
                  }`}
                >
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{b.name}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {helperText}
            {value && selectedLabel ? (
              <span className="ml-2 font-medium text-gray-700 dark:text-gray-200">Selected: {selectedLabel}</span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onCreateClick}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200/70 dark:border-dark-700/60 bg-white/60 dark:bg-dark-800/40 hover:bg-white dark:hover:bg-dark-800 transition-colors"
          >
            <Plus className="w-4 h-4 text-gray-700 dark:text-gray-200" />
            <span className="text-xs font-semibold text-gray-800 dark:text-gray-100">+ New Brand</span>
          </button>
        </div>
      </div>

      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  )
}

export default SearchableBrandSelect

