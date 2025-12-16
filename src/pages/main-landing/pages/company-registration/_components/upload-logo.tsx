/** @format */

import { useDropzone } from "react-dropzone";

const ImageDropzone = () => {
  const { getRootProps, getInputProps, acceptedFiles } = useDropzone({
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif"],
    },
    multiple: false,
  });

  return (
    <div {...getRootProps()} className='text-center cursor-pointer'>
      <input {...getInputProps()} />

      <p>Drag & drop images here, or click to select</p>

      <div className=''>
        {acceptedFiles.map((file) => (
          <img
            key={file.name}
            src={URL.createObjectURL(file)}
            alt={file.name}
            className=''
            onLoad={(e) =>
              URL.revokeObjectURL((e.target as HTMLImageElement).src)
            }
          />
        ))}
      </div>
    </div>
  );
};

export default ImageDropzone;
