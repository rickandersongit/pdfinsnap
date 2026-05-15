'use client'

import { useCallback, useState } from 'react'

interface DropZoneProps {
  accept: string
  multiple?: boolean
  files: File[]
  onFilesChange: (files: File[]) => void
  label?: string
  showList?: boolean
}

export function DropZone({ accept, multiple = false, files, onFilesChange, label, showList = true }: DropZoneProps) {
  const [dragging, setDragging] = useState(false)

  const addFiles = useCallback((incoming: File[]) => {
    const filtered = incoming.filter(f =>
      accept === '.pdf' ? f.type === 'application/pdf' : true
    )
    onFilesChange(multiple ? [...files, ...filtered] : filtered.slice(0, 1))
  }, [files, multiple, accept, onFilesChange])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    addFiles(Array.from(e.dataTransfer.files))
  }, [addFiles])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(Array.from(e.target.files ?? []))
    e.target.value = ''
  }, [addFiles])

  const removeFile = (index: number) => {
    onFilesChange(files.filter((_, i) => i !== index))
  }

  return (
    <div className="w-full">
      <label
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center w-full h-44 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
          dragging
            ? 'border-blue-500 bg-blue-50'
            : 'border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50'
        }`}
      >
        <input type="file" accept={accept} multiple={multiple} onChange={handleChange} className="hidden" />
        <div className="flex flex-col items-center gap-2 text-center px-6 pointer-events-none">
          <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <p className="text-sm font-medium text-slate-600">
            {label ?? `Drop ${multiple ? 'files' : 'a file'} here or click to browse`}
          </p>
          <p className="text-xs text-slate-400">{accept.toUpperCase().replace('.', '')} files only</p>
        </div>
      </label>

      {showList && files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((file, i) => (
            <li key={i} className="flex items-center justify-between px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm">
              <span className="flex items-center gap-2 text-slate-700 truncate min-w-0">
                <svg className="w-4 h-4 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                </svg>
                <span className="truncate">{file.name}</span>
                <span className="text-slate-400 shrink-0 text-xs">({(file.size / 1024).toFixed(0)} KB)</span>
              </span>
              <button onClick={() => removeFile(i)} className="ml-3 text-slate-400 hover:text-red-500 transition-colors shrink-0 text-base leading-none">
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
