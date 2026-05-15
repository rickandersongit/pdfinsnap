export async function pdfToText(
  file: File,
  onProgress?: (page: number, total: number) => void
): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist')
  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

  const bytes = await file.arrayBuffer()
  const srcDoc = await pdfjsLib.getDocument({ data: new Uint8Array(bytes) }).promise
  const total = srcDoc.numPages
  const pages: string[] = []

  for (let i = 1; i <= total; i++) {
    onProgress?.(i, total)
    const page = await srcDoc.getPage(i)
    const content = await page.getTextContent()
    const text = content.items
      .filter(item => 'str' in item)
      .map(item => (item as { str: string }).str)
      .join(' ')
      .trim()
    pages.push(`--- Page ${i} ---\n${text}`)
  }

  return pages.join('\n\n')
}
