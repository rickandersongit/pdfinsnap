'use client'

import { useState, useRef } from 'react'
import { DropZone } from '@/components/DropZone'
import { mergePDFs } from '@/lib/tools/merge'

type Status = 'idle' | 'processing' | 'done' | 'error'

export function MergeTool() {
  const [files, setFiles] = useState<File[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState('')
  const dragIndex = useRef<number | null>(null)

  const handleMerge = async () => {
    if (files.length < 2) return
    setStatus('processing')
    setErrorMsg('')

    try {
      const blob = await mergePDFs(files)
      const url = URL.createObjectURL(blob)
      setDownloadUrl(url)
      setStatus('done')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to merge PDFs. Please check your files and try again.')
      setStatus('error')
    }
  }

  const handleReset = () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl)
    setFiles([])
    setStatus('idle')
    setDownloadUrl(null)
    setErrorMsg('')
  }

  const handleDragStart = (i: number) => { dragIndex.current = i }
  const handleDragOver = (e: React.DragEvent, i: number) => {
    e.preventDefault()
    if (dragIndex.current === null || dragIndex.current === i) return
    const reordered = [...files]
    const [moved] = reordered.splice(dragIndex.current, 1)
    reordered.splice(i, 0, moved)
    dragIndex.current = i
    setFiles(reordered)
  }
  const handleDragEnd = () => { dragIndex.current = null }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      {status !== 'done' ? (
        <>
          <DropZone
            accept=".pdf"
            multiple
            files={files}
            onFilesChange={setFiles}
            label="Drop PDF files here or click to browse"
            showList={files.length < 2}
          />

          {files.length >= 2 && (
            <div className="mt-3 space-y-1.5">
              <p className="text-xs text-slate-500 mb-2">Drag to reorder</p>
              {files.map((f, i) => (
                <div
                  key={i}
                  draggable
                  onDragStart={() => handleDragStart(i)}
                  onDragOver={e => handleDragOver(e, i)}
                  onDragEnd={handleDragEnd}
                  className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm cursor-grab active:cursor-grabbing select-none"
                >
                  <svg className="w-4 h-4 text-slate-300 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M7 2a1 1 0 000 2 1 1 0 010 2H7a1 1 0 000 2 1 1 0 010 2H7a1 1 0 000 2 1 1 0 000 2h6a1 1 0 000-2 1 1 0 010-2h-.01a1 1 0 000-2 1 1 0 010-2H13a1 1 0 000-2 1 1 0 010-2H7z" />
                  </svg>
                  <span className="text-xs text-slate-400 shrink-0 w-4 text-center">{i + 1}</span>
                  <svg className="w-4 h-4 text-red-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                  </svg>
                  <span className="truncate text-slate-700 flex-1">{f.name}</span>
                  <span className="text-slate-400 text-xs shrink-0">({(f.size / 1024).toFixed(0)} KB)</span>
                  <button
                    onClick={() => setFiles(files.filter((_, j) => j !== i))}
                    className="ml-1 text-slate-300 hover:text-red-500 transition-colors shrink-0"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          {files.length > 0 && files.length < 2 && (
            <p className="mt-3 text-sm text-amber-600 text-center">Add at least one more PDF to merge.</p>
          )}

          {status === 'error' && (
            <p className="mt-3 text-sm text-red-600 text-center">{errorMsg}</p>
          )}

          <button
            onClick={handleMerge}
            disabled={files.length < 2 || status === 'processing'}
            className="mt-5 w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {status === 'processing' ? (
              <>
                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Merging...
              </>
            ) : (
              `Merge ${files.length >= 2 ? files.length : ''} PDF${files.length !== 1 ? 's' : ''}`
            )}
          </button>
        </>
      ) : (
        <div className="flex flex-col items-center gap-5 py-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl">✅</div>
          <div className="text-center">
            <p className="font-semibold text-slate-900 text-lg">Merge complete!</p>
            <p className="text-sm text-slate-500 mt-1">{files.length} files merged into one PDF</p>
          </div>
          <a
            href={downloadUrl!}
            download="merged.pdf"
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            ⬇ Download Merged PDF
          </a>
          <button onClick={handleReset} className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
            Merge more files
          </button>
        </div>
      )}
    </div>
  )
}
