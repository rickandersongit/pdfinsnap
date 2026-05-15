import { PDFDocument, degrees } from 'pdf-lib'

export type RotationAngle = 90 | 180 | 270

export async function rotatePDF(file: File, angle: RotationAngle): Promise<Blob> {
  const bytes = await file.arrayBuffer()
  const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true })

  pdfDoc.getPages().forEach(page => {
    const current = page.getRotation().angle
    page.setRotation(degrees((current + angle) % 360))
  })

  const result = await pdfDoc.save()
  return new Blob([result.buffer as ArrayBuffer], { type: 'application/pdf' })
}
