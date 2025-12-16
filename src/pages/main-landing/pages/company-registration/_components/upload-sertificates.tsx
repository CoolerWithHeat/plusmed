/** @format */

import { useDropzone } from "react-dropzone";

const FileDropzone = () => {
  const { getRootProps, getInputProps, acceptedFiles } = useDropzone({
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif"],
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
    },

    multiple: false,
  });

  return (
    <div {...getRootProps()} className='cursor-pointer'>
      <input {...getInputProps()} />

      <p>Drag & drop files here, or click to select files</p>

      {acceptedFiles.length > 0 && (
        <ul className=''>
          {acceptedFiles.map((file) => (
            <li key={file.name}>
              {file.name} - {(file.size / 1024).toFixed(2)} KB
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FileDropzone;
