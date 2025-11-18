import Textinput from '../../../components/ui/Textinput';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import axios from 'axios';
import { getUserProfile, updateUserProfile } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setAuth } from '../../../store/auth/store';
import { useNavigate } from 'react-router-dom';
import { websiteRoutes } from '../../../constant/routes';
import NoProfile from '../../../assets/images/avatar/NoProfile.png';
import { Icon } from '@iconify/react';
import FormLoader from '../../../components/FormLoader';
import { handleError } from '@/utils/function';
import PhoneInput from 'react-phone-input-2';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const schema = yup.object({
  firstName: yup.string().required('First Name is Requied'),
  lastName: yup.string().required('Last Name is Requied'),
  email: yup.string().email().required('Email is Required'),
  phone: yup.string(),
});
const Personal = () => {
  const auth = useSelector((state) => state.auth);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [images, setImages] = useState({ profile: null });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inputRef = useRef();
  const alertOptions = new AlertOptions();
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
    control,
  } = useForm({ resolver: yupResolver(schema), mode: 'all' });

  useEffect(() => {
    const controller = new AbortController();

    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(getUserProfile, {
          headers: { Authorization: auth.token },
          signal: controller.signal,
        });
        if (data.error === false) {
          reset({
            firstName: data?.profile.firstName,
            lastName: data?.profile.lastName,
            email: data?.profile.email,
            phone: data?.profile.phone,
          });
          setImages((prev) => ({
            ...prev,
            profile: data?.profile?.profile,
          }));
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    if (auth.token) getData();

    return () => controller.abort();
  }, [auth.token, reset]);

  const onSubmit = async (data) => {
    try {
      data.profile = profile ? profile : images?.profile;
      const { data: res } = await axios.post(
        updateUserProfile,
        { ...data },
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
          dispatch(
            setAuth({
              ...auth,
              user: { ...auth.user, ...data },
            }),
          );
        } else if (res.verified === false) {
          Swal.fire(alertOptions.success(res.message));
          //   Swal.fire(alertOptions.warn('Verify Email'));
          dispatch(setAuth({ token: null, userType: null, user: null }));
          navigate(websiteRoutes.userLogin);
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
        <form onSubmit={handleSubmit(onSubmit)} className="w-full px-2 md:p-4 ">
          <div className="input-area">
            <div className="relative mb-5">
              <div
                className="absolute bg-gray-100 xs:h-8 w-5 h-5 xs:w-8 rounded-full bottom-0 left-8 xs:left-[70px] grid place-items-center cursor-pointer"
                onClick={() => inputRef.current.click()}
              >
                <Icon icon={'bx:edit'} />
                <input type="file" ref={inputRef} hidden onChange={(e) => setProfile(e.target.files[0])} accept="image/*" />
              </div>
              <div className="h-[50px] xs:h-[100px] w-[50px] xs:w-[100px] ">
                <img src={profile ? URL.createObjectURL(profile) : images.profile ? images.profile : NoProfile} alt="Profile" className="h-full w-full object-cover rounded-full" />
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-2">
              <div className="input-item mb-3 md:mb-5 flex-1">
                <Textinput placeholder="Enter Your First Name" label="First Name" type="text" name={'firstName'} register={register} error={errors.firstName} />
              </div>
              <div className="input-item mb-3 md:mb-5 flex-1">
                <Textinput placeholder="Enter Your Last Name" label="Last Name" type="text" name={'lastName'} register={register} error={errors.lastName} />
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-2">
              <div className="input-item mb-3 md:mb-5 flex-1">
                <Textinput placeholder="Enter Your Email" label="Email" type="text" name={'email'} register={register} error={errors.email} />
              </div>
              <div className="input-item mb-3 md:mb-5 flex-1">
                <label className="form-label">Shop Phone #</label>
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

            <div className="signin-area mb-3.5">
              <div className="flex justify-end">
                <button type="submit" className={'btn btn-primary py-2 px-4'} disabled={isSubmitting}>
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
