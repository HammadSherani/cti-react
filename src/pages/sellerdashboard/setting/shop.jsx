import Textinput from '../../../components/ui/Textinput';
import Fileinput from '../../../components/ui/Fileinput';
import TextArea from '../../../components/ui/Textarea';
import { useState, useEffect } from 'react';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import axios from 'axios';
import { getSellerProfile, updateSellerShop } from '@/constant/apiRoutes';
import { useSelector } from 'react-redux';
import { handleError } from '@/utils/function';
import PhoneInput from 'react-phone-input-2';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const shopSchema = yup.object({
  shopName: yup.string().required('Shop Name is Required'),
  shopEmail: yup.string().email().required('Shop Email is Required'),
  shopPhone: yup.string().required('Shop Phone is Required'),
  shopAddress: yup.string(),
  description: yup.string(),
  ntn: yup.number().typeError('NTN Should be a Number').required('NTN is Required'),
  stn: yup.number().typeError('STN Should be a Number').required('STN is Required'),
});
const Shop = () => {
  const auth = useSelector((state) => state.auth);
  const img = new Image();
  const [logo, setLogo] = useState(null);
  const [banner, setBanner] = useState(null);
  const alertOptions = new AlertOptions();
  const [images, setImages] = useState({
    logo: null,
    banner: null,
  });
  const [logoError, setLogoError] = useState(null);
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
    control,
  } = useForm({ resolver: yupResolver(shopSchema), mode: 'all' });

  const getData = async () => {
    try {
      const { data } = await axios.get(getSellerProfile, {
        headers: { Authorization: auth.token },
      });
      if (data.error === false) {
        reset(data.profile.shop);
        setImages((prev) => ({
          ...prev,
          logo: data.profile.shop.logo,
          banner: data.profile.shop.banner,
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
  const onSubmit = async (data) => {
    try {
      const { data: res } = await axios.post(
        updateSellerShop,
        { ...data, banner, logo },
        {
          headers: {
            Authorization: auth.token,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
      } else if (res.error === true) {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  img.onload = function () {
    if (img.naturalHeight !== 200 && img.naturalWidth !== 200) {
      setLogoError('Please upload a 200x200 image');
    } else {
      setLogoError(null);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full p-2 sm:p-4 ">
      <div className="input-area" data-aos="fade-up">
        <div className="input-area" data-aos="fade-up">
          <div className="input-item mb-5">
            <Textinput placeholder="Enter Your Shop Name" label="Shop Name" type="text" name={'shopName'} register={register} error={errors.shopName} />
          </div>
          <div className="flex flex-col md:flex-row gap-2">
            <div className="input-item mb-5 flex-1">
              <Textinput placeholder="Enter Your Bussiness Email" label="Bussiness Email" type="text" name={'shopEmail'} register={register} error={errors.shopEmail} />
            </div>
            <div className="input-item mb-5 flex-1">
              <label className="form-label">Shop Phone #</label>
              <Controller
                name="shopPhone"
                control={control}
                render={({ field: { ref, ...field } }) => (
                  <PhoneInput
                    inputProps={{
                      ref,
                      name: 'shopPhone',
                      id: 'shopPhone',
                      required: true,
                      type: 'text',
                    }}
                    {...field}
                    countrySelectProps={{
                      showFlags: true,
                    }}
                    inputClass="!w-full"
                    // onChange={(value) => setValue("phone", value)}
                    country={'pk'}
                    placeholder="Enter phone number..."
                    enableSearch
                    preferredCountries={['pk', 'ae']}
                    // isValid={(value, country) => {
                    //   if (value.match(/12345/)) {
                    //     return "Invalid value: " + value + ", " + country.name;
                    //   } else if (value.match(/1234/)) {
                    //     return false;
                    //   } else {
                    //     return true;
                    //   }
                    // }}
                  />
                )}
              />
              {errors.phone && <div className={` mt-2 text-danger-500 block text-sm`}>{errors.phone.message}</div>}
            </div>
          </div>

          <div className="input-item mb-5  ">
            <Textinput placeholder="Enter Your Bussiness Address" label="Bussiness Address" type="text" name={'shopAddress'} register={register} error={errors.shopAddress} />
          </div>
          <div className="input-item mb-5  ">
            <TextArea placeholder="Enter Your Bussiness Description" label="Description" type="text" name={'description'} register={register} error={errors.description} />
          </div>

          <div className="flex flex-col md:flex-row gap-2">
            <div className="input-item mb-5 flex-1 ">
              <Textinput placeholder="Enter Your NTN Number" label="National Tax Number " type="number" name={'ntn'} register={register} error={errors.ntn} min={'0'} />
            </div>
            <div className="input-item mb-5 flex-1">
              <Textinput placeholder="Confirm Your STN Number" label="Sales Tax Number" type="number" name={'stn'} register={register} error={errors.stn} />
            </div>
          </div>
          <div className="input-item mb-5">
            <label htmlFor="logo" className="form-label">
              Logo
            </label>
            <Fileinput
              placeholder="Add Your Store Logo"
              label="Logo"
              name={'logo'}
              id={'logo'}
              preview={true}
              selectedFile={logo}
              onChange={(e) => {
                setLogo(e.target.files[0]);
                img.src = URL.createObjectURL(e.target.files[0]);
              }}
              accept="image/*"
            />
            {!logo && images.logo && (
              <div className="w-[200px] h-[200px] mx-auto mt-6  ">
                <img src={images.logo} className="w-full  h-full block rounded object-contain border p-2  border-slate-200" alt={'shop logo'} />
              </div>
            )}
            <span className="text-warning-500 mt-2">Please Upload a 200 x 200 image</span>
            {/* {logoError && <p className="text-red-500">{logoError}</p>} */}
          </div>
          <div className="input-item mb-5  ">
            <label htmlFor="banner" className="form-label">
              Banner
            </label>
            <Fileinput
              placeholder="Add Your Store Banner"
              label="banner"
              name={'banner'}
              id={'banner'}
              preview={true}
              selectedFile={banner}
              onChange={(e) => setBanner(e.target.files[0])}
              accept="image/*"
            />
            {images.banner && !banner && (
              <div className="w-[200px] h-[200px] mx-auto mt-6  ">
                <img src={images.banner} className="w-full  h-full block rounded object-contain border p-2  border-slate-200" alt={'shop banner'} />
              </div>
            )}
          </div>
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
  );
};

export default Shop;
