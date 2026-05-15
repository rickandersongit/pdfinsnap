import { PDFDocument } from 'pdf-lib'

export async function mergePDFs(files: File[]): Promise<Blob> {
  const merged = await PDFDocument.create()

  for (const file of files) {
    const bytes = await file.arrayBuffer()
    const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true })
    const pages = await merged.copyPages(pdf, pdf.getPageIndices())
    pages.forEach(p => merged.addPage(p))
  }

  const result = await merged.save()
  return new Blob([result.buffer as ArrayBuffer], { type: 'application/pdf' })
}
