'use client'

import { useState } from 'react'
import { DropZone } from '@/components/DropZone'
import { imagesToPDF } from '@/lib/tools/jpg-to-pdf'

type Status = 'idle' | 'processing' | 'done' | 'error'

export function JpgToPdfTool() {
  const [files, setFiles] = useState<File[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const handleConvert = async () => {
    if (files.length === 0) return
    setStatus('processing')
    setErrorMsg('')
    try {
      const blob = await imagesToPDF(files)
      setDownloadUrl(URL.createObjectURL(blob))
      setStatus('done')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Conversion failed. Make sure all files are valid JPG or PNG images.')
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

  if (status === 'done') {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center gap-5">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl">✅</div>
        <div className="text-center">
          <p className="font-bold text-slate-900 text-lg">PDF created!</p>
          <p className="text-sm text-slate-500 mt-1">{files.length} image{files.length !== 1 ? 's' : ''} combined into one PDF</p>
        </div>
        <a href={downloadUrl!} download="images-combined.pdf"
          className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-center">
          ⬇ Download PDF
        </a>
        <button onClick={handleReset} className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
          Convert more images
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <DropZone accept=".jpg,.jpeg,.png" multiple files={files} onFilesChange={setFiles}
        label="Drop JPG or PNG images here or click to browse" />
      {files.length > 0 && (
        <p className="mt-2 text-xs text-slate-500 text-center">
          {files.length} image{files.length !== 1 ? 's' : ''} selected — each image becomes one PDF page, in order
        </p>
      )}
      {status === 'error' && <p className="mt-3 text-sm text-red-600 text-center">{errorMsg}</p>}
      <button onClick={handleConvert} disabled={files.length === 0 || status === 'processing'}
        className="mt-5 w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
        {status === 'processing' ? (
          <><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Creating PDF...</>
        ) : `Convert ${files.length > 0 ? files.length + ' Image' + (files.length !== 1 ? 's' : '') : 'Images'} to PDF`}
      </button>
    </div>
  )
}
