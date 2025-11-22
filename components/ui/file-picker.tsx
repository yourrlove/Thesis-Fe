"use client"

import React, { useImperativeHandle, useRef } from "react"

interface FilePickerProps {
  onFileSelect: (files: File[]) => void
  accept?: string
  multiple?: boolean
  disabled?: boolean
}

interface FilePickerRef {
  click: () => void
}

const FilePicker = React.forwardRef<FilePickerRef, FilePickerProps>(
  ({ onFileSelect, accept = "*", multiple = true, disabled = false }, ref) => {
    const inputRef = useRef<HTMLInputElement>(null)

    useImperativeHandle(ref, () => ({
      click: () => {
        inputRef.current?.click()
      },
    }))

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        onFileSelect(Array.from(e.target.files))
        // Reset input value so selecting the same file again works
        e.target.value = ""
      }
    }

    return (
      <input
        ref={inputRef}
        type="file"
        multiple={multiple}
        accept={accept}
        disabled={disabled}
        onChange={handleChange}
        className="hidden"
        aria-label="File picker"
      />
    )
  },
)

FilePicker.displayName = "FilePicker"

export { FilePicker, type FilePickerRef }
