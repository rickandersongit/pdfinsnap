import { PDFDocument } from 'pdf-lib'

export async function imagesToPDF(files: File[]): Promise<Blob> {
  const pdfDoc = await PDFDocument.create()

  for (const file of files) {
    const bytes = new Uint8Array(await file.arrayBuffer())
    const isJpeg = file.type === 'image/jpeg' || file.type === 'image/jpg'
    const image = isJpeg
      ? await pdfDoc.embedJpg(bytes)
      : await pdfDoc.embedPng(bytes)

    const page = pdfDoc.addPage([image.width, image.height])
    page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height })
  }

  const result = await pdfDoc.save()
  return new Blob([result.buffer as ArrayBuffer], { type: 'application/pdf' })
}
