import { getCity, getResellerProfile, getState, updateRestaurantDetails } from '../../../constant/apiRoutes';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import Textinput from '../../../components/ui/Textinput';
import Textarea from '../../../components/ui/Textarea';
import Select from '../../../components/ui/Select';
import FormLoader from '../../../components/FormLoader';
import { handleError } from '@/utils/function';
import PhoneInput from 'react-phone-input-2';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import SweetAlert from 'sweetalert2';
import MapModal from '../../../components/websitePartials/mapModal';
import Fileinput from '../../../components/ui/Fileinput';

const schema = yup.object({
  restaurantName: yup.string().required('First Name is Requied'),
  restaurantEmail: yup.string().email().required('Email is Required'),
  restaurantPhone: yup.string().required('Phone Number is Required'),
  countryId: yup.string().required('Country Is Required'),
  stateId: yup.string().required('State Is Required'),
  cityId: yup.string().required('City Is Required'),
  restaurantAddress: yup.string().required('Address Is Required'),
  ntn: yup.number().typeError('NTN Should be a Number').optional(),
  stn: yup.number().typeError('STN Should be a Number').optional(),
  longitude: yup.number().typeError('longitude Must be a Number').required('Property longitude is required'),
  latitude: yup.number().typeError('latitude Must be a Number').required('Property latitude is required'),
  about: yup.string().required('About is Required'),
  overview: yup.string().required('Overview is Required'),
});

