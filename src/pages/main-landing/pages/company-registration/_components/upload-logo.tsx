/** @format */

import { Button } from "@/components";
import { CloudUpload, X } from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

const ImageDropzone = () => {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif"],
    },
    multiple: false,
    onDrop,
  });

  const discardImage = () => {
    if (file) {
      URL.revokeObjectURL(URL.createObjectURL(file));
    }
    setFile(null);
  };

  return (
    <div {...getRootProps()} className='text-center cursor-pointer'>
      <input {...getInputProps()} />
      <p className='flex items-center gap-2 '>
        <CloudUpload className='h-10 w-10 text-white bg-primary border p-2 rounded-full' />
        <span>Upload Logo</span>
      </p>

      {file && (
        <div className='relative inline-block mt-4'>
          <img
            src={URL.createObjectURL(file)}
            alt={file.name}
            className='max-w-full max-h-96 rounded-xl'
            onLoad={(e) => {}}
          />
          <Button
            size={"icon-xs"}
            type='button'
            onClick={(e) => {
              e.stopPropagation();
              discardImage();
            }}
            className='absolute top-2 right-2  text-white rounded-full '
            aria-label='Discard image'>
            <X size={16} />
          </Button>
        </div>
      )}
    </div>
  );
};

export default ImageDropzone;
