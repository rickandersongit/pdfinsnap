'use client'

import { useState } from 'react'
import { DropZone } from '@/components/DropZone'
import { rotatePDF, type RotationAngle } from '@/lib/tools/rotate'

type Status = 'idle' | 'processing' | 'done' | 'error'

const angles: { value: RotationAngle; label: string; icon: string }[] = [
  { value: 90, label: '90° Clockwise', icon: '↻' },
  { value: 180, label: '180° Flip', icon: '↕' },
  { value: 270, label: '90° Counter-clockwise', icon: '↺' },
]

export function RotateTool() {
  const [files, setFiles] = useState<File[]>([])
  const [angle, setAngle] = useState<RotationAngle>(90)
  const [status, setStatus] = useState<Status>('idle')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const file = files[0]

  const handleRotate = async () => {
    if (!file) return
    setStatus('processing')
    setErrorMsg('')
    try {
      const blob = await rotatePDF(file, angle)
      setDownloadUrl(URL.createObjectURL(blob))
      setStatus('done')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Rotation failed. Please try another file.')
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
          <p className="font-bold text-slate-900 text-lg">Rotation complete!</p>
          <p className="text-sm text-slate-500 mt-1">All pages rotated {angle}°</p>
        </div>
        <a href={downloadUrl!} download={file.name.replace(/\.pdf$/i, '-rotated.pdf')}
          className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-center">
          ⬇ Download Rotated PDF
        </a>
        <button onClick={handleReset} className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
          Rotate another file
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <DropZone accept=".pdf" files={files} onFilesChange={setFiles} label="Drop a PDF here or click to browse" />
      <div className="mt-5">
        <p className="text-sm font-medium text-slate-700 mb-3">Rotation</p>
        <div className="grid grid-cols-3 gap-2">
          {angles.map(a => (
            <button key={a.value} onClick={() => setAngle(a.value)}
              className={`p-3 rounded-xl border text-center transition-all ${angle === a.value ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
              <p className={`text-2xl mb-1 ${angle === a.value ? 'text-blue-600' : 'text-slate-500'}`}>{a.icon}</p>
              <p className={`text-xs font-medium ${angle === a.value ? 'text-blue-700' : 'text-slate-600'}`}>{a.label}</p>
            </button>
          ))}
        </div>
      </div>
      {status === 'error' && <p className="mt-3 text-sm text-red-600 text-center">{errorMsg}</p>}
      <button onClick={handleRotate} disabled={!file || status === 'processing'}
        className="mt-5 w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
        {status === 'processing' ? (
          <><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Rotating...</>
        ) : 'Rotate PDF'}
      </button>
    </div>
  )
}
