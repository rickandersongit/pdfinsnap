'use client'

import { MergeTool }     from '@/app/merge-pdf/MergeTool'
import { CompressTool }  from '@/app/compress-pdf/CompressTool'
import { SplitTool }     from '@/app/split-pdf/SplitTool'
import { PdfToJpgTool }  from '@/app/pdf-to-jpg/PdfToJpgTool'
import { JpgToPdfTool }  from '@/app/jpg-to-pdf/JpgToPdfTool'
import { RotateTool }    from '@/app/rotate-pdf/RotateTool'
import { WatermarkTool } from '@/app/watermark-pdf/WatermarkTool'
import { PdfToTextTool } from '@/app/pdf-to-text/PdfToTextTool'
import type { ToolSlug } from '@/lib/seoRoutes'

const COMPONENTS: Record<ToolSlug, React.ComponentType> = {
  'merge-pdf':    MergeTool,
  'compress-pdf': CompressTool,
  'split-pdf':    SplitTool,
  'pdf-to-jpg':   PdfToJpgTool,
  'jpg-to-pdf':   JpgToPdfTool,
  'rotate-pdf':   RotateTool,
  'watermark-pdf':WatermarkTool,
  'pdf-to-text':  PdfToTextTool,
}

export function ToolRenderer({ toolSlug }: { toolSlug: ToolSlug }) {
  const Component = COMPONENTS[toolSlug]
  return <Component />
}
