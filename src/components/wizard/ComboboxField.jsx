import React, { useEffect, useMemo, useRef, useState } from 'react'
import * as Popover from '@radix-ui/react-popover'
import { Check, ChevronDown, Search, Plus, Loader2 } from 'lucide-react'

// Generic searchable combobox.
// - search happens inside popover
// - last option (create) can be rendered inside list
// - supports keyboard navigation
//
// props:
//  label, required
//  placeholder
//  items: array of { id?, value?, label }
//  value: selected item value (string)
//  onChange(nextValue)
//  onCreateClick()
//  createLabel = "+ Create New ..."
//  loading, emptyText
//  getItemLabel?: (item) => string
//  maxHeight = 250
//
const ComboboxField = ({
  label,
  required = false,
  placeholder,
  items = [],
  value,
  onChange,
  onCreateClick,
  createLabel = '+ Create New',
  loading = false,
  emptyText = 'No results',
  getItemLabel = (it) => it.label,
  getItemValue = (it) => it.value,
  maxHeight = 250,
}) => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const searchRef = useRef(null)
  const triggerRef = useRef(null)

  const selectedItem = useMemo(() => {
    return items.find((it) => String(getItemValue(it)) === String(value)) || null
  }, [items, value, getItemValue])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((it) => (getItemLabel(it) || '').toLowerCase().includes(q))
  }, [items, query, getItemLabel])

  const list = filtered

  const listLength = list.length + 1 // + create option

  useEffect(() => {
    if (!open) return
    setActiveIndex(0)
    // focus search
    requestAnimationFrame(() => {
      searchRef.current?.focus?.()
    })
  }, [open])

  const setValueAndClose = (next) => {
    onChange?.(next)
    setOpen(false)
    setQuery('')
  }

  const handleKeyDown = (e) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        setOpen(true)
      }
      return
    }

    if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      setQuery('')
      triggerRef.current?.focus?.()
      return
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, listLength - 1))
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
      return
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      // create option is last
      if (activeIndex === list.length) {
        onCreateClick?.()
        setOpen(false)
        setQuery('')
        return
      }
      const item = list[activeIndex]
      if (item) {
        setValueAndClose(String(getItemValue(item)))
      }
      return
    }
  }

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            onKeyDown={handleKeyDown}
            className={`w-full px-4 py-2.5 rounded-lg border transition-all text-left flex items-center justify-between gap-3
              ${
                open
                  ? 'border-primary-500 ring-2 ring-primary-500/20'
                  : 'border-gray-300 dark:border-dark-600 hover:border-primary-400 dark:hover:border-primary-500'
              }
              bg-white/60 dark:bg-dark-900/20 backdrop-blur-xl`}
          >
            <span className={`truncate ${selectedItem ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500 dark:text-gray-400'}`}>
              {selectedItem ? getItemLabel(selectedItem) : placeholder}
            </span>
            <span className="flex items-center gap-2">
              {selectedItem && <Check className="w-4 h-4 text-primary-600" />}
              <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            </span>
          </button>
        </Popover.Trigger>

        <Popover.Content
          sideOffset={8}
          align="start"
          className="z-50 w-full"
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <div
            tabIndex={0}
            role="listbox"
            aria-label={label}
            className="rounded-xl border border-gray-200 dark:border-dark-700 bg-white/95 dark:bg-dark-900/95 backdrop-blur-xl shadow-lg overflow-hidden"
            onKeyDown={handleKeyDown}
          >
            <div className="p-3 border-b border-gray-100 dark:border-dark-700/50">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  ref={searchRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setActiveIndex(0)
                  }}
                  placeholder="Search..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-600 text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div style={{ maxHeight }} className="overflow-auto">
              {loading ? (
                <div className="py-6 px-4 text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 justify-center">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Loading...
                </div>
              ) : list.length === 0 ? (
                <div className="py-7 px-4 text-sm text-gray-500 dark:text-gray-400">{emptyText}</div>
              ) : (
                <div className="py-1">
                  {list.map((it, idx) => {
                    const isSelected = String(getItemValue(it)) === String(value)
                    const isActive = idx === activeIndex
                    return (
                      <button
                        key={String(getItemValue(it))}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => setValueAndClose(String(getItemValue(it)))}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between gap-3
                          ${isActive ? 'bg-primary-50 dark:bg-primary-900/30' : 'hover:bg-gray-50 dark:hover:bg-dark-800/60'}
                          ${isSelected ? 'text-primary-700 dark:text-primary-300' : 'text-gray-900 dark:text-gray-100'}`}
                      >
                        <span className="truncate">{getItemLabel(it)}</span>
                        {isSelected ? <Check className="w-4 h-4 text-primary-600" /> : <span />}
                      </button>
                    )
                  })}
                </div>
              )}

              {/* create option */}
              <button
                type="button"
                onMouseEnter={() => setActiveIndex(list.length)}
                onClick={() => {
                  onCreateClick?.()
                  setOpen(false)
                  setQuery('')
                }}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center gap-2
                  ${activeIndex === list.length ? 'bg-primary-50 dark:bg-primary-900/30' : 'hover:bg-gray-50 dark:hover:bg-dark-800/60'}
                  text-primary-700 dark:text-primary-300`}
              >
                <Plus className="w-4 h-4" />
                <span className="font-medium">{createLabel}</span>
              </button>
            </div>
          </div>
        </Popover.Content>
      </Popover.Root>
    </div>
  )
}

export default ComboboxField

