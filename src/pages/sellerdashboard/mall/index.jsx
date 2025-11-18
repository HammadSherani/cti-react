import { useSelector } from 'react-redux';
import Card from '../../../components/ui/Card';
import Textinput from '../../../components/ui/Textinput';
import Textarea from '../../../components/ui/Textarea';
import Fileinput from '../../../components/ui/Fileinput';
import FileDropzone from '../../../components/ui/ReactDropzone/FileDropzone';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import axios from 'axios';
import { deleteMallProductBanner, getMallInfo, insertMallInfo, insertMallProductBanner } from '../../../constant/apiRoutes';
import { handleError } from '../../../utils/function';
import Swal from 'sweetalert2';
import SweetAlert from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import { Icon } from '@iconify/react/dist/iconify.js';
import MallProductsTable from '../../../components/sellerpartials/Table/mallProductTable';
import { Navigate } from 'react-router-dom';
import MapModal from '../../../components/websitePartials/mapModal';
import FormLoader from '../../../components/FormLoader';

const mallSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email().required('Email is required'),
  address: yup.string().required('Address is required'),
  about: yup.string().required('About is required'),
  phone: yup.number().required('About is required'),
  longitude: yup.number().typeError('longitude Must be a Number').required('Property longitude is required'),
  latitude: yup.number().typeError('latitude Must be a Number').required('Property latitude is required'),
});

