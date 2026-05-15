import { PDFDocument, rgb, degrees, StandardFonts } from 'pdf-lib'

export interface WatermarkOptions {
  text: string
  opacity: number
  fontSize: number
  diagonal: boolean
}

export async function watermarkPDF(file: File, opts: WatermarkOptions): Promise<Blob> {
  const bytes = await file.arrayBuffer()
  const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true })
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold)

  pdfDoc.getPages().forEach(page => {
    const { width, height } = page.getSize()
    const textWidth = font.widthOfTextAtSize(opts.text, opts.fontSize)
    const textHeight = font.heightAtSize(opts.fontSize)

    page.drawText(opts.text, {
      x: (width - textWidth) / 2,
      y: (height - textHeight) / 2,
      size: opts.fontSize,
      font,
      color: rgb(0.5, 0.5, 0.5),
      opacity: opts.opacity,
      rotate: opts.diagonal ? degrees(45) : degrees(0),
    })
  })

  const result = await pdfDoc.save()
  return new Blob([result.buffer as ArrayBuffer], { type: 'application/pdf' })
}
