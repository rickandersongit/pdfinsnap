// server-only — do not import from client components

export type VariantContent = {
  h1: string
  metaTitle: string
  metaDescription: string
  intro: string
  useCaseTip?: string
  faqs: Array<{ q: string; a: string }>
}

export const VARIANT_CONTENT: Record<string, VariantContent> = {

  // ── TIER 2: compress-pdf synonyms ──────────────────────────────────────────

  'reduce-pdf-size': {
    h1: 'Reduce PDF Size Free Online',
    metaTitle: 'Reduce PDF Size Free Online — No Upload | PDFInSnap',
    metaDescription: 'Reduce PDF file size instantly in your browser. No upload, no account, no watermarks. Free online PDF size reducer.',
    intro: 'Need to make your PDF smaller? PDFInSnap\'s PDF size reducer works entirely in your browser — your file never leaves your device. Simply drag in your PDF, choose a compression level, and download a smaller file in seconds. No signup, no limits, always free.',
    faqs: [
      { q: 'How do I reduce a PDF size?', a: 'Upload your PDF, select a compression level (Low, Medium, or High), click Reduce, and download your smaller file. The whole process happens in your browser.' },
      { q: 'Will reducing PDF size affect quality?', a: 'At Low and Medium compression, quality loss is barely noticeable. High compression produces the smallest file but may visibly reduce image sharpness.' },
      { q: 'Is there a limit to how much I can reduce?', a: 'Results depend on your PDF content. Image-heavy PDFs typically shrink 40–80%. Text-only PDFs have less room for reduction.' },
    ],
  },

  'shrink-pdf': {
    h1: 'Shrink PDF File Size Online',
    metaTitle: 'Shrink PDF File Online Free — Instant Compression | PDFInSnap',
    metaDescription: 'Shrink your PDF file in seconds. Browser-based, no upload required. Free PDF shrinker with no file size limits.',
    intro: 'PDFInSnap makes it easy to shrink PDF files without giving up quality. Your PDF is processed entirely in your browser using local compute power — nothing gets uploaded to a server. Choose your compression level and shrink any PDF instantly.',
    faqs: [
      { q: 'How much can I shrink a PDF?', a: 'Image-heavy PDFs can be shrunk by 40–80%. Text-only PDFs have less compression headroom.' },
      { q: 'Is it safe to shrink PDFs online?', a: 'With PDFInSnap, yes. Your file stays on your device and is never uploaded anywhere.' },
    ],
  },

  'pdf-compressor': {
    h1: 'Online PDF Compressor — Free, No Upload',
    metaTitle: 'PDF Compressor Online Free — Reduce File Size | PDFInSnap',
    metaDescription: 'Free online PDF compressor. Compress PDF files in your browser with no upload and no size limits. Choose compression quality.',
    intro: 'PDFInSnap is a free online PDF compressor that reduces file size without uploading your document to any server. All compression happens locally in your browser, keeping your PDFs private and secure. No account required.',
    faqs: [
      { q: 'What compression levels are available?', a: 'PDFInSnap offers Low (best quality), Medium (balanced), and High (smallest size) compression levels.' },
      { q: 'Can I compress multiple PDFs?', a: 'Currently each PDF is compressed one at a time. Upload, compress, download, then repeat for your next file.' },
    ],
  },

  // ── TIER 2: merge-pdf synonyms ─────────────────────────────────────────────

  'combine-pdf': {
    h1: 'Combine PDF Files Online Free',
    metaTitle: 'Combine PDF Files Free Online — No Upload | PDFInSnap',
    metaDescription: 'Combine multiple PDF files into one document for free. No upload, no account, no watermarks. Free online PDF combiner.',
    intro: 'Need to combine multiple PDFs? PDFInSnap\'s free PDF combiner lets you merge as many files as you need into a single document. Everything runs in your browser — your files are never sent to a server. Drag, drop, arrange, and combine in seconds.',
    faqs: [
      { q: 'How many PDFs can I combine at once?', a: 'There is no limit to how many PDFs you can combine. Add as many files as needed and arrange them in any order.' },
      { q: 'Can I rearrange PDFs before combining?', a: 'Yes. After uploading, drag and drop to reorder your files before combining.' },
    ],
  },

  'combine-pdf-files': {
    h1: 'Combine PDF Files Into One Document',
    metaTitle: 'Combine PDF Files Into One — Free Online Tool | PDFInSnap',
    metaDescription: 'Merge and combine PDF files into one document free online. Browser-based — files never leave your device. No watermarks.',
    intro: 'Combining PDF files has never been simpler. PDFInSnap lets you upload multiple PDFs and merge them into a single document in any order you choose. No watermarks, no account, no size limits. Just upload, arrange, and combine.',
    faqs: [
      { q: 'Does combining PDFs add a watermark?', a: 'No. PDFInSnap never adds watermarks to your documents.' },
      { q: 'Is there a size limit for combining PDFs?', a: 'No size limit. However, very large files may take longer to process depending on your device.' },
    ],
  },

  'join-pdf-files': {
    h1: 'Join PDF Files Into One Free',
    metaTitle: 'Join PDF Files Into One Free — No Signup | PDFInSnap',
    metaDescription: 'Join multiple PDF files into a single document for free. No upload to servers, no account needed. Instant PDF joiner.',
    intro: 'Join any number of PDF files into one seamless document with PDFInSnap. This free online PDF joiner processes everything locally in your browser. Drag your files in, arrange them, and click Join — done in seconds, no account required.',
    faqs: [
      { q: 'What order will the PDFs be joined in?', a: 'Files are joined in the order they appear in the list. You can drag to reorder before joining.' },
      { q: 'Will joined PDFs lose any content?', a: 'No content is lost. All pages, text, and images are preserved in the joined document.' },
    ],
  },

  // ── TIER 2: split-pdf synonyms ─────────────────────────────────────────────

  'extract-pages-from-pdf': {
    h1: 'Extract Pages from PDF Free Online',
    metaTitle: 'Extract Pages from PDF Free Online — No Upload | PDFInSnap',
    metaDescription: 'Extract specific pages from any PDF for free. Browser-based PDF page extractor — no upload, no account, no watermarks.',
    intro: 'Need to pull specific pages out of a PDF? PDFInSnap lets you extract individual pages or page ranges from any PDF document. The extraction runs entirely in your browser — nothing is uploaded to any server. Select your pages, extract, and download instantly.',
    faqs: [
      { q: 'Can I extract multiple pages at once?', a: 'Yes. Specify individual pages or a range (e.g., 1–5) to extract multiple pages into a new document.' },
      { q: 'Does extracting pages affect the original PDF?', a: 'No. PDFInSnap works on a copy of your file. Your original PDF is never modified.' },
    ],
  },

  'separate-pdf-pages': {
    h1: 'Separate PDF Pages Online Free',
    metaTitle: 'Separate PDF Pages Free Online — Split Into Parts | PDFInSnap',
    metaDescription: 'Separate PDF pages online for free. Split a PDF into individual pages or groups. Browser-based, no upload required.',
    intro: 'PDFInSnap lets you separate PDF pages into individual files or extract page ranges without uploading anything to a server. Perfect for splitting a scanned contract, separating chapters, or pulling out exactly the pages you need.',
    faqs: [
      { q: 'Will separated pages keep their formatting?', a: 'Yes. All page content, fonts, and images are preserved when pages are separated.' },
      { q: 'How do I separate a PDF into individual pages?', a: 'Upload your PDF and choose the "Split into individual pages" option. Each page becomes its own PDF file.' },
    ],
  },

  'split-pdf-pages': {
    h1: 'Split PDF by Page Number — Free Online',
    metaTitle: 'Split PDF by Page Number Free — No Upload | PDFInSnap',
    metaDescription: 'Split a PDF by page number for free. Enter page ranges and split instantly in your browser. No upload, no limits.',
    intro: 'Split any PDF into parts by specifying exact page numbers or ranges. PDFInSnap handles PDFs of any size, right in your browser. No files leave your device, no account is needed, and there are no limits on how many pages you can split.',
    faqs: [
      { q: 'How do I split by page number?', a: 'Upload your PDF, then enter the page number or range where you want to split. Download each part as a separate PDF.' },
      { q: 'Can I split a PDF into more than two parts?', a: 'Yes. Specify multiple split points or extract multiple page ranges from a single PDF.' },
    ],
  },

  // ── TIER 2: pdf-to-jpg synonyms ────────────────────────────────────────────

  'convert-pdf-to-jpg': {
    h1: 'Convert PDF to JPG Free Online',
    metaTitle: 'Convert PDF to JPG Free Online — No Upload | PDFInSnap',
    metaDescription: 'Convert PDF pages to JPG images free online. No upload required — processed in your browser. Download all pages as JPG.',
    intro: 'Convert any PDF to high-quality JPG images with PDFInSnap. Every page of your PDF becomes a separate JPG file, processed entirely in your browser. No upload, no watermarks, no account required — just instant conversion.',
    faqs: [
      { q: 'Can I convert a multi-page PDF to JPG?', a: 'Yes. Each page of your PDF is converted to a separate JPG file, and you can download them all at once.' },
      { q: 'What resolution are the converted JPG images?', a: 'PDFInSnap converts at screen resolution — suitable for viewing, sharing, and most document uses.' },
    ],
  },

  'pdf-to-image': {
    h1: 'PDF to Image Converter — Free & Online',
    metaTitle: 'PDF to Image Converter Free Online — No Upload | PDFInSnap',
    metaDescription: 'Convert PDF pages to images free online. Browser-based PDF to image converter. No upload, no account, no watermarks.',
    intro: 'Turn your PDF into images instantly with PDFInSnap\'s free online PDF to image converter. All conversion happens in your browser — your PDF stays on your device throughout. Download each page as a separate JPG image with one click.',
    faqs: [
      { q: 'What image format does PDFInSnap export?', a: 'PDFInSnap exports PDF pages as JPG (JPEG) images.' },
      { q: 'Is there a limit on how many pages I can convert?', a: 'No limit. All pages are converted and available for download.' },
    ],
  },

  'pdf-to-jpeg': {
    h1: 'PDF to JPEG Converter — Free Online',
    metaTitle: 'PDF to JPEG Free Online — Convert PDF Pages to JPEG | PDFInSnap',
    metaDescription: 'Free PDF to JPEG converter online. Convert PDF pages to JPEG images in your browser. No upload, no watermarks, no limits.',
    intro: 'PDFInSnap converts your PDF pages to JPEG images directly in your browser. No files are uploaded to any server — your documents stay private. Simply upload your PDF, wait for the conversion, and download your JPEG images instantly.',
    faqs: [
      { q: 'What\'s the difference between JPG and JPEG?', a: 'JPG and JPEG are the same format — JPEG is the full name while JPG is the common file extension. PDFInSnap outputs standard JPEG files.' },
      { q: 'Can I download all pages at once?', a: 'Yes. PDFInSnap bundles all converted pages into a ZIP file for easy download.' },
    ],
  },

  // ── TIER 2: jpg-to-pdf synonyms ────────────────────────────────────────────

  'convert-jpg-to-pdf': {
    h1: 'Convert JPG to PDF Free Online',
    metaTitle: 'Convert JPG to PDF Free Online — No Upload | PDFInSnap',
    metaDescription: 'Convert JPG images to PDF for free. Combine multiple photos into one PDF. Browser-based — no upload, no account.',
    intro: 'Turn your JPG images into a PDF document instantly with PDFInSnap. Upload one photo or dozens — they\'re all combined into a single PDF right in your browser. No upload to any server, no watermarks, and no account required.',
    faqs: [
      { q: 'How many JPG files can I convert to PDF at once?', a: 'As many as you need. There is no limit on the number of images you can combine into one PDF.' },
      { q: 'Can I change the order of images before converting?', a: 'Yes. Drag and drop images to reorder them before generating your PDF.' },
    ],
  },

  'image-to-pdf': {
    h1: 'Image to PDF Converter — Free Online',
    metaTitle: 'Image to PDF Converter Free Online — JPG, PNG | PDFInSnap',
    metaDescription: 'Convert images to PDF free online. Combine JPG and PNG images into a single PDF. Browser-based, no upload required.',
    intro: 'PDFInSnap\'s free image to PDF converter combines any number of photos or screenshots into a single, shareable PDF document. All processing is done locally in your browser — your images are never uploaded anywhere.',
    faqs: [
      { q: 'What image formats can I convert to PDF?', a: 'PDFInSnap primarily supports JPG/JPEG images for PDF conversion.' },
      { q: 'Will images lose quality when converted to PDF?', a: 'Images are embedded at their original quality. The PDF output matches the quality of your source images.' },
    ],
  },

  'photos-to-pdf': {
    h1: 'Convert Photos to PDF Free',
    metaTitle: 'Convert Photos to PDF Free Online — No Signup | PDFInSnap',
    metaDescription: 'Convert photos to PDF for free. Turn your photos into a shareable PDF document in seconds. Browser-based, no limits.',
    intro: 'Got a stack of photos you need to share as a PDF? PDFInSnap lets you combine your photos into a single PDF document in seconds — all in your browser, with no account or upload required. Perfect for portfolios, reports, and sharing memories.',
    faqs: [
      { q: 'Will my photos be uploaded to the internet?', a: 'No. PDFInSnap processes everything locally in your browser. Photos are never uploaded to any server.' },
      { q: 'What page size will the PDF be?', a: 'Each photo is placed on its own page, sized to fit the image orientation.' },
    ],
  },

  // ── TIER 2: rotate-pdf synonyms ────────────────────────────────────────────

  'rotate-pdf-pages': {
    h1: 'Rotate PDF Pages Free Online',
    metaTitle: 'Rotate PDF Pages Free Online — All Angles | PDFInSnap',
    metaDescription: 'Rotate individual or all PDF pages free online. Fix sideways or upside-down PDFs instantly. Browser-based, no upload.',
    intro: 'Got a PDF with sideways or upside-down pages? PDFInSnap lets you rotate any page — or all pages — in 90-degree increments. Everything runs in your browser so your document never leaves your device. Fix your PDF orientation in seconds.',
    faqs: [
      { q: 'Can I rotate individual pages instead of the whole PDF?', a: 'Yes. Select specific pages to rotate, or apply rotation to all pages at once.' },
      { q: 'What rotation angles are supported?', a: 'PDFInSnap supports 90°, 180°, and 270° rotation (clockwise and counterclockwise).' },
    ],
  },

  'fix-pdf-orientation': {
    h1: 'Fix PDF Orientation — Rotate Pages Online',
    metaTitle: 'Fix PDF Orientation Free Online — Rotate Pages | PDFInSnap',
    metaDescription: 'Fix upside-down or sideways PDF pages for free. Browser-based PDF orientation fixer. No upload, no account required.',
    intro: 'Scanned a document sideways? Received a PDF with pages in the wrong orientation? PDFInSnap fixes PDF orientation instantly — rotate any pages or all pages right in your browser without uploading your document to any server.',
    faqs: [
      { q: 'Why are my PDF pages sideways?', a: 'This commonly happens with scanned documents where the scanner rotated the image. PDFInSnap can fix this without re-scanning.' },
      { q: 'Will fixing orientation affect the PDF content?', a: 'Only the page orientation changes. All text, images, and formatting remain exactly the same.' },
    ],
  },

  'flip-pdf-pages': {
    h1: 'Flip PDF Pages Online Free',
    metaTitle: 'Flip PDF Pages Free Online — Rotate & Correct | PDFInSnap',
    metaDescription: 'Flip or rotate PDF pages online for free. Fix upside-down PDFs, rotate pages 90 or 180 degrees. Browser-based, no upload.',
    intro: 'Need to flip your PDF pages? PDFInSnap lets you rotate pages 90°, 180°, or 270° to fix any orientation issue. Whether your PDF is upside down, sideways, or just needs a quick flip, the fix takes seconds — no upload required.',
    faqs: [
      { q: 'Can I flip only some pages?', a: 'Yes. Select the specific pages you want to flip and rotate them independently from the rest.' },
      { q: 'Is flipping reversible?', a: 'The downloaded PDF will have the new orientation. Your original file on your device is unchanged.' },
    ],
  },

  // ── TIER 2: watermark-pdf synonyms ────────────────────────────────────────

  'add-watermark-to-pdf': {
    h1: 'Add Watermark to PDF Free Online',
    metaTitle: 'Add Watermark to PDF Free Online — No Upload | PDFInSnap',
    metaDescription: 'Add a text watermark to any PDF for free. Browser-based — your file never leaves your device. Customize text, opacity, and position.',
    intro: 'Protect your documents or mark them as drafts with PDFInSnap\'s free watermark tool. Add custom text watermarks to any PDF — adjust the text, angle, and opacity right in your browser. No upload, no account, and no watermarks added on top of yours.',
    faqs: [
      { q: 'Can I customize the watermark text?', a: 'Yes. Enter any text — "CONFIDENTIAL", "DRAFT", your name, or anything else.' },
      { q: 'Can I control watermark transparency?', a: 'Yes. Adjust the opacity to make the watermark subtle or prominent depending on your needs.' },
    ],
  },

  'stamp-pdf': {
    h1: 'Stamp PDF Online — Add Text Overlay',
    metaTitle: 'Stamp PDF Free Online — Add Text Overlay | PDFInSnap',
    metaDescription: 'Add a text stamp to your PDF for free online. Customize position and opacity. Browser-based PDF stamper, no upload.',
    intro: 'PDFInSnap\'s PDF stamp tool adds a custom text overlay to every page of your PDF. Use it to mark documents as CONFIDENTIAL, APPROVED, VOID, or with any custom text. Processed entirely in your browser — files stay on your device.',
    faqs: [
      { q: 'Is a "stamp" the same as a watermark?', a: 'In practice, both refer to text overlaid on a PDF page. PDFInSnap adds text as a diagonal semi-transparent overlay on each page.' },
      { q: 'Can I stamp a PDF without creating an account?', a: 'Yes. No account is required — just upload and stamp.' },
    ],
  },

  'pdf-stamp': {
    h1: 'PDF Stamp Tool — Add Text to PDF Free',
    metaTitle: 'PDF Stamp Free Online — Add Custom Text | PDFInSnap',
    metaDescription: 'Stamp PDFs with custom text for free. Add DRAFT, CONFIDENTIAL, or any text overlay to your PDF. Browser-based, no upload.',
    intro: 'Add professional-looking text stamps to any PDF with PDFInSnap. Whether you need to mark a document as a draft, approved, or confidential, our free PDF stamp tool handles it in seconds. All processing happens locally — no uploads required.',
    faqs: [
      { q: 'How do I add a stamp to a PDF?', a: 'Upload your PDF, enter your stamp text, adjust the style settings, and click Add Watermark. Download your stamped PDF instantly.' },
      { q: 'What text can I use?', a: 'Any text: DRAFT, CONFIDENTIAL, APPROVED, VOID, your company name, or any custom message.' },
    ],
  },

  // ── TIER 2: pdf-to-text synonyms ──────────────────────────────────────────

  'extract-text-from-pdf': {
    h1: 'Extract Text from PDF Free Online',
    metaTitle: 'Extract Text from PDF Free Online — No Upload | PDFInSnap',
    metaDescription: 'Extract text content from any PDF for free. Browser-based PDF text extractor. No upload, no account, download as TXT file.',
    intro: 'PDFInSnap extracts all text content from your PDF directly in your browser. Copy the text, search through it, or download it as a plain text file. Perfect for research, editing, or working with PDF content in other applications — no upload required.',
    faqs: [
      { q: 'Can I extract text from a scanned PDF?', a: 'PDFInSnap can only extract selectable text from PDFs. Scanned image-only PDFs require OCR software.' },
      { q: 'What format is the extracted text in?', a: 'Text is extracted as plain text. Formatting like bold and tables may not be preserved.' },
    ],
  },

  'pdf-text-extractor': {
    h1: 'PDF Text Extractor — Free Browser Tool',
    metaTitle: 'PDF Text Extractor Free Online — Extract & Copy Text | PDFInSnap',
    metaDescription: 'Extract and copy text from PDF files free. Browser-based PDF text extractor with no upload. Download text as a TXT file.',
    intro: 'Need the text content from a PDF? PDFInSnap\'s PDF text extractor pulls all readable text from your document and makes it available to copy or download. Works entirely in your browser with no server upload required.',
    faqs: [
      { q: 'Can I extract text from a password-protected PDF?', a: 'PDFInSnap can extract text from PDFs that don\'t require a password to open. Password-protected PDFs need to be unlocked first.' },
      { q: 'Does the extracted text keep page order?', a: 'Yes. Text is extracted page by page in document order.' },
    ],
  },

  'copy-text-from-pdf': {
    h1: 'Copy Text from PDF Online Free',
    metaTitle: 'Copy Text from PDF Free Online — No Upload | PDFInSnap',
    metaDescription: 'Easily copy text from PDF files online for free. Browser-based PDF text extraction. No upload required, instant results.',
    intro: 'Can\'t select text in your PDF? PDFInSnap extracts all the text from your PDF so you can copy it freely. The extraction runs in your browser — your PDF never leaves your device. Copy individual sections or download the full text as a file.',
    faqs: [
      { q: 'Why can\'t I just select text in my PDF directly?', a: 'Some PDFs are saved as images or have text selection disabled. PDFInSnap\'s extractor can pull text from text-based PDFs that block selection.' },
      { q: 'Is there a character limit on extracted text?', a: 'No. All text from all pages is extracted regardless of document length.' },
    ],
  },

  // ── TIER 3: compress-pdf use-cases ────────────────────────────────────────

  'compress-pdf-for-email': {
    h1: 'Compress PDF for Email — Reduce Under 10MB',
    metaTitle: 'Compress PDF for Email Free — Reduce Under 10MB | PDFInSnap',
    metaDescription: 'Compress a PDF to send by email for free. Reduce PDF size to under 10MB or 25MB in your browser. No upload, no account.',
    intro: 'Most email providers limit attachments to 10MB or 25MB. PDFInSnap helps you compress your PDF to email-friendly sizes instantly. Choose the compression level that gets your file under your email provider\'s limit. Your file never leaves your device — just compress and attach.',
    useCaseTip: 'For Gmail and Outlook, aim for under 25MB. For corporate email systems, under 10MB is safest.',
    faqs: [
      { q: 'How do I get a PDF under 10MB for email?', a: 'Upload your PDF, select "High" compression, and click Compress. If still over 10MB, try splitting the PDF into smaller parts first.' },
      { q: 'How do I get a PDF under 25MB for Gmail?', a: 'Select "Medium" compression to preserve quality — it typically reduces PDFs by 30–60%. Check the file size after compressing.' },
      { q: 'My PDF is still too large — what else can I do?', a: 'Try splitting the PDF into smaller files and sending as multiple attachments, or share via Google Drive and send a link instead.' },
    ],
  },

  'compress-pdf-for-resume': {
    h1: 'Compress PDF Resume — Keep It Under 1MB',
    metaTitle: 'Compress PDF Resume Free — Keep Quality, Reduce Size | PDFInSnap',
    metaDescription: 'Compress your resume PDF to under 1MB free online. Maintain quality for job applications. Browser-based, no upload required.',
    intro: 'Many job application portals reject resumes over 1MB or 5MB. PDFInSnap compresses your resume PDF while keeping text sharp and readable for recruiters. Low or Medium compression is recommended — high enough to reduce size, low enough to keep quality.',
    useCaseTip: 'Use "Low" compression for resumes to keep text crisp and your formatting intact for applicant tracking systems.',
    faqs: [
      { q: 'What compression level should I use for my resume?', a: 'Use Low or Medium compression for resumes to maintain text clarity and formatting. High compression can degrade text quality.' },
      { q: 'Will compressing affect my resume fonts and layout?', a: 'No. Text, fonts, and layout are fully preserved at all compression levels. Only image quality may change at High compression.' },
      { q: 'What PDF size should a resume be?', a: 'Most applicant tracking systems accept up to 5MB. For fastest uploads, aim for under 1MB.' },
    ],
  },

  // ── TIER 3: merge-pdf use-cases ───────────────────────────────────────────

  'merge-pdf-free': {
    h1: 'Merge PDF Free — No Account, No Watermark',
    metaTitle: 'Merge PDF Free Online — No Signup, No Watermark | PDFInSnap',
    metaDescription: 'Merge PDF files for free with no signup and no watermarks. Browser-based PDF merger — files never leave your device.',
    intro: 'PDFInSnap merges PDF files completely free — no account, no watermark, no catch. Upload your PDFs, arrange them in the right order, and merge. Everything runs in your browser so your files stay on your device. Free, unlimited, always.',
    faqs: [
      { q: 'Is PDFInSnap really free to merge PDFs?', a: 'Yes. PDFInSnap is completely free with no account required and no watermarks added to your merged documents.' },
      { q: 'How many PDFs can I merge at once?', a: 'There is no limit. Add as many PDFs as needed.' },
    ],
  },

  'merge-two-pdf-files': {
    h1: 'Merge Two PDF Files Into One',
    metaTitle: 'Merge Two PDF Files Into One Free Online | PDFInSnap',
    metaDescription: 'Merge two PDF files into one document free online. No upload, no account, no watermarks. Instant PDF merger.',
    intro: 'Need to combine just two PDF files? PDFInSnap makes it simple: upload both files, confirm the order, and merge them into a single PDF in seconds. No upload to any server, no signup, and no watermarks on your merged document.',
    faqs: [
      { q: 'Can I merge PDF files from different sources?', a: 'Yes. PDFInSnap can merge any two PDFs regardless of where they came from or what software created them.' },
      { q: 'Will the pages from both PDFs be in the right order?', a: 'The first PDF\'s pages come first, followed by the second PDF\'s pages. You can reorder before merging.' },
    ],
  },

  // ── TIER 3: split-pdf use-cases ───────────────────────────────────────────

  'split-pdf-into-single-pages': {
    h1: 'Split PDF Into Single Pages Free',
    metaTitle: 'Split PDF Into Single Pages Free Online | PDFInSnap',
    metaDescription: 'Split a PDF into individual single-page files for free. Browser-based, no upload required. Download all pages as a ZIP.',
    intro: 'Split any PDF into individual single-page PDF files with PDFInSnap. Each page becomes its own separate PDF — great for distributing specific pages or organizing large documents. All processing happens in your browser, and you can download all pages as a ZIP.',
    faqs: [
      { q: 'Will splitting into single pages preserve the original formatting?', a: 'Yes. Each single-page PDF contains all the original content, fonts, and formatting from that page.' },
      { q: 'How do I download all the split pages?', a: 'PDFInSnap bundles all split pages into a ZIP file for easy one-click download.' },
    ],
  },

  'extract-one-page-from-pdf': {
    h1: 'Extract One Page from PDF Free',
    metaTitle: 'Extract One Page from PDF Free Online | PDFInSnap',
    metaDescription: 'Extract a single page from any PDF for free. Browser-based page extractor — no upload, no account, instant download.',
    intro: 'Need just one page from a large PDF? PDFInSnap lets you extract any single page in seconds. Enter the page number, extract, and download your single-page PDF — no upload, no account. Your original file is never modified.',
    faqs: [
      { q: 'Can I extract multiple specific pages (not just one)?', a: 'Yes. Enter a page range or comma-separated page numbers to extract multiple specific pages at once.' },
      { q: 'Does the extracted page keep all its content?', a: 'Yes. All text, images, and formatting from that page are preserved in the extracted PDF.' },
    ],
  },

  // ── TIER 3: pdf-to-jpg use-cases ─────────────────────────────────────────

  'convert-pdf-to-jpg-free': {
    h1: 'Convert PDF to JPG Free — No Signup',
    metaTitle: 'Convert PDF to JPG Free Online — No Signup, No Watermark | PDFInSnap',
    metaDescription: 'Convert PDF to JPG free online with no signup and no watermarks. Browser-based PDF to JPG converter. Download all pages.',
    intro: 'PDFInSnap converts your PDF pages to JPG images completely free — no account, no watermarks, no upload to any server. Every page of your PDF is converted to a separate JPG file and available for instant download.',
    faqs: [
      { q: 'Is there a limit on how many PDF pages I can convert to JPG?', a: 'No. All pages are converted regardless of document length.' },
      { q: 'Do I need to create an account to convert PDFs to JPG?', a: 'No account needed. Just upload your PDF and convert.' },
    ],
  },

  'pdf-to-jpg-high-quality': {
    h1: 'PDF to JPG High Quality — Free Online',
    metaTitle: 'PDF to JPG High Quality Free Online | PDFInSnap',
    metaDescription: 'Convert PDF pages to high quality JPG images for free. Browser-based conversion — files stay on your device.',
    intro: 'Get clear, high-quality JPG images from your PDF with PDFInSnap. Our converter renders each PDF page at a resolution suitable for viewing, sharing, and general use. All conversion happens in your browser — your PDF is never uploaded anywhere.',
    faqs: [
      { q: 'What resolution are the output JPG images?', a: 'PDFInSnap renders at screen resolution — suitable for most document and presentation needs.' },
      { q: 'Can I convert a PDF to high-res JPG for printing?', a: 'PDFInSnap produces browser-rendered images suitable for most uses. For extremely high-resolution print work, a desktop application may be needed.' },
    ],
  },

  // ── TIER 3: jpg-to-pdf use-cases ─────────────────────────────────────────

  'convert-images-to-pdf': {
    h1: 'Convert Images to PDF — Free Online',
    metaTitle: 'Convert Images to PDF Free Online — JPG to PDF | PDFInSnap',
    metaDescription: 'Convert multiple images to PDF for free. Combine JPG photos into a single PDF document. Browser-based, no upload needed.',
    intro: 'PDFInSnap converts your images to a PDF document instantly. Upload multiple images, arrange them in the right order, and generate a PDF — all in your browser with no server upload. Perfect for creating photo albums, portfolios, or multi-page reports.',
    faqs: [
      { q: 'Can I mix landscape and portrait images in the same PDF?', a: 'Yes. Each image gets its own page sized to fit the image orientation.' },
      { q: 'Will my images be uploaded to the internet?', a: 'No. All processing is local — your images never leave your browser.' },
    ],
  },

  'jpg-to-pdf-free': {
    h1: 'JPG to PDF Free — No Watermark, No Signup',
    metaTitle: 'JPG to PDF Free Online — No Watermark, No Account | PDFInSnap',
    metaDescription: 'Convert JPG to PDF free with no watermarks and no account needed. Browser-based JPG to PDF converter. Instant download.',
    intro: 'Convert JPG images to PDF for free — no watermarks, no account, and no upload to any server. PDFInSnap runs entirely in your browser. Add your images, arrange them, convert, and download your PDF instantly.',
    faqs: [
      { q: 'Will my JPG to PDF conversion add a watermark?', a: 'Never. PDFInSnap adds no watermarks to any converted documents.' },
      { q: 'Can I convert a single JPG or do I need multiple?', a: 'Either works. Convert a single JPG to a one-page PDF or combine many into one document.' },
    ],
  },

  // ── TIER 3: rotate-pdf use-cases ─────────────────────────────────────────

  'rotate-pdf-90-degrees': {
    h1: 'Rotate PDF 90 Degrees Free Online',
    metaTitle: 'Rotate PDF 90 Degrees Free Online — Clockwise or Counterclockwise | PDFInSnap',
    metaDescription: 'Rotate PDF pages 90 degrees clockwise or counterclockwise for free. Browser-based, no upload. Fix any PDF orientation.',
    intro: 'Rotate your PDF pages exactly 90 degrees clockwise or counterclockwise with PDFInSnap. Fix a sideways-scanned document, turn a landscape PDF to portrait, or rotate individual pages — all in your browser with no upload required.',
    useCaseTip: 'Rotate 90° clockwise to fix a page scanned on its side; rotate 180° to flip an upside-down page.',
    faqs: [
      { q: 'How do I rotate a PDF 90 degrees clockwise?', a: 'Upload your PDF, select "90° Clockwise" rotation, choose which pages to rotate, and click Rotate. Download your corrected PDF.' },
      { q: 'Can I rotate just one page 90 degrees?', a: 'Yes. Select individual pages to rotate separately from the rest of the document.' },
    ],
  },

  'rotate-pdf-free': {
    h1: 'Rotate PDF Free — No Upload, No Account',
    metaTitle: 'Rotate PDF Free Online — No Account, No Upload | PDFInSnap',
    metaDescription: 'Rotate PDF pages free online with no upload and no account. Fix PDF orientation instantly in your browser.',
    intro: 'PDFInSnap is a completely free PDF rotation tool — no account required, no upload to any server. Fix sideways or upside-down PDF pages by rotating them 90°, 180°, or 270° directly in your browser. Download your corrected PDF instantly.',
    faqs: [
      { q: 'Is PDF rotation free?', a: 'Yes. PDFInSnap is completely free with no account or upload required.' },
      { q: 'How many pages can I rotate?', a: 'All pages. Rotate individual pages or the entire document at once.' },
    ],
  },

  // ── TIER 3: watermark-pdf use-cases ──────────────────────────────────────

  'watermark-pdf-free': {
    h1: 'Watermark PDF Free — No Account Required',
    metaTitle: 'Watermark PDF Free Online — No Account, No Upload | PDFInSnap',
    metaDescription: 'Add a watermark to your PDF for free with no account and no upload. Browser-based PDF watermark tool. Custom text, opacity.',
    intro: 'Add watermarks to your PDFs for free with PDFInSnap. No account, no upload, and no watermarks added on top of your watermarks. Customize your watermark text, position, and opacity — all in your browser. Download your watermarked PDF instantly.',
    faqs: [
      { q: 'Is watermarking PDFs free?', a: 'Yes. PDFInSnap is completely free and does not require creating an account.' },
      { q: 'Can I remove a watermark added by PDFInSnap?', a: 'Watermarks added by PDFInSnap are embedded in the document. Removing them requires a PDF editing tool.' },
    ],
  },

  'add-text-watermark-to-pdf': {
    h1: 'Add Text Watermark to PDF Free',
    metaTitle: 'Add Text Watermark to PDF Free Online | PDFInSnap',
    metaDescription: 'Add a custom text watermark to any PDF for free. Enter your watermark text, adjust opacity, and download instantly.',
    intro: 'Mark your PDFs with custom text watermarks using PDFInSnap. Type any text — "CONFIDENTIAL", "DRAFT", your company name — and it\'s applied to every page at the opacity you choose. No upload required, completely free.',
    faqs: [
      { q: 'What text can I use for the watermark?', a: 'Any text: DRAFT, CONFIDENTIAL, APPROVED, your name, your company, or any custom message.' },
      { q: 'Can I change the watermark size or font?', a: 'Currently PDFInSnap uses a standard watermark style. You can control the text and opacity.' },
    ],
  },

  // ── TIER 3: pdf-to-text use-cases ────────────────────────────────────────

  'extract-text-from-pdf-free': {
    h1: 'Extract Text from PDF Free — No Signup',
    metaTitle: 'Extract Text from PDF Free Online — No Signup | PDFInSnap',
    metaDescription: 'Extract text from any PDF for free with no account. Browser-based PDF text extractor. Copy or download text instantly.',
    intro: 'PDFInSnap extracts text from any PDF completely free — no account, no upload, no limits. Copy the extracted text directly or download it as a plain text file. Works on any text-based PDF, all from your browser.',
    faqs: [
      { q: 'Do I need to create an account to extract PDF text?', a: 'No account needed. Just upload your PDF and extract text immediately.' },
      { q: 'How do I download the extracted text?', a: 'After extraction, click the Download button to save a .txt file with all the text from your PDF.' },
    ],
  },

  'pdf-to-txt': {
    h1: 'PDF to TXT Converter — Free Online',
    metaTitle: 'PDF to TXT Free Online — Convert PDF to Plain Text | PDFInSnap',
    metaDescription: 'Convert PDF to TXT text file for free online. Extract all text from a PDF and download as a .txt file. Browser-based, no upload.',
    intro: 'Convert your PDF to a plain TXT text file with PDFInSnap. All readable text is extracted from your PDF and available to copy or download as a .txt file. Perfect for editing, searching, or using PDF content in other applications — no upload required.',
    faqs: [
      { q: 'What\'s the difference between PDF to TXT and PDF to Word?', a: 'PDF to TXT extracts plain text without formatting. PDF to Word (DOCX) preserves more layout. PDFInSnap currently offers plain text extraction.' },
      { q: 'Can I convert a scanned PDF to TXT?', a: 'PDFInSnap can only extract selectable text. Scanned PDFs require OCR, which PDFInSnap does not currently support.' },
    ],
  },
}
