'use client'

import { useState } from 'react'
import { DropZone } from '@/components/DropZone'
import { watermarkPDF } from '@/lib/tools/watermark'

type Status = 'idle' | 'processing' | 'done' | 'error'

export function WatermarkTool() {
  const [files, setFiles] = useState<File[]>([])
  const [text, setText] = useState('CONFIDENTIAL')
  const [opacity, setOpacity] = useState(0.3)
  const [fontSize, setFontSize] = useState(48)
  const [diagonal, setDiagonal] = useState(true)
  const [status, setStatus] = useState<Status>('idle')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const file = files[0]

  const handleWatermark = async () => {
    if (!file || !text.trim()) return
    setStatus('processing')
    setErrorMsg('')
    try {
      const blob = await watermarkPDF(file, { text: text.trim(), opacity, fontSize, diagonal })
      setDownloadUrl(URL.createObjectURL(blob))
      setStatus('done')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to add watermark. Please try another file.')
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
          <p className="font-bold text-slate-900 text-lg">Watermark added!</p>
          <p className="text-sm text-slate-500 mt-1">&quot;{text}&quot; applied to all pages</p>
        </div>
        <a href={downloadUrl!} download={file.name.replace(/\.pdf$/i, '-watermarked.pdf')}
          className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-center">
          ⬇ Download Watermarked PDF
        </a>
        <button onClick={handleReset} className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
          Watermark another file
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <DropZone accept=".pdf" files={files} onFilesChange={setFiles} label="Drop a PDF here or click to browse" />

      <div className="mt-5 space-y-4">
        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">Watermark text</label>
          <input type="text" value={text} onChange={e => setText(e.target.value)} maxLength={50} placeholder="e.g. CONFIDENTIAL, DRAFT"
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400" />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">
            Opacity: <span className="text-blue-600">{Math.round(opacity * 100)}%</span>
          </label>
          <input type="range" min="0.05" max="0.8" step="0.05" value={opacity} onChange={e => setOpacity(parseFloat(e.target.value))}
            className="w-full accent-blue-600" />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">
            Font size: <span className="text-blue-600">{fontSize}pt</span>
          </label>
          <input type="range" min="20" max="120" step="4" value={fontSize} onChange={e => setFontSize(parseInt(e.target.value))}
            className="w-full accent-blue-600" />
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => setDiagonal(!diagonal)}
            className={`relative w-11 h-6 rounded-full transition-colors ${diagonal ? 'bg-blue-600' : 'bg-slate-200'}`}>
            <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${diagonal ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </button>
          <span className="text-sm text-slate-700">Diagonal (45°)</span>
        </div>
      </div>

      {status === 'error' && <p className="mt-3 text-sm text-red-600 text-center">{errorMsg}</p>}

      <button onClick={handleWatermark} disabled={!file || !text.trim() || status === 'processing'}
        className="mt-5 w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
        {status === 'processing' ? (
          <><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Adding watermark...</>
        ) : 'Add Watermark'}
      </button>
    </div>
  )
}
