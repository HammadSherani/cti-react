import { useDropzone } from 'react-dropzone';
import { Icon } from '@iconify/react';
import PropTypes from 'prop-types';
import { sizes } from '../../../configs/fileConfig';
import { formatSize } from '../../../utils/function';

const VideoDropzone = ({ setVideo, setError }) => {
  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    accept: {
      'video/mp4': ['.mp4'],
    },
    onDropAccepted: (acceptedFiles) => {
      const file = acceptedFiles[0];
      const videoFile = new File([file], 'video.mp4', {
        type: 'video/mp4',
      });
      setVideo(videoFile);
      setError((prev) => ({ ...prev, video: null }));
    },
    onDropRejected: () => {
      setError((prev) => ({ ...prev, video: { message: `video should be less than ${sizes.video} MB.` } }));
    },
    onError: (e) => {
      console.error(e);
    },
    maxFiles: 1,
    maxSize: sizes.video * 1000000,
  });
  return (
    <div
      className="flex flex-col items-center justify-center w-full  h-[300px] border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
      {...getRootProps()}
    >
      <input {...getInputProps()} />
      <Icon className="w-10 h-10" icon="lets-icons:upload" />
      {isDragActive ? (
        isDragReject ? (
          <div className="text-xl font-semibold text-red-500 mb-2">Some files rejected due to type restrictions!</div>
        ) : (
          <p>Drop the video file here ...</p>
        )
      ) : (
        <>
          <p className="text-xs text-red-500 mb-2">Note : Video must be less than {formatSize(sizes.video)} And Only One is Allowed</p>

          <p className="text-center">
            <b>Drag &apos;n&apos; drop Video File here</b>, or <br /> click to select Video File
          </p>
        </>
      )}
    </div>
  );
};
VideoDropzone.propTypes = {
  setVideo: PropTypes.func.isRequired,
  setError: PropTypes.func.isRequired,
};
export default VideoDropzone;
