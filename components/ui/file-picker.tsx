import { forwardRef, useImperativeHandle, useRef } from "react";

interface FilePickerProps {
  onFileSelect: (file: File) => void;
}

// Expose `open()` to parent via ref
export const FilePicker = forwardRef((props: FilePickerProps, ref) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => ({
    open: () => fileInputRef.current?.click(),
  }));

  return (
    <input
      type="file"
      className="hidden"
      ref={fileInputRef}
      onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) props.onFileSelect(file);
      }}
    />
  );
});

FilePicker.displayName = "FilePicker";
