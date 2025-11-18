import { useCallback, useEffect, useState } from 'react';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import FormLoader from '../../../components/FormLoader';
import { useForm } from 'react-hook-form';
import Select from '../../../components/ui/Select';
import Textinput from '../../../components/ui/Textinput';
import axios from 'axios';
import { getCity as cityApi, getState as stateApi, getUserProfile, updateUserShipment } from '../../../constant/apiRoutes';
import { useDispatch, useSelector } from 'react-redux';
import { handleError } from '../../../utils/function';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import { setAuth } from '../../../store/auth/store';

const schema = yup.object({
  countryId: yup.string().required('Country Name is Requied'),
  stateId: yup.string().required('State Name is Requied'),
  cityId: yup.string().required('City is Required'),
  address: yup.string().required('Address is Required'),
});
const Shipping = () => {
  const { auth } = useSelector((state) => state);
  const { options: country } = useSelector((state) => state.country);
  const dispatch = useDispatch();

  const [city, setCity] = useState([]);
  const [state, setState] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const alertOptions = new AlertOptions();
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
    watch,
  } = useForm({ resolver: yupResolver(schema), mode: 'all' });

  const countryId = watch('countryId');
  const stateId = watch('stateId');

  const getState = useCallback(async (countryId, signal) => {
    try {
      const { data } = await axios.post(stateApi, { countryId }, { signal });
      setState(data?.state);
    } catch (error) {
      handleError(error);
    }
  }, []);

  const getCity = useCallback(async (stateId, signal) => {
    try {
      const { data } = await axios.post(cityApi, { stateId }, { signal });
      setCity(data?.city);
    } catch (error) {
      handleError(error);
    }
  }, []);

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
          const profile = data?.profile;
          await Promise.all([getState(profile.countryId, controller.signal), getCity(profile.stateId, controller.signal)]);
          reset({ address: profile?.address || '', cityId: profile?.cityId || '', stateId: profile?.stateId || '', countryId: profile?.countryId || '' });
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();

    return () => controller.abort();
  }, [auth.token, reset, getState, getCity]);

  useEffect(() => {
    const controller = new AbortController();
    if (countryId !== '') {
      getState(countryId, controller.signal);
      // setCity([]);
    }
    return () => controller.abort();
  }, [countryId, getState]);

  useEffect(() => {
    const controller = new AbortController();
    if (stateId !== '') {
      getCity(stateId, controller.signal);
    }
    return () => controller.abort();
  }, [stateId, getCity]);

  const onSubmit = async (data) => {
    try {
      const { data: res } = await axios.post(updateUserShipment, data, { headers: { Authorization: auth.token } });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
        dispatch(setAuth({ ...auth, user: { ...auth.user, ...data } }));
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
            <div className="flex flex-col md:flex-row gap-2">
              <div className="input-item mb-3 md:mb-5 flex-1">
                <Select
                  placeholder="Select Your Country"
                  label="Country"
                  name={'countryId'}
                  register={register}
                  error={errors.countryId}
                  options={country}
                  disabled={country.length === 0}
                />
              </div>
              <div className="input-item mb-3 md:mb-5 flex-1">
                <Select placeholder="Select Your State" label="State" name={'stateId'} register={register} error={errors.stateId} options={state} disabled={state?.length === 0} />
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-2">
              <div className="input-item mb-3 md:mb-5 flex-1">
                <Select placeholder="Select Your City" label="City" name={'cityId'} register={register} error={errors.cityId} options={city} disabled={city?.length === 0} />
              </div>
              <div className="input-item mb-3 md:mb-5 flex-1">
                <Textinput placeholder="Enter Your Address" label="Address" type="text" name={'address'} register={register} error={errors.address} />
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

export default Shipping;
