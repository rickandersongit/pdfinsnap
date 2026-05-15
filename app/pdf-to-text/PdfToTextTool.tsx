'use client'

import { useState } from 'react'
import { DropZone } from '@/components/DropZone'
import { pdfToText } from '@/lib/tools/pdf-to-text'

type Status = 'idle' | 'processing' | 'done' | 'error'

export function PdfToTextTool() {
  const [files, setFiles] = useState<File[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [progress, setProgress] = useState({ page: 0, total: 0 })
  const [text, setText] = useState('')
  const [copied, setCopied] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const file = files[0]

  const handleExtract = async () => {
    if (!file) return
    setStatus('processing')
    setErrorMsg('')
    try {
      const result = await pdfToText(file, (p, t) => setProgress({ page: p, total: t }))
      setText(result)
      setStatus('done')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Text extraction failed. The PDF may not contain selectable text.')
      setStatus('error')
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([text], { type: 'text/plain' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = file.name.replace(/\.pdf$/i, '.txt')
    a.click()
  }

  const handleReset = () => {
    setFiles([])
    setStatus('idle')
    setText('')
    setErrorMsg('')
    setProgress({ page: 0, total: 0 })
  }

  if (status === 'done') {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <p className="font-semibold text-slate-900">✅ Text extracted</p>
          <div className="flex gap-2">
            <button onClick={handleCopy}
              className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-700">
              {copied ? '✓ Copied' : '📋 Copy'}
            </button>
            <button onClick={handleDownload}
              className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              ⬇ .txt
            </button>
          </div>
        </div>
        <textarea readOnly value={text}
          className="w-full h-64 border border-slate-200 rounded-xl p-3 text-sm text-slate-700 font-mono resize-none focus:outline-none bg-slate-50"
          placeholder="No text found. This PDF may be a scanned image — try the Image to Text (OCR) tool instead." />
        <button onClick={handleReset} className="mt-3 text-sm text-slate-500 hover:text-slate-700 transition-colors">
          Extract from another PDF
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <DropZone accept=".pdf" files={files} onFilesChange={setFiles} label="Drop a PDF here or click to browse" />

      {status === 'processing' && progress.total > 0 && (
        <div className="mt-4">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Reading page {progress.page} of {progress.total}</span>
            <span>{Math.round((progress.page / progress.total) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${(progress.page / progress.total) * 100}%` }} />
          </div>
        </div>
      )}

      {status === 'error' && <p className="mt-3 text-sm text-red-600 text-center">{errorMsg}</p>}

      <button onClick={handleExtract} disabled={!file || status === 'processing'}
        className="mt-5 w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
        {status === 'processing' ? (
          <><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Extracting text...</>
        ) : 'Extract Text'}
      </button>
    </div>
  )
}
