export type ImageFormat = 'jpeg' | 'png'
export type ImageQuality = 'low' | 'medium' | 'high'

const scaleMap: Record<ImageQuality, number> = {
  low: 1.0,
  medium: 1.5,
  high: 2.0,
}

const qualityMap: Record<ImageQuality, number> = {
  low: 0.7,
  medium: 0.85,
  high: 0.95,
}

export interface PageImage {
  name: string
  dataUrl: string
}

export async function pdfToImages(
  file: File,
  format: ImageFormat,
  quality: ImageQuality,
  onProgress?: (page: number, total: number) => void
): Promise<PageImage[]> {
  const pdfjsLib = await import('pdfjs-dist')
  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

  const scale = scaleMap[quality]
  const q = qualityMap[quality]
  const bytes = await file.arrayBuffer()
  const srcDoc = await pdfjsLib.getDocument({ data: new Uint8Array(bytes) }).promise
  const total = srcDoc.numPages
  const results: PageImage[] = []
  const baseName = file.name.replace(/\.pdf$/i, '')
  const ext = format === 'jpeg' ? 'jpg' : 'png'
  const mime = format === 'jpeg' ? 'image/jpeg' : 'image/png'

  for (let i = 1; i <= total; i++) {
    onProgress?.(i, total)
    const page = await srcDoc.getPage(i)
    const viewport = page.getViewport({ scale })

    const canvas = document.createElement('canvas')
    canvas.width = Math.floor(viewport.width)
    canvas.height = Math.floor(viewport.height)

    await page.render({ canvas, viewport }).promise

    results.push({
      name: `${baseName}-page-${i}.${ext}`,
      dataUrl: canvas.toDataURL(mime, format === 'jpeg' ? q : undefined),
    })
  }

  return results
}
