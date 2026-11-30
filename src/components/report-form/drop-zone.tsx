'use client'

import { useRef, useState } from 'react'

interface DropZoneProps {
  onFiles: (files: File[]) => void
  label: string
  multiple?: boolean
}

/**
 * A combined drag-and-drop target and click-to-browse file picker.
 *
 * Dragging an image out of a desktop app (WhatsApp Desktop, Photos, a
 * browser tab) and dropping it here works the same as dragging it from
 * File Explorer — the browser's drop event hands over a real File, with
 * no need to save it to disk first. That's standard HTML5 drag-and-drop
 * (DataTransfer.files on the drop event), not anything WhatsApp-specific;
 * it works for any desktop app whose own drag source exposes a file to
 * the OS, which covers the common ones.
 *
 * The click-to-browse path stays alongside it rather than being replaced
 * — drag-and-drop between two desktop windows doesn't really apply on a
 * phone, so this needs to keep working for mobile reporters too.
 */
export function DropZone({ onFiles, label, multiple = false }: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  function handleFileList(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return
    onFiles(Array.from(fileList))
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault() // required, or the browser refuses to fire onDrop at all
        setIsDragging(true)
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => {
        event.preventDefault()
        setIsDragging(false)
        handleFileList(event.dataTransfer.files)
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click()
      }}
      className={`cursor-pointer rounded-lg border-2 border-dashed p-4 text-center text-sm transition-colors ${
        isDragging ? 'border-zinc-900 bg-zinc-100 text-zinc-900' : 'border-zinc-300 text-zinc-500 hover:border-zinc-400'
      }`}
    >
      {label}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={(event) => {
          handleFileList(event.target.files)
          event.target.value = '' // allow re-picking the same file later if it gets removed
        }}
        className="hidden"
      />
    </div>
  )
}
