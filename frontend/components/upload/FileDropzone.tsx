"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud } from "lucide-react";

interface FileDropzoneProps {
  onFileSelect: (file: File) => void;
}

export default function FileDropzone({
  onFileSelect,
}: FileDropzoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

const { getRootProps, getInputProps, isDragActive } = useDropzone({
  multiple: false,
  maxSize: 5 * 1024 * 1024,
  onDrop,
});

  return (
    <div
      {...getRootProps()}
      className={`cursor-pointer rounded-xl border-2 border-dashed p-12 transition-all
      ${
        isDragActive
          ? "border-blue-500 bg-blue-50"
          : "border-slate-300 hover:border-blue-400"
      }`}
    >
      <input {...getInputProps()} />

      <div className="flex flex-col items-center gap-4">
        <UploadCloud className="w-12 h-12 text-slate-500" />

        <h2 className="text-xl font-semibold">
          Drag & Drop your CSV here
        </h2>

        <p className="text-slate-500">
          or click to browse your files
        </p>

        <p className="text-sm text-slate-400">
          Supports CSV files up to 5 MB
        </p>
      </div>
    </div>
  );
}