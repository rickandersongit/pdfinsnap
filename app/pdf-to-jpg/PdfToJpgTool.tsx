'use client'

import { useState } from 'react'
import JSZip from 'jszip'
import { DropZone } from '@/components/DropZone'
import { pdfToImages, type ImageFormat, type ImageQuality, type PageImage } from '@/lib/tools/pdf-to-jpg'

type Status = 'idle' | 'processing' | 'done' | 'error'

const qualityOptions: { id: ImageQuality; label: string; desc: string }[] = [
  { id: 'low', label: 'Low', desc: '72 DPI — web use' },
  { id: 'medium', label: 'Medium', desc: '108 DPI — balanced' },
  { id: 'high', label: 'High', desc: '144 DPI — print quality' },
]

export function PdfToJpgTool() {
  const [files, setFiles] = useState<File[]>([])
  const [format, setFormat] = useState<ImageFormat>('jpeg')
  const [quality, setQuality] = useState<ImageQuality>('medium')
  const [status, setStatus] = useState<Status>('idle')
  const [progress, setProgress] = useState({ page: 0, total: 0 })
  const [images, setImages] = useState<PageImage[]>([])
  const [errorMsg, setErrorMsg] = useState('')

  const file = files[0]

  const handleConvert = async () => {
    if (!file) return
    setStatus('processing')
    setErrorMsg('')
    try {
      const result = await pdfToImages(file, format, quality, (p, t) => setProgress({ page: p, total: t }))
      setImages(result)
      setStatus('done')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Conversion failed. Please try another file.')
      setStatus('error')
    }
  }

  const downloadAll = async () => {
    if (images.length === 1) {
      const a = document.createElement('a')
      a.href = images[0].dataUrl
      a.download = images[0].name
      a.click()
      return
    }
    const zip = new JSZip()
    for (const img of images) {
      const res = await fetch(img.dataUrl)
      const blob = await res.blob()
      zip.file(img.name, blob)
    }
    const zipBlob = await zip.generateAsync({ type: 'blob' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(zipBlob)
    a.download = file.name.replace(/\.pdf$/i, `-images.zip`)
    a.click()
  }

  const handleReset = () => {
    setFiles([])
    setStatus('idle')
    setImages([])
    setErrorMsg('')
    setProgress({ page: 0, total: 0 })
  }

  if (status === 'done') {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <p className="font-semibold text-slate-900">✅ {images.length} page{images.length !== 1 ? 's' : ''} converted</p>
          <button onClick={downloadAll} className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors">
            ⬇ {images.length > 1 ? 'Download ZIP' : 'Download'}
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
          {images.map((img, i) => (
            <a key={i} href={img.dataUrl} download={img.name} className="group relative block rounded-lg overflow-hidden border border-slate-200 hover:border-blue-400 transition-colors">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.dataUrl} alt={`Page ${i + 1}`} className="w-full h-32 object-cover" />
              <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-colors flex items-end justify-center pb-2 opacity-0 group-hover:opacity-100">
                <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-md">⬇ Download</span>
              </div>
              <p className="text-xs text-center text-slate-500 py-1">Page {i + 1}</p>
            </a>
          ))}
        </div>
        <button onClick={handleReset} className="mt-4 w-full text-sm text-slate-500 hover:text-slate-700 transition-colors">
          Convert another PDF
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <DropZone accept=".pdf" files={files} onFilesChange={setFiles} label="Drop a PDF here or click to browse" />

      <div className="mt-5 flex gap-3">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-700 mb-2">Format</p>
          <div className="flex gap-2">
            {(['jpeg', 'png'] as ImageFormat[]).map(f => (
              <button key={f} onClick={() => setFormat(f)}
                className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-all ${format === f ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-sm font-medium text-slate-700 mb-2">Quality</p>
        <div className="grid grid-cols-3 gap-2">
          {qualityOptions.map(q => (
            <button key={q.id} onClick={() => setQuality(q.id)}
              className={`p-3 rounded-xl border text-left transition-all ${quality === q.id ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
              <p className={`text-sm font-semibold ${quality === q.id ? 'text-blue-700' : 'text-slate-700'}`}>{q.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{q.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {status === 'processing' && progress.total > 0 && (
        <div className="mt-4">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Converting page {progress.page} of {progress.total}</span>
            <span>{Math.round((progress.page / progress.total) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${(progress.page / progress.total) * 100}%` }} />
          </div>
        </div>
      )}

      {status === 'error' && <p className="mt-3 text-sm text-red-600 text-center">{errorMsg}</p>}

      <button onClick={handleConvert} disabled={!file || status === 'processing'}
        className="mt-5 w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
        {status === 'processing' ? (
          <><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Converting...</>
        ) : 'Convert to Images'}
      </button>
    </div>
  )
}