function Mall() {
  const alertOptions = new AlertOptions();
  const [productBanners, setProductBanners] = useState([]);
  const [error, setError] = useState([]);
  const [productBanner, setProductBanner] = useState({
    image: '',
    url: '',
  });
  const [mallImage, setMallImage] = useState(null);
  const [active, setActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    user: { hasMall },
    token,
  } = useSelector((state) => state.auth);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm({ resolver: yupResolver(mallSchema), mode: 'onSubmit' });

  useEffect(() => {
    const controller = new AbortController();
    const getMall = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(getMallInfo, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          reset(data.mall);
          setProductBanners(JSON.parse(data?.mall?.banner) || []);
          setMallImage(data?.mall?.card);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    if (token && hasMall) {
      getMall();
    }
    return () => controller.abort();
  }, []);

  if (hasMall === 0) {
    return <Navigate to={'request'} />;
  }

  async function onSubmit(data) {
    const body = { ...data };
    if (typeof mallImage === 'object') {
      body.card = mallImage;
    } else {
      delete body.card;
    }
    try {
      const { data: res } = await axios.postForm(insertMallInfo, body, { headers: { Authorization: token } });
      Swal.fire(alertOptions.success(res.message));
    } catch (error) {
      handleError(error);
    }
  }

  const handleProductBanner = () => {
    setProductBanners((prev) => {
      const newState = [...prev, productBanner];
      return newState;
    });
    setProductBanner((prev) => ({ ...prev, image: '', url: '' }));
  };

  const submitProductBanners = async () => {
    const newProductBanners = productBanners.filter((banner) => typeof banner.image !== 'string');
    try {
      const { data } = await axios.postForm(insertMallProductBanner, { banners: newProductBanners }, { headers: { Authorization: token } });
      if (data.error === false) {
        Swal.fire(alertOptions.success(data.message));
      } else {
        Swal.fire(alertOptions.error(data.message));
      }
    } catch (error) {
      handleError(error);
    }
  };
  const handleDelete = async (file) => {
    try {
      if (typeof file === 'object') {
        setProductBanners((prev) => {
          const newState = prev.filter((item) => item?.image?.name !== file?.name);
          return newState;
        });
        return;
      }
      setProductBanners((prev) => {
        const newState = prev.filter((item) => item?.image !== file);
        return newState;
      });
      const { data } = await axios.post(deleteMallProductBanner, { banner: file }, { headers: { Authorization: token } });
      if (data.error === false) {
        Swal.fire(alertOptions.success(data.message));
      } else {
        Swal.fire(alertOptions.error(data.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleGetLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(function (position) {
        setValue('longitude', position.coords.longitude);
        setValue('latitude', position.coords.latitude);
      });
    } else {
      SweetAlert.fire(AlertOptions.error('Geolocation is not available in your browser.'));
    }
  };

  const handlePosition = ({ lat, lng }) => {
    setValue('latitude', lat);
    setValue('longitude', lng);
    setActive(false);
  };

  return (
    <>
      {isLoading ? (
        <FormLoader />
      ) : (
        <>
          <Card noborder title={'Mall'}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 w-full">
              <div>
                <Fileinput label="Mall Image" onChange={(e) => setMallImage(e.target.files[0])} preview selectedFile={typeof mallImage === 'object' ? mallImage : null} />
                {typeof mallImage === 'string' && (
                  <div className="w-[200px] h-[200px] mx-auto mt-6">
                    <img src={mallImage} alt="mall card image" />
                  </div>
                )}
              </div>
              <div className="flex items-center w-full gap-4 flex-wrap">
                <Textinput label={'Mall Name'} name={'name'} register={register} error={errors.name} placeholder="Enter Your Mall Name" mainClassName="flex-grow" />
                <Textinput label={'Mall Email'} name={'email'} register={register} error={errors.email} placeholder="Enter Your Mall Email" mainClassName="flex-grow" />
              </div>
              <div className="flex items-center w-full gap-4 flex-wrap">
                <Textinput label={'Mall Phone'} name={'phone'} register={register} error={errors.phone} placeholder="Enter Your Mall Phone#" mainClassName="flex-grow" />
                <Textinput label={'Mall Address'} name={'address'} register={register} error={errors.address} placeholder="Enter Your Mall Address" mainClassName="flex-grow" />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-grow">
                  <Textinput
                    name={'longitude'}
                    type={'number'}
                    register={register}
                    label={'longitude'}
                    error={errors.longitude}
                    placeholder="Enter Your Property longitude"
                    step="0.0000001"
                  />
                </div>
                <div className="flex-grow">
                  <Textinput
                    name={'latitude'}
                    type={'number'}
                    register={register}
                    label={'latitude'}
                    error={errors.latitude}
                    placeholder="Enter Your Property latitude"
                    step="0.0000001"
                  />
                </div>
                <div className="flex self-end items-center gap-2">
                  <button className="btn btn-primary flex-1" type="button" onClick={handleGetLocation}>
                    Current Location
                  </button>
                  <button type="button" className="btn btn-primary flex-1" onClick={() => setActive(true)}>
                    Find in Map
                  </button>
                </div>
              </div>
              <div className="w-full">
                <Textarea label={'About'} placeholder={'Enter Some Info About Your Mall'} name={'about'} register={register} error={errors.about} row={5} />
              </div>
              <div className="w-full flex justify-end pt-2">
                <button className="btn btn-primary" disabled={isSubmitting}>
                  Save Changes
                </button>
              </div>
            </form>
            <hr className="my-16" />
            {/* Product Banners */}
            <div className="space-y-4">
              <label htmlFor="banners">Product Banners</label>
              {productBanner.image && (
                <div className="h-96 w-max">
                  <img src={URL.createObjectURL(productBanner.image)} alt="uploaded banner" className="w-full h-full" />
                </div>
              )}
              <FileDropzone setFile={setProductBanner} name={'image'} setError={setError} />
              {error && <p>{error}</p>}
              <Textinput
                label={'Product Banner URL'}
                placeholder="Enter your product banner url"
                type={'url'}
                value={productBanner.url}
                onChange={(e) => setProductBanner((prev) => ({ ...prev, url: e.target.value }))}
              />
              <div className="flex w-full justify-end">
                <button className="btn btn-primary" onClick={handleProductBanner}>
                  Add Banner
                </button>
              </div>
              <div className="flex gap-4 flex-wrap">
                {productBanners?.length > 0 &&
                  productBanners.map((item, index) => (
                    <div key={index} className="w-72 h-max relative">
                      <img
                        src={typeof item.image === 'string' ? `http://192.168.100.128:2000/storage/uploads/mall/banners/${item.image}` : URL.createObjectURL(item?.image)}
                        alt="banner"
                        className="w-full h-full"
                      />
                      <button
                        type="button"
                        className="h-8 w-7 absolute bg-red-500 right-4 top-4 rounded-lg flex justify-center items-center"
                        onClick={() => handleDelete(item.image)}
                      >
                        <Icon icon={'gg:trash'} color="white" />
                      </button>
                    </div>
                  ))}
              </div>
              {productBanners.length > 0 && (
                <div className="w-full flex justify-end pt-2">
                  <button onClick={submitProductBanners} className="btn btn-primary">
                    Submit
                  </button>
                </div>
              )}
            </div>
            {/* Product Banners End */}
            <div className="mt-10">
              <MallProductsTable />
            </div>
          </Card>
          <MapModal active={active} handleClose={() => setActive(false)} handlePosition={handlePosition} />
        </>
      )}
    </>
  );
}

export default Mall;
