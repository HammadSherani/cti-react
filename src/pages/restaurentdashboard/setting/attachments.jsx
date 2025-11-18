import axios from 'axios';
import Fileinput from '../../../components/ui/Fileinput';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getResellerProfile, updateResellerAttachments } from '../../../constant/apiRoutes';
import { handleError } from '@/utils/function';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const Attachments = () => {
  const auth = useSelector((state) => state.auth);
  const [cnicFront, setCnicFront] = useState(null);
  const [cnicBack, setCnicBack] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const alertOptions = new AlertOptions();
  const [images, setImages] = useState({
    front: null,
    back: null,
  });
  const getData = async () => {
    try {
      const { data } = await axios.get(getResellerProfile, {
        headers: { Authorization: auth.token },
      });
      if (data.error === false) {
        setImages((prev) => ({
          ...prev,
          front: data?.profile.frontCnic,
          back: data?.profile.backCnic,
        }));
      }
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      const body = {};
      if (cnicFront) {
        body.frontCnic = cnicFront;
      }
      if (cnicBack) {
        body.backCnic = cnicBack;
      }
      const { data } = await axios.post(updateResellerAttachments, body, {
        headers: {
          Authorization: auth.token,
          'Content-Type': 'multipart/form-data',
        },
      });
      if (data.error === false) {
        Swal.fire(alertOptions.success(data.message));
      } else if (data.error === true) {
        Swal.fire(alertOptions.error(data.message));
      }
    } catch (error) {
      handleError(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="input-area" data-aos="fade-up">
        <div className="flex  flex-col items-center gap-4 mb-5">
          <Fileinput
            name={'cnicfront'}
            placeholder="Select the CNIC Front."
            label="CNIC Front"
            onChange={(e) => setCnicFront(e.target.files[0])}
            preview
            className="w-full"
            selectedFile={cnicFront}
          />
          {images.front && !cnicFront && <img src={images.front} alt="" className="w-full md:w-[40%]" />}
        </div>
        <div className="flex  flex-col items-center gap-4 mb-5">
          <Fileinput name={'cnicback'} placeholder="Select the CNIC Back." label="CNIC Back" onChange={(e) => setCnicBack(e.target.files[0])} preview selectedFile={cnicBack} />
          {images.back && !cnicBack && <img src={images.back} alt="" className="w-full md:w-[40%]" />}
        </div>
      </div>
      <div className="signin-area mb-3.5">
        <div className="flex justify-end">
          <button type="button" className={'btn btn-primary'} disabled={isSubmitting} onClick={handleSubmit}>
            <span>{'Update'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Attachments;