const Restaurant = () => {
  const auth = useSelector((state) => state.auth);
  const { options } = useSelector((state) => state.country);
  const [isLoading, setIsLoading] = useState(true);
  const [state, setState] = useState([]);
  const [city, setCity] = useState([]);
  const [restaurantImages, setRestaurantImages] = useState(null);
  const [active, setActive] = useState(false);

  const [images, setImages] = useState({
    banner: null,
    logo: null,
  });
  const alertOptions = new AlertOptions();
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
    control,
    watch,
    setValue,
  } = useForm({ resolver: yupResolver(schema), mode: 'all' });
  const [countryId, stateId] = watch(['countryId', 'stateId']);

  const getData = async () => {
    try {
      setIsLoading(true);
      const { data } = await axios.get(getResellerProfile, {
        headers: { Authorization: auth.token },
      });
      if (data.error === false) {
        const values = data?.profile;
        const [stateRes, cityRes] = await Promise.all([axios.post(getState, { countryId: values.countryId }), axios.post(getCity, { stateId: values.stateId })]);
        let states = stateRes?.data?.state ?? [];
        setState(states);
        let cities = cityRes?.data?.city ?? [];
        setCity(cities);
        reset({
          restaurantName: values?.restaurantName,
          restaurantEmail: values?.restaurantEmail,
          restaurantPhone: values?.restaurantPhone,
          countryId: values?.countryId,
          stateId: values?.stateId,
          cityId: values?.cityId,
          restaurantAddress: values?.restaurantAddress,
          ntn: values?.ntn,
          stn: values?.stn,
          longitude: values?.longitude,
          latitude: values?.latitude,
        });
        setRestaurantImages((prev) => ({
          ...prev,
          banner: values.banner,
          logo: values.logo,
        }));
      }
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (countryId) {
      axios.post(getState, { countryId }).then((res) => setState(res?.data?.state));
    }
  }, [countryId]);

  useEffect(() => {
    if (stateId) {
      axios.post(getCity, { stateId }).then((res) => setCity(res?.data?.city));
    }
  }, [stateId]);

  const onSubmit = async (data) => {
    try {
      const { data: res } = await axios.post(
        updateRestaurantDetails,
        { ...data, ...images },
        {
          headers: {
            Authorization: auth.token,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      if (res.error === false) {
        // if (res.verified === true) {
        Swal.fire(alertOptions.success(res.message));
        // } else if (res.verified === false) {
        //   Swal.fire(alertOptions.success(res.message));
        //   dispatch(setAuth({ token: null, userType: null, user: null }));
        //   navigate(websiteRoutes.sellerLogin);
        // }
      } else if (res.error === true) {
        Swal.fire(alertOptions.error(res.message));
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
          <form onSubmit={handleSubmit(onSubmit)} className="w-full p-2 md:p-4 ">
            <div className="w-full mb-4 space-y-3">
              <Fileinput
                name={'banner'}
                selectedFile={images?.banner}
                onChange={(e) => setImages((prev) => ({ ...prev, banner: e.target.files[0] }))}
                placeholder="Select Your Restaurant Banner"
                label="Restaurant Banner"
              />
              {images?.banner && (
                <div className="w-full">
                  <img src={URL.createObjectURL(images?.banner)} alt="restaurant banner" />
                </div>
              )}
              {!images?.banner && restaurantImages?.banner && (
                <div className="w-full">
                  <img src={restaurantImages?.banner} alt="restaurant banner" />
                </div>
              )}
            </div>
            <div className="w-full mb-4 space-y-3">
              <Fileinput
                name={'logo'}
                onChange={(e) => setImages((prev) => ({ ...prev, logo: e.target.files[0] }))}
                selectedFile={images.logo}
                placeholder="Select Your Restaurant Logo"
                label="Restaurant Logo"
                preview
              />
              {!images?.logo && restaurantImages?.logo && (
                <div className="w-[200px] h-[200px] mx-auto">
                  <img src={restaurantImages?.logo} alt="restaurant logo" />
                </div>
              )}{' '}
            </div>
            <div className="input-area">
              {/* <div className="relative mb-5">
                <div className="absolute bg-gray-100 h-8 w-8 rounded-full bottom-0 left-[70px] grid place-items-center cursor-pointer" onClick={() => inputRef.current.click()}>
                  <Icon icon={'bx:edit'} />
                  <input type="file" ref={inputRef} hidden onChange={(e) => setProfile(e.target.files[0])} accept="image/*" />
                </div>
                <div className="h-[100px] w-[100px] ">
                  <img
                    src={profile ? URL.createObjectURL(profile) : images.profile ? `${resellerProfileRoute}/${images.profile}` : NoProfile}
                    alt="Profile"
                    className="h-full w-full object-cover rounded-full"
                  />
                </div>
              </div> */}
              <div className="flex flex-col md:flex-row md:gap-4">
                <div className="input-item mb-5 flex-1">
                  <Textinput
                    placeholder="Enter Your Restaurant Name"
                    label="Restaurant Name"
                    type="text"
                    name={'restaurantName'}
                    register={register}
                    error={errors.restaurantName}
                  />
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:gap-4">
                <div className="input-item mb-5 flex-1">
                  <Textinput
                    placeholder="Enter Your Restaurant Email"
                    label="Restaurant Email"
                    type="text"
                    name={'restaurantEmail'}
                    register={register}
                    error={errors.restaurantEmail}
                  />
                </div>
                <div className="input-item mb-5 flex-1">
                  <label className="form-label">Restaurant Phone #</label>
                  <Controller
                    name="restaurantPhone"
                    control={control}
                    render={({ field: { ref, ...field } }) => (
                      <PhoneInput
                        inputProps={{
                          ref,
                          name: 'restaurantPhone',
                          id: 'restaurantPhone',
                          required: true,
                          type: 'text',
                        }}
                        {...field}
                        countrySelectProps={{
                          showFlags: true,
                        }}
                        inputClass="!w-full"
                        country={'pk'}
                        placeholder="Enter phone number..."
                        enableSearch
                        preferredCountries={['pk', 'ae']}
                      />
                    )}
                  />
                  {errors.phone && <div className={` mt-2 text-danger-500 block text-sm`}>{errors.phone.message}</div>}
                </div>
              </div>
              <div className="mb-5">
                <Select label="Country" name={'countryId'} register={register} error={errors.countryId} options={options} />
              </div>
              <div className="flex flex-col md:flex-row md:gap-4">
                <div className="mb-5 flex-1">
                  <Select label="State" name={'stateId'} register={register} error={errors.stateId} options={state} />
                </div>{' '}
                <div className="mb-5 flex-1">
                  <Select label="City" name={'cityId'} register={register} error={errors.cityId} options={city} />
                </div>
              </div>
              <div className="input-item mb-5  ">
                <Textinput
                  placeholder="Enter Your Restaurant Address"
                  label="Restaurant Address"
                  type="text"
                  name={'restaurantAddress'}
                  register={register}
                  error={errors.restaurantAddress}
                />
              </div>
              <div className="flex flex-col md:flex-row gap-2">
                <div className="input-item mb-5 flex-1">
                  <Textinput placeholder="Enter Your NTN Number" label="National Tax Number " type="number" name={'ntn'} register={register} error={errors.ntn} min={'0'} />
                </div>
                <div className="input-item mb-5 flex-1">
                  <Textinput placeholder="Confirm Your STN Number" label="Sales Tax Number" type="number" name={'stn'} register={register} error={errors.stn} />
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-2">
                <div className="input-item mb-5 flex-1">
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
                <div className="input-item mb-5 flex-1">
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
              </div>
              <div className="flex flex-col justify-end">
                <div className="flex gap-2">
                  <button className="btn btn-primary flex-1" type="button" onClick={handleGetLocation}>
                    Current Location
                  </button>
                  <button type="button" className="btn btn-primary flex-1" onClick={() => setActive(true)}>
                    Find in Map
                  </button>
                </div>
              </div>{' '}
              <div className="input-item mb-5 my-3 ">
                <Textarea placeholder="Enter Your About..." label="About" name={'about'} register={register} error={errors.about} />
              </div>
              <div className="input-item mb-5 my-3 ">
                <Textarea placeholder="Enter Your Restaurant Overview..." label="Overview" name={'overview'} register={register} error={errors.overview} />
              </div>
              <div className="signin-area mb-3.5">
                <div className="flex justify-end">
                  <button type="submit" className={'btn btn-primary'} disabled={isSubmitting}>
                    <span>{'Update'}</span>
                  </button>
                </div>
              </div>
            </div>
          </form>
          <MapModal active={active} handleClose={() => setActive(false)} handlePosition={handlePosition} />
        </>
      )}
    </>
  );
};

export default Restaurant;
