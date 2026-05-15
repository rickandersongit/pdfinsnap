'use client'

import { useState } from 'react'
import JSZip from 'jszip'
import { DropZone } from '@/components/DropZone'
import { splitPDFAllPages, splitPDFByRange, type SplitResult } from '@/lib/tools/split'

type Mode = 'all' | 'range'
type Status = 'idle' | 'processing' | 'done' | 'error'

interface ResultWithUrl extends SplitResult {
  url: string
}

export function SplitTool() {
  const [files, setFiles] = useState<File[]>([])
  const [mode, setMode] = useState<Mode>('range')
  const [from, setFrom] = useState('1')
  const [to, setTo] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [results, setResults] = useState<ResultWithUrl[]>([])
  const [singleUrl, setSingleUrl] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const file = files[0]

  const handleSplit = async () => {
    if (!file) return
    setStatus('processing')
    setErrorMsg('')

    try {
      if (mode === 'all') {
        const pages = await splitPDFAllPages(file)
        setResults(pages.map(r => ({ ...r, url: URL.createObjectURL(r.blob) })))
        setStatus('done')
      } else {
        const blob = await splitPDFByRange(file, parseInt(from) || 1, parseInt(to) || 1)
        setSingleUrl(URL.createObjectURL(blob))
        setStatus('done')
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Split failed. Please check your file and try again.')
      setStatus('error')
    }
  }

  const handleReset = () => {
    results.forEach(r => URL.revokeObjectURL(r.url))
    if (singleUrl) URL.revokeObjectURL(singleUrl)
    setFiles([])
    setStatus('idle')
    setResults([])
    setSingleUrl(null)
    setErrorMsg('')
  }

  const downloadAll = async () => {
    const zip = new JSZip()
    results.forEach(r => zip.file(r.name, r.blob))
    const zipBlob = await zip.generateAsync({ type: 'blob' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(zipBlob)
    a.download = file.name.replace(/\.pdf$/i, '-pages.zip')
    a.click()
  }

  if (status === 'done') {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center gap-5">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl">✅</div>
        <div className="text-center">
          <p className="font-bold text-slate-900 text-lg">Split complete!</p>
          {mode === 'all'
            ? <p className="text-sm text-slate-500 mt-1">{results.length} pages extracted as separate PDFs</p>
            : <p className="text-sm text-slate-500 mt-1">Pages {from}–{to} extracted</p>}
        </div>

        {mode === 'all' ? (
          <>
            <button
              onClick={downloadAll}
              className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              ⬇ Download All as ZIP ({results.length} files)
            </button>
            <ul className="w-full space-y-2 max-h-52 overflow-y-auto">
              {results.map((r, i) => (
                <li key={i} className="flex items-center justify-between text-sm px-3 py-2 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-slate-700 truncate">{r.name}</span>
                  <a
                    href={r.url}
                    download={r.name}
                    className="ml-2 text-blue-600 hover:text-blue-800 shrink-0 font-medium"
                  >
                    ⬇
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <a
            href={singleUrl!}
            download={file.name.replace(/\.pdf$/i, `-pages-${from}-${to}.pdf`)}
            className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-center"
          >
            ⬇ Download PDF
          </a>
        )}

        <button onClick={handleReset} className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
          Split another file
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <DropZone accept=".pdf" files={files} onFilesChange={setFiles} label="Drop a PDF here or click to browse" />

      <div className="mt-5">
        <p className="text-sm font-medium text-slate-700 mb-3">Split mode</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'range' as Mode, label: 'Extract page range', desc: 'Save specific pages as one PDF' },
            { id: 'all' as Mode, label: 'Split all pages', desc: 'Each page becomes a separate PDF' },
          ].map(m => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`p-3 rounded-xl border text-left transition-all ${
                mode === m.id ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <p className={`text-sm font-semibold ${mode === m.id ? 'text-blue-700' : 'text-slate-700'}`}>{m.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{m.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {mode === 'range' && (
        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1">
            <label className="text-xs text-slate-500 block mb-1">From page</label>
            <input
              type="number"
              min="1"
              value={from}
              onChange={e => setFrom(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs text-slate-500 block mb-1">To page</label>
            <input
              type="number"
              min="1"
              value={to}
              onChange={e => setTo(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
            />
          </div>
        </div>
      )}

      {status === 'error' && (
        <p className="mt-3 text-sm text-red-600 text-center">{errorMsg}</p>
      )}

      <button
        onClick={handleSplit}
        disabled={!file || status === 'processing' || (mode === 'range' && (!from || !to))}
        className="mt-5 w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
      >
        {status === 'processing' ? (
          <>
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Splitting...
          </>
        ) : 'Split PDF'}
      </button>
    </div>
  )
}
