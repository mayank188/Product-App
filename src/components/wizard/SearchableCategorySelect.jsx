import React, { useMemo, useState } from 'react'
import { Search } from 'lucide-react'

// categories: [{ id, name, parentId?, pathLabel }] where pathLabel is e.g. "Electronics > Smart Watches"
const SearchableCategorySelect = ({
  label,
  required = false,
  categories = [],
  value,
  onChange,
  onCreateClick,
  error,
  helperText,
  loading = false,
  emptyText = 'No categories found',
}) => {
  const [query, setQuery] = useState('')

  const normalizedQuery = query.trim().toLowerCase()

  const filtered = useMemo(() => {
    if (!normalizedQuery) return categories
    return categories.filter((c) => {
      const name = (c.name || '').toLowerCase()
      const path = (c.pathLabel || '').toLowerCase()
      return name.includes(normalizedQuery) || path.includes(normalizedQuery)
    })
  }, [categories, normalizedQuery])

  const current = useMemo(() => {
    return categories.find((c) => c.id === value) || null
  }, [categories, value])

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="rounded-2xl border border-gray-200/70 dark:border-dark-700/60 bg-white/50 dark:bg-dark-900/20 backdrop-blur-xl p-3 shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search or Select Category"
            className={`w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-dark-800 border transition-colors outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100 ${
              error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-dark-600'
            }`}
          />
        </div>

        <div className="mt-3">
          {loading ? (
            <div className="py-6 text-sm text-gray-500 dark:text-gray-400">Loading categories…</div>
          ) : filtered.length === 0 ? (
            <div className="py-6 text-sm text-gray-500 dark:text-gray-400">{emptyText}</div>
          ) : (
            <div className="max-h-52 overflow-auto pr-1">
              {filtered.map((c) => {
                const selected = value === c.id
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => {
                      onChange(c.id)
                      setQuery('')
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl mb-2 transition-colors border ${
                      selected
                        ? 'border-primary-200 dark:border-primary-900/60 bg-primary-50/70 dark:bg-primary-900/20'
                        : 'border-transparent hover:bg-gray-50 dark:hover:bg-dark-800/50'
                    }`}
                  >
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{c.pathLabel || c.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{c.name}</div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {helperText}
            {current?.pathLabel ? (
              <span className="ml-2 font-medium text-gray-700 dark:text-gray-200">Selected: {current.pathLabel}</span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onCreateClick}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200/70 dark:border-dark-700/60 bg-white/60 dark:bg-dark-800/40 hover:bg-white dark:hover:bg-dark-800 transition-colors"
          >
            <span className="text-xs font-semibold text-gray-800 dark:text-gray-100">+ New Category</span>
          </button>
        </div>

        {value && current ? (
          <div className="mt-2 text-sm text-gray-700 dark:text-gray-200">
            Selected category: <span className="font-medium">{current.pathLabel || current.name}</span>
          </div>
        ) : null}
      </div>

      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  )
}

export default SearchableCategorySelect

