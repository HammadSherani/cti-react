import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Textinput from '../../../components/ui/Textinput';
import Select from '../../../components/ui/Select';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { getCity, getStates, handleError, priceFormater } from '../../../utils/function';
import { useSelector } from 'react-redux';
import { getCart, insertOrder } from '../../../constant/apiRoutes';
import Loading from '../../../components/Loading';
import { RadioButton } from 'primereact/radiobutton';
import { useLocation, useNavigate } from 'react-router-dom';
import { websiteRoutes } from '../../../constant/routes';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import PhoneInput from 'react-phone-input-2';

const schema = yup.object({
  firstName: yup.string().required('First Name is Required'),
  lastName: yup.string().required('Last Name is Required'),
  email: yup.string().email().required('Email is Required'),
  phone: yup.string().required('Phone Number is Required'),
  address: yup.string().required('Address is Required'),
  cityId: yup.string().required('City is Required'),
  stateId: yup.string().required('State is Required'),
  countryId: yup.string().required('Country is Required'),
  // paymentMethod: yup.string().default('1'),
});

const Checkout = () => {
  const navigate = useNavigate();
  const {
    state: { contentType },
  } = useLocation();
  const { token, user } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(true);
  // const [country, setCountry] = useState([]);
  const [state, setState] = useState([]);
  const [city, setCity] = useState([]);
  const { options: country } = useSelector((state) => state.country);
  const [data, setData] = useState({});
  const alertOptions = new AlertOptions();
  const {
    handleSubmit,
    formState: { errors },
    register,
    setValue,
    reset,
    control,
    watch,
  } = useForm({ resolver: yupResolver(schema), mode: 'onSubmit' });

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.post(getCart, { contentType }, { headers: { Authorization: token } });
        if (data.error === false) {
          if (user?.countryId) {
            const [state, city] = await Promise.all([getStates(user?.countryId), getCity(user?.stateId)]);
            setState(state);
            setCity(city);
            reset(user);
          } else {
            reset({ ...user, countryId: '', stateId: '', cityId: '' });
          }
          setData(data?.data);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, reset]);

  const onSubmit = async (data) => {
    try {
      const { data: res } = await axios.post(insertOrder, { ...data, contentType }, { headers: { Authorization: token } });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
        navigate(`/order/${res.orderId}/invoice`);
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  const countryId = watch('countryId');
  const stateId = watch('stateId');
  // const paymentMethod = watch('paymentMethod');

  useEffect(() => {
    async function handleCountryChange(countryId) {
      const myData = await getStates(countryId);
      setState(myData);
    }
    if (countryId != '0' && !isLoading && state.length === 0) {
      handleCountryChange(countryId);
    }
  }, [countryId, isLoading, state.length]);

  useEffect(() => {
    async function handleStateChange(stateId) {
      const myData = await getCity(stateId);
      setCity(myData);
    }
    if (stateId != '0' && !isLoading && city.length === 0) {
      handleStateChange(stateId);
    }
  }, [stateId, isLoading, city.length]);

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <div className="container my-12">
          <Breadcrumbs currentLink="Checkout" />
          <h1 className="text-lg lg:text-2xl">Shipping Address</h1>
          <div className="grid grid-cols-12 my-4 md:gap-4">
            <form className="col-span-12 lg:col-span-9 bg-white p-5 rounded-md md:mb-0 mb-20" onSubmit={handleSubmit(onSubmit)}>
              <div className="flex flex-col md:flex-row md:gap-4">
                <div className="mb-4 flex-1">
                  <Textinput
                    name="firstName"
                    register={register}
                    placeholder="Enter Your First Name"
                    label={'First Name'}
                    onChange={(e) => setValue('firstName', e.target.value)}
                    error={errors.firstName}
                  />
                </div>
                <div className="mb-4 flex-1">
                  <Textinput
                    name="lastName"
                    register={register}
                    placeholder="Enter Your First Name"
                    label={'Last Name'}
                    onChange={(e) => setValue('lastName', e.target.value)}
                    error={errors.lastName}
                  />
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:gap-4">
                <div className="mb-4 flex-1">
                  <Textinput
                    name="email"
                    register={register}
                    placeholder="Enter Your Email"
                    label={'Email'}
                    onChange={(e) => setValue('email', e.target.value)}
                    error={errors.email}
                  />
                </div>
                <div className="mb-4 flex-1">
                  {/* <Textinput
                    name="phone"
                    register={register}
                    placeholder="Enter Your Phone"
                    label={'Phone'}
                    isMask={true}
                    onChange={(e) => setValue('phone', e.target.value)}
                    options={{
                      phone: true,
                      phoneRegionCode: 'PK',
                    }}
                    error={errors.phone}
                  /> */}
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
                  {errors.phone && <div className={` mt-2 text-danger-500 block text-sm`}>{errors.phone.message}</div>}{' '}
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:gap-4">
                <div className="mb-4 flex-1">
                  <Select
                    name="countryId"
                    register={register}
                    placeholder="Select Your Country"
                    label={'Country'}
                    onChange={(e) => setValue('countryId', e.target.value)}
                    options={country}
                    error={errors.countryId}
                  />
                </div>
                <div className="mb-4 flex-1">
                  <Select
                    name="stateId"
                    register={register}
                    placeholder="Select Your State"
                    label={'State'}
                    onChange={(e) => setValue('stateId', e.target.value)}
                    options={state}
                    error={errors.stateId}
                    disabled={state.length === 0}
                  />
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:gap-4">
                <div className="mb-4 flex-1">
                  <Select
                    name="cityId"
                    register={register}
                    placeholder="Select Your City"
                    label={'City'}
                    onChange={(e) => setValue('cityId', e.target.value)}
                    options={city}
                    error={errors.cityId}
                    disabled={city.length === 0}
                  />
                </div>
                <div className="mb-4 flex-1">
                  <Textinput
                    name="address"
                    register={register}
                    placeholder="Enter Your Address"
                    label={'Address'}
                    onChange={(e) => setValue('address', e.target.value)}
                    error={errors.address}
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <button type="button" className="btn btn-primary md:flex-1 md:w-auto w-full" onClick={() => navigate(websiteRoutes.cart)}>
                  Back To Cart
                </button>
                <button className="btn btn-primary md:flex-1 md:w-auto w-full" type="submit">
                  {'Complete Order'}
                </button>
              </div>
            </form>
            <div className="col-span-12 lg:col-span-3">
              <div className="">
                <h6 className="bg-[#2c2c2c] text-white py-5 px-4 rounded-t-md font-bold">Bill Summary</h6>
                <div className="bg-white">
                  <div className=" py-3 px-4 space-y-4">
                    <div className="flex justify-between border-b border-gray-200 pb-1">
                      <span className="font-semibold text-[14px]">Total</span>
                      <span className="font-semibold text-[14px]">{priceFormater(data?.cartTotal)}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-1">
                      <span className="font-semibold text-[14px]">Shipment Charges</span>
                      <span className="font-semibold text-[14px]">{priceFormater(data?.shipment)}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-1">
                      <span className="font-semibold text-[14px]">Sub Total</span>
                      <span className="font-semibold text-[14px]">{priceFormater(data?.subTotal)}</span>
                    </div>
                  </div>
                  <div className="py-4 px-4">
                    <Controller
                      name="paymentMethod"
                      control={control}
                      defaultValue={'1'}
                      render={({ field }) => (
                        <>
                          {/* <div className="mb-2">Please choose your ingredient.</div> */}
                          <div className="flex justify-start">
                            <div className="flex align-items-center">
                              <RadioButton inputId="f5" {...field} inputRef={field.ref} value="1" checked={field.value === '1'} />
                              <label htmlFor="f5" className="ml-1 mr-3">
                                COD
                              </label>

                              {/* <RadioButton inputId="f6" {...field} value="2" checked={field.value === '2'} />
                              <label htmlFor="f6" className="ml-1 mr-3">
                                Online Payment
                              </label> */}
                            </div>
                          </div>
                        </>
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* <Loading/> */}
    </>
  );
};

export default Checkout;
