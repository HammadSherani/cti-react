import { useDropzone } from 'react-dropzone';
import { Icon } from '@iconify/react';
import PropTypes from 'prop-types';
// import { formatSize } from '../../../utils/function';
// import { sizes } from '../../../configs/fileConfig';

const FileDropzone = ({ setFile, setError, label, name }) => {
  const {
    getRootProps: getRootThumbnailProps,
    getInputProps: getInputThumbnailProps,
    isDragActive: isThumbnailDragActive,
    isDragReject: isThumbnailDragReject,
  } = useDropzone({
    onDropAccepted: (acceptedFiles) => {
      const file = acceptedFiles[0];
      // console.log(file);
      setFile((prev) => ({ ...prev, [name]: file }));
    },
    onDropRejected: () => {
      // console.log('rejected');
      setError((prev) => ({ ...prev, thumbnail: { message: `Thumbnail should be less than ${sizes?.thumbnail} MB.` } }));
    },
    onError: (e) => {
      console.error(e);
    },
    accept: {
      'image/png': ['.png'],
      'image/jpg': ['.jpg'],
      'image/jpeg': ['.jpeg'],
    },
    maxFiles: 1,
    // maxSize: sizes?.thumbnail * 1000000,
  });
  return (
    <div
      className="flex flex-col items-center justify-center w-full text-sm md:text-base h-[200px] border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
      {...getRootThumbnailProps()}
    >
      {label && <label htmlFor="file">{label}</label>}
      <input {...getInputThumbnailProps()} />
      <Icon className="w-10 h-10" icon="lets-icons:upload" />
      {isThumbnailDragActive ? (
        isThumbnailDragReject ? (
          <div className="text-xl font-semibold text-red-500 mb-2">Some files rejected due to type restrictions!</div>
        ) : (
          <p>Drop the Thumbnail For Product Video here ...</p>
        )
      ) : (
        <>
          {/* <p className="text-xs text-red-500 mb-2">Note : File must be less than {formatSize(sizes?.thumbnail)} And Only One is Allowed</p> */}

          <p className="text-center">
            <b>Drag &apos;n&apos; drop File here</b>, or <br /> click to select File
          </p>
        </>
      )}
    </div>
  );
};
FileDropzone.propTypes = {
  setFile: PropTypes.func.isRequired,
  setError: PropTypes.func.isRequired,
  label: PropTypes.string,
  name: PropTypes.string,
};
export default FileDropzone;
