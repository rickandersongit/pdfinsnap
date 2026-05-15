'use client'

import { useState } from 'react'
import { DropZone } from '@/components/DropZone'
import { compressPDF, formatBytes, type CompressLevel } from '@/lib/tools/compress'

const levels: { id: CompressLevel; label: string; desc: string }[] = [
  { id: 'low', label: 'Low', desc: 'Mild compression, best quality' },
  { id: 'medium', label: 'Medium', desc: 'Balanced — recommended' },
  { id: 'high', label: 'High', desc: 'Maximum compression, smaller file' },
]

type Status = 'idle' | 'processing' | 'done' | 'error'

export function CompressTool() {
  const [files, setFiles] = useState<File[]>([])
  const [level, setLevel] = useState<CompressLevel>('medium')
  const [status, setStatus] = useState<Status>('idle')
  const [progress, setProgress] = useState({ page: 0, total: 0 })
  const [result, setResult] = useState<{ url: string; original: number; compressed: number } | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const file = files[0]

  const handleCompress = async () => {
    if (!file) return
    setStatus('processing')
    setProgress({ page: 0, total: 0 })
    setErrorMsg('')

    try {
      const blob = await compressPDF(file, level, (page, total) => {
        setProgress({ page, total })
      })
      setResult({
        url: URL.createObjectURL(blob),
        original: file.size,
        compressed: blob.size,
      })
      setStatus('done')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Compression failed. Please try another file.')
      setStatus('error')
    }
  }

  const handleReset = () => {
    if (result?.url) URL.revokeObjectURL(result.url)
    setFiles([])
    setStatus('idle')
    setResult(null)
    setErrorMsg('')
    setProgress({ page: 0, total: 0 })
  }

  const savings = result
    ? Math.round(((result.original - result.compressed) / result.original) * 100)
    : 0

  if (status === 'done' && result) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center gap-5">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl">✅</div>
        <div className="text-center">
          <p className="font-bold text-slate-900 text-lg">Compression complete!</p>
          <p className="text-sm text-slate-500 mt-1">Your PDF has been compressed successfully.</p>
        </div>

        {/* Size comparison */}
        <div className="w-full bg-slate-50 rounded-xl p-4 flex items-center justify-between text-sm">
          <div className="text-center">
            <p className="text-xs text-slate-500 mb-1">Original</p>
            <p className="font-semibold text-slate-700">{formatBytes(result.original)}</p>
          </div>
          <div className="text-center">
            <svg className="w-5 h-5 text-blue-500 mx-auto mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-xs text-slate-500 mb-1">Compressed</p>
            <p className="font-semibold text-slate-700">{formatBytes(result.compressed)}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-slate-500 mb-1">Saved</p>
            <p className={`font-bold text-lg ${savings > 0 ? 'text-green-600' : 'text-slate-500'}`}>
              {savings > 0 ? `${savings}%` : '~0%'}
            </p>
          </div>
        </div>

        <a
          href={result.url}
          download={file.name.replace(/\.pdf$/i, '-compressed.pdf')}
          className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-center"
        >
          ⬇ Download Compressed PDF
        </a>
        <button onClick={handleReset} className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
          Compress another file
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <DropZone
        accept=".pdf"
        files={files}
        onFilesChange={setFiles}
        label="Drop a PDF here or click to browse"
      />

      {/* Compression level */}
      <div className="mt-5">
        <p className="text-sm font-medium text-slate-700 mb-3">Compression level</p>
        <div className="grid grid-cols-3 gap-2">
          {levels.map(l => (
            <button
              key={l.id}
              onClick={() => setLevel(l.id)}
              className={`p-3 rounded-xl border text-left transition-all ${
                level === l.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <p className={`text-sm font-semibold ${level === l.id ? 'text-blue-700' : 'text-slate-700'}`}>{l.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{l.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {status === 'processing' && progress.total > 0 && (
        <div className="mt-4">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Processing page {progress.page} of {progress.total}</span>
            <span>{Math.round((progress.page / progress.total) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${(progress.page / progress.total) * 100}%` }}
            />
          </div>
        </div>
      )}

      {status === 'error' && (
        <p className="mt-3 text-sm text-red-600 text-center">{errorMsg}</p>
      )}

      <button
        onClick={handleCompress}
        disabled={!file || status === 'processing'}
        className="mt-5 w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
      >
        {status === 'processing' ? (
          <>
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Compressing...
          </>
        ) : (
          'Compress PDF'
        )}
      </button>
    </div>
  )
}
