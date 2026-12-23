// toolRegistry.js
export const TOOL_BRANCHES = [
  {
    id: 'converter',
    label: 'Converter',
    groups: [
      {
        id: 'image-converter',
        label: 'Image Converter',
        tools: [
          { id: 'jpg-to-png', label: 'JPG to PNG', from: ['jpg', 'jpeg'], to: ['png', 'webp', 'bmp', 'ico'], online: false },
          { id: 'png-to-jpg', label: 'PNG to JPG', from: ['png'], to: ['jpg', 'jpeg', 'webp', 'bmp'], online: false },
          { id: 'png-to-bmp', label: 'PNG to BMP', from: ['png'], to: ['bmp', 'png', 'webp'], online: false },
          { id: 'png-to-svg', label: 'PNG to SVG', from: ['png'], to: ['svg', 'webp'], online: false },
          { id: 'heic-to-jpg', label: 'HEIC to JPG', from: ['heic', 'heif'], to: ['jpg', 'png', 'webp'], online: true },
        ],
      },
      {
        id: 'pdf-converter',
        label: 'PDF & Docs Converter',
        tools: [
          { id: 'pdf-to-jpg', label: 'PDF to JPG', from: ['pdf'], to: ['jpg', 'png'], online: false },
          { id: 'pdf-to-docx', label: 'PDF to Word', from: ['pdf'], to: ['docx', 'txt'], online: true },
          { id: 'docx-to-pdf', label: 'Word to PDF', from: ['doc', 'docx'], to: ['pdf'], online: true },
        ],
      },
      {
        id: 'video-converter',
        label: 'Video Converter',
        tools: [
          { id: 'mp4-to-hevc', label: 'MP4 to HEVC (H.265)', from: ['mp4'], to: ['mkv', 'mp4', 'webm'], online: true },
          { id: 'mp4-to-mp3', label: 'MP4 to MP3', from: ['mp4', 'mov'], to: ['mp3', 'wav'], online: true },
        ],
      },
    ],
  },
  {
    id: 'compressor',
    label: 'Compressor',
    groups: [
      {
        id: 'image-compressor',
        label: 'Image Compressor',
        tools: [
          { id: 'compress-jpg', label: 'Compress JPG', from: ['jpg', 'jpeg'], to: ['jpg', 'webp'], online: false },
          { id: 'compress-png', label: 'Compress PNG', from: ['png'], to: ['png', 'webp'], online: false },
        ],
      },
      {
        id: 'pdf-compressor',
        label: 'PDF Compressor',
        tools: [
          { id: 'compress-pdf', label: 'Compress PDF', from: ['pdf'], to: ['pdf'], online: false },
        ],
      },
      {
        id: 'media-compressor',
        label: 'Video & Audio Compressor',
        tools: [
          { id: 'compress-video', label: 'Compress Video', from: ['mp4', 'mov', 'webm'], to: ['mp4'], online: true },
          { id: 'compress-audio', label: 'Compress Audio', from: ['mp3', 'wav'], to: ['mp3'], online: true },
        ],
      },
    ],
  },
  {
    id: 'pdf-tools',
    label: 'PDF Tools',
    groups: [
      {
        id: 'pdf-security',
        label: 'Security & Utilities',
        tools: [
          { id: 'protect-pdf', label: 'Protect PDF (Encrypt)', from: ['pdf'], to: ['pdf'], online: false },
          { id: 'unlock-pdf', label: 'Unlock PDF (Decrypt)', from: ['pdf'], to: ['pdf'], online: false },
          { id: 'merge-pdf', label: 'Merge PDFs', from: ['pdf'], to: ['pdf'], online: false },
          { id: 'split-pdf', label: 'Split PDF', from: ['pdf'], to: ['pdf'], online: false },
        ],
      },
    ],
  },
];