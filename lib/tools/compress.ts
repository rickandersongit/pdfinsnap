export type CompressLevel = 'low' | 'medium' | 'high'

const scaleMap: Record<CompressLevel, number> = {
  low: 1.2,
  medium: 1.0,
  high: 0.75,
}

const qualityMap: Record<CompressLevel, number> = {
  low: 0.85,
  medium: 0.65,
  high: 0.4,
}

export async function compressPDF(
  file: File,
  level: CompressLevel,
  onProgress?: (page: number, total: number) => void
): Promise<Blob> {
  const [pdfjsLib, { PDFDocument }] = await Promise.all([
    import('pdfjs-dist'),
    import('pdf-lib'),
  ])

  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

  const scale = scaleMap[level]
  const quality = qualityMap[level]
  const bytes = await file.arrayBuffer()

  const srcDoc = await pdfjsLib.getDocument({ data: new Uint8Array(bytes) }).promise
  const newPdf = await PDFDocument.create()
  const total = srcDoc.numPages

  for (let i = 1; i <= total; i++) {
    onProgress?.(i, total)
    const page = await srcDoc.getPage(i)
    const viewport = page.getViewport({ scale })

    const canvas = document.createElement('canvas')
    canvas.width = Math.floor(viewport.width)
    canvas.height = Math.floor(viewport.height)

    await page.render({ canvas, viewport }).promise

    const dataUrl = canvas.toDataURL('image/jpeg', quality)
    const b64 = dataUrl.split(',')[1]
    const imgBytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0))

    const jpeg = await newPdf.embedJpg(imgBytes)
    const newPage = newPdf.addPage([canvas.width, canvas.height])
    newPage.drawImage(jpeg, { x: 0, y: 0, width: canvas.width, height: canvas.height })
  }

  const result = await newPdf.save()
  return new Blob([result.buffer as ArrayBuffer], { type: 'application/pdf' })
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
