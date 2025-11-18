import { getResellerProfile, updateResellerPersonal } from '../../../constant/apiRoutes';
import { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import * as yup from 'yup';
import { websiteRoutes } from '../../../constant/routes';
import { useNavigate } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import { setAuth } from '../../../store/auth/store';
import { Icon } from '@iconify/react';
import Textinput from '../../../components/ui/Textinput';
import Textarea from '../../../components/ui/Textarea';
import NoProfile from '../../../assets/images/avatar/NoProfile.png';
import FormLoader from '../../../components/FormLoader';
import { handleError } from '@/utils/function';
import PhoneInput from 'react-phone-input-2';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import { InputMask } from 'primereact/inputmask';

const schema = yup.object({
  firstName: yup.string().required('First Name is Requied'),
  lastName: yup.string().required('Last Name is Requied'),
  email: yup.string().email().required('Email is Required'),
  phone: yup.string().required('Phone Number is Required'),
  address: yup.string().required('Address Is Required'),
  nic: yup.string().required('Nic Number is Required').length(15, 'Cnic Must be 13 Characters'),
  about: yup.string().required('About is Required'),
});

const Personal = () => {
  const auth = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [images, setImages] = useState({
    profile: null,
  });
  const inputRef = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const alertOptions = new AlertOptions();
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
    control,
  } = useForm({ resolver: yupResolver(schema), mode: 'all' });

  const getData = async () => {
    try {
      setIsLoading(true);
      const { data } = await axios.get(getResellerProfile, {
        headers: { Authorization: auth.token },
      });
      if (data.error === false) {
        const values = data?.profile;
        reset({
          firstName: values.firstName,
          lastName: values?.lastName,
          address: values?.address,
          email: values?.email,
          nic: values?.nic,
          phone: values?.phone,
        });
        setImages((prev) => ({
          ...prev,
          profile: values.profile,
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

  const onSubmit = async (data) => {
    try {
      const { data: res } = await axios.post(
        updateResellerPersonal,
        { ...data, profile },
        {
          headers: {
            Authorization: auth.token,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      if (res.error === false) {
        if (res.verified === true) {
          Swal.fire(alertOptions.success(res.message));
          // dispatch(setAuth({ ...auth, user: { ...auth.user, ...data, profile: mydata.profile } }));
        } else if (res.verified === false) {
          Swal.fire(alertOptions.success(res.message));
          dispatch(setAuth({ token: null, userType: null, user: null }));
          navigate(websiteRoutes.sellerLogin);
        }
      } else if (res.error === true) {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <>
      {isLoading ? (
        <FormLoader />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full p-2 md:p-4 ">
          <div className="input-area">
            <div className="relative mb-5">
              <div className="absolute bg-gray-100 h-8 w-8 rounded-full bottom-0 left-[70px] grid place-items-center cursor-pointer" onClick={() => inputRef.current.click()}>
                <Icon icon={'bx:edit'} />
                <input type="file" ref={inputRef} hidden onChange={(e) => setProfile(e.target.files[0])} accept="image/*" />
              </div>
              <div className="h-[100px] w-[100px] ">
                <img
                  src={profile ? URL.createObjectURL(profile) : images.profile ? `${images.profile}` : NoProfile}
                  alt="Profile"
                  className="h-full w-full object-cover rounded-full"
                />
              </div>
            </div>
            <div className="flex flex-col md:flex-row md:gap-4">
              <div className="input-item mb-5 flex-1">
                <Textinput placeholder="Enter Your First Name" label="First Name" type="text" name={'firstName'} register={register} error={errors.firstName} />
              </div>
              <div className="input-item mb-5 flex-1">
                <Textinput placeholder="Enter Your Last Name" label="Last Name" type="text" name={'lastName'} register={register} error={errors.lastName} />
              </div>
            </div>
            <div className="flex flex-col md:flex-row md:gap-4">
              <div className="input-item mb-5 flex-1">
                <Textinput placeholder="Enter Your Email" label="Email" type="text" name={'email'} register={register} error={errors.email} />
              </div>
              <div className="input-item mb-5 flex-1">
                <label className="form-label">Phone #</label>
                <Controller
                  name="phone"
                  control={control}
                  render={({ field: { ref, ...field } }) => (
                    <PhoneInput
                      inputProps={{
                        ref,
                        name: 'phone',
                        id: 'phone',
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
              <Textinput placeholder="Enter Your Address" label="Address" type="text" name={'address'} register={register} error={errors.address} />
            </div>
            {/* <div className="input-item mb-5  ">
              <Textinput
                placeholder="Enter Your Cnic Number"
                label="National Identification Number"
                type="number"
                classLabel="truncate mb-2"
                name={'nic'}
                register={register}
                error={errors.nic}
              />
            </div> */}
            <div className="input-item mb-5 fromGroup">
              <label htmlFor="nic" className="block form-label">
                National Identification Number
              </label>
              <Controller
                name="nic"
                control={control}
                render={({ field }) => <InputMask {...field} id="nic" placeholder="Enter Your Cnic Number" mask="99999-9999999-9" className="form-control py-2" />}
              />
              {errors.nic && <div className={` mt-2 text-danger-500 block text-sm`}>{errors.nic.message}</div>}
            </div>{' '}
            <div className="input-item mb-5  ">
              <Textarea placeholder="Enter Your About..." label="About" name={'about'} register={register} error={errors.about} />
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
      )}
    </>
  );
};

export default Personal;
