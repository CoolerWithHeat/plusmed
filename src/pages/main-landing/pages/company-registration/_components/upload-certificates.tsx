/** @format */

import { Button } from "@/components";
import { X } from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

const FileDropzone = () => {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    setFile(acceptedFiles[0]);
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif"],
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
    },
    multiple: false,
  });

  const handleRemove = () => {
    setFile(null);
  };

  return (
    <div className='space-y-4'>
      <div
        {...getRootProps()}
        className='cursor-pointer rounded-lg border-2 border-dashed p-6 text-center'>
        <input {...getInputProps()} />
        <p>Drag & drop files here, or click to select</p>
      </div>

      {file && (
        <div className='flex items-center justify-between rounded-md border p-3'>
          <div>
            <p className='text-sm font-medium'>{file.name}</p>
            <p className='text-xs text-muted-foreground'>
              {(file.size / 1024).toFixed(2)} KB
            </p>
          </div>

          <Button
            size={"icon-xs"}
            type='button'
            onClick={handleRemove}
            className='absolute top-2 right-2  text-white rounded-full bg-red-600'>
            <X size={16} />
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileDropzone;
