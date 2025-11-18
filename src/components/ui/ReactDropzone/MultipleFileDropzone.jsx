import { useDropzone } from 'react-dropzone';
import SweetAlert from 'sweetalert2';
import { AlertOptions } from '@/constant/contants';
import { Icon } from '@iconify/react';
import PropTypes from 'prop-types';

const MultipleFileDropzone = ({ setFiles }) => {
  const onDrop = (acceptedFiles) => {
    if (acceptedFiles.length === 1) {
      if (acceptedFiles[0].type.includes('video')) {
        SweetAlert.fire(AlertOptions.warn('Viedos Not Allowed'));
        return;
      }
      setFiles((prevFiles) => [...prevFiles, acceptedFiles[0]]);
    } else {
      acceptedFiles.map((file) => {
        if (file.type.includes('video')) {
          SweetAlert.fire(AlertOptions.warn('Viedos Not Allowed'));
          return;
        }
        setFiles((prevFiles) => [...prevFiles, file]);
      });
    }
  };
  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'image/png': ['.png'],
      'image/jpg': ['.jpg'],
      'image/jpeg': ['.jpeg'],
    },
  });
  return (
    <div
      className="flex flex-col items-center justify-center w-full mx-auto h-[400px] border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
      {...getRootProps()}
    >
      <input {...getInputProps()} />

      {isDragActive ? (
        isDragReject ? (
          <div className="text-xl font-semibold text-red-500 mb-2">Some files rejected due to type restrictions!</div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Icon className="w-10 h-10" icon="lets-icons:upload" />{' '}
            <p className="text-xl">
              <b>Drop the files here ...</b>
            </p>
          </div>
        )
      ) : (
        <div className="flex flex-col items-center gap-2">
          <Icon className="w-10 h-10" icon="lets-icons:upload" />
          <p className="text-center">
            <b>Drag &apos;n&apos; drop some files here</b>, or <br /> click to select files
          </p>
        </div>
      )}
    </div>
  );
};
MultipleFileDropzone.propTypes = {
  setFiles: PropTypes.func.isRequired,
};
export default MultipleFileDropzone;
