/** @format */
import { Button } from "@/components";
import { CloudUpload, X } from "lucide-react";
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

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering dropzone click
    setFile(null);
  };

  return (
    <div className='space-y-4'>
      <div {...getRootProps()} className='cursor-pointer'>
        <input {...getInputProps()} />

        <p className='flex items-center gap-2'>
          <CloudUpload className='h-10 w-10 text-white bg-primary border p-2 rounded-full' />

          <span>Upload Certificates</span>
        </p>
      </div>

      {file && (
        <div className='relative flex items-center justify-between rounded-md border p-3'>
          <div>
            <p className='text-sm font-medium'>{file.name}</p>
            <p className='text-xs text-muted-foreground'>
              {(file.size / 1024).toFixed(2)} KB
            </p>
          </div>
          <Button
            size='icon-xs'
            type='button'
            onClick={handleRemove}
            className='text-white rounded-full bg-red-600 hover:bg-red-700'>
            <X size={16} />
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileDropzone;
