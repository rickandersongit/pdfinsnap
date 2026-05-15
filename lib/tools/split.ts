import { PDFDocument } from 'pdf-lib'

export interface SplitResult {
  name: string
  blob: Blob
}

export async function splitPDFAllPages(file: File): Promise<SplitResult[]> {
  const bytes = await file.arrayBuffer()
  const srcDoc = await PDFDocument.load(bytes, { ignoreEncryption: true })
  const total = srcDoc.getPageCount()
  const results: SplitResult[] = []
  const baseName = file.name.replace(/\.pdf$/i, '')

  for (let i = 0; i < total; i++) {
    const newDoc = await PDFDocument.create()
    const [page] = await newDoc.copyPages(srcDoc, [i])
    newDoc.addPage(page)
    const result = await newDoc.save()
    results.push({
      name: `${baseName}-page-${i + 1}.pdf`,
      blob: new Blob([result.buffer as ArrayBuffer], { type: 'application/pdf' }),
    })
  }

  return results
}

export async function splitPDFByRange(
  file: File,
  from: number,
  to: number
): Promise<Blob> {
  const bytes = await file.arrayBuffer()
  const srcDoc = await PDFDocument.load(bytes, { ignoreEncryption: true })
  const total = srcDoc.getPageCount()

  const start = Math.max(1, from) - 1
  const end = Math.min(total, to) - 1
  const indices = Array.from({ length: end - start + 1 }, (_, i) => start + i)

  const newDoc = await PDFDocument.create()
  const pages = await newDoc.copyPages(srcDoc, indices)
  pages.forEach(p => newDoc.addPage(p))

  const result = await newDoc.save()
  return new Blob([result.buffer as ArrayBuffer], { type: 'application/pdf' })
}
