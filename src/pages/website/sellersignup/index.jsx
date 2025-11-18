import { useEffect, useState } from 'react';
import Textinput from '@/components/ui/Textinput';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Fileinput from '@/components/ui/Fileinput';
import AlertOptions from '../../../utils/AlertOptions';
import { InputMask } from 'primereact/inputmask';

import CNICFront from '@/assets/images/cnic/front.png';
import CNICBack from '@/assets/images/cnic/back.png';
// import LeftBanner from '@/assets/images/banner/seller_signup_left.jpg';
// import RightBanner from '@/assets/images/banner/seller_signup_right.jpg';

import { sellerRegister } from '@/constant/apiRoutes';
import { websiteRoutes } from '@/constant/routes';

import { setAuth } from '@/store/auth/store';
import { fetchState } from '@/store/state/slice';
import { fetchCity } from '@/store/city/slice';

import { useDispatch, useSelector } from 'react-redux';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import axios from 'axios';
import * as yup from 'yup';
import Step from '../../../components/ui/Step/Step';
import { handleError } from '../../../utils/function';
import { fetchBank } from '../../../store/bank/slice';
import { sellerDashboardRoutes } from '../../../constant/routes';
import { sellerFieldAuthenticator } from '../../../constant/apiRoutes';
import PhoneInput from 'react-phone-input-2';
import banner from '../../../assets/images/all-img/integrate-shop.jpg';
import Swal from 'sweetalert2';
import { ibanMasking } from '../../../constant/contants';

const personalSchema = yup.object({
  firstName: yup.string().required('First Name is Requied'),
  lastName: yup.string().required('Last Name is Requied'),
  email: yup.string().email().required('Email is Required'),
  phone: yup.string().required('Phone Number is Required'),
  countryId: yup.string().required('Country Is Required'),
  stateId: yup.string().required('State Is Required'),
  cityId: yup.string().required('City Is Required'),
  address: yup.string().required('Address Is Required'),
  nic: yup.string().required('Nic Number is Required').length(15, 'Cnic Must be 13 Characters'),
  // .test("len", "Must be exactly 13 Numbers without dashes (-)", (val) => val.length === 13)
  password: yup.string().when('validatePassword', {
    is: true,
    then: (schema) => schema.required('Password is Required'),
    // .matches(/^(?=.*[a-z])/, "Must Contain One Lowercase Character")
    // .matches(/^(?=.*[A-Z])/, "Must Contain One Uppercase Character")
    // .matches(/^(?=.*[0-9])/, "Must Contain One Number Character")
    // .matches(/^(?=.*[!@#$%^&*])/, "Must Contain One Special Case Character")
    // .min(8, "Password must be at least 8 characters long")
    otherwise: (schema) => schema,
  }),
  cpassword: yup.string().when('validatePassword', {
    is: true,
    then: (schema) => schema.oneOf([yup.ref('password'), null], 'Passwords must match').required('Confirm Password is Required'),
    otherwise: (schema) => schema,
  }),
  validatePassword: yup.boolean().default(false),
});

const bankSchema = yup.object({
  bankId: yup.string().required('Bank is Required'),
  iban: yup.string().required('IBAN is Required').length(26, 'IBAN Must be 24 Characters'),
  // .test("len", "Must be exactly 24 Characters", (val) => val.length === 24),
  title: yup.string().required('Account Title is Required'),
});

const shopSchema = yup.object({
  shopName: yup.string().required('Shop Name is Required'),
  shopEmail: yup.string().email().required('Shop Email is Required'),
  shopPhone: yup.string().required('Shop Phone is Required'),
  shopAddress: yup.string(),
  ntn: yup.number().typeError('NTN Should be a Number'),
  stn: yup.number().typeError('STN Should be a Number'),
});

const VendorSignup = () => {
  const { options } = useSelector((state) => state.country);
  const { options: state } = useSelector((state) => state.state);
  const { options: city } = useSelector((state) => state.city);
  const { options: bank } = useSelector((state) => state.bank);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [cnicFront, setCnicFront] = useState(null);
  const [cnicBack, setCnicBack] = useState(null);
  const alertOptions = new AlertOptions();
  let currentStepSchema;
  switch (step) {
    case 1:
      currentStepSchema = personalSchema;
      break;
    case 2:
      currentStepSchema = bankSchema;
      break;
    case 3:
      currentStepSchema = shopSchema;
      break;
    case 4:
      currentStepSchema = shopSchema;
      break;
    default:
      break;
  }
  const {
    reset,
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    watch,
    setValue,
    setFocus,
    getValues,
    control,
  } = useForm({ resolver: yupResolver(currentStepSchema), mode: 'all' });

  useEffect(() => {
    const { state } = location;
    if (state && state.email && state.name) {
      const { email, name } = state;
      const splitName = name.split(' ');
      setValue('email', email);
      setValue('firstName', splitName[0]);
      setValue('lastName', splitName.slice(1).join(' '));
    } else {
      setValue('validatePassword', true);
    }
  }, [location, setValue]);

  useEffect(() => {
    dispatch(fetchBank());
  }, [dispatch]);
  const validateField = async ({ table, value, column, name }) => {
    try {
      const { data } = await axios.post(sellerFieldAuthenticator, { table, value, column }, { headers: { 'Content-Type': 'multipart/form-data' } });
      if (data.error === false && data.taken) {
        Swal.fire(alertOptions.error(`${name} is Already Taken`));
        setFocus(name.replaceAll('_', ' '));
      }
      return data.taken;
    } catch (error) {
      handleError(error);
      return true;
    }
  };

  const onSubmit = async (data) => {
    try {
      let totalSteps = 4;
      const isLastStep = step === totalSteps;
      if (isLastStep) {
        if (!cnicFront) {
          Swal.fire(alertOptions.error('CNIC Front is Required'));
          return;
        }

        if (!cnicBack) {
          Swal.fire(alertOptions.error('CNIC Back is Required'));
          return;
        }

        const { data: res } = await axios.post(
          sellerRegister,
          { ...data, front: cnicFront, back: cnicBack, join: location.state ? 2 : 1 },
          { headers: { 'Content-Type': 'multipart/form-data' } },
        );
        if (res.error === false) {
          dispatch(setAuth({ token: res.data.token, userType: 2, user: res.data.user, verified: false }));
          Swal.fire(alertOptions.success(res.message));
          navigate(location.state ? `${sellerDashboardRoutes.dashboard}/${sellerDashboardRoutes.home}` : websiteRoutes.sellerOtp);
        } else if (res.error === true) {
          Swal.fire(alertOptions.error(res.message));
        }
      } else if (step === 1) {
        const [email, phone] = await Promise.all([
          validateField({ column: 'email', value: getValues('email'), table: 'seller', name: 'email' }),
          validateField({ column: 'phone', value: getValues('phone'), table: 'seller', name: 'phone' }),
        ]);
        if (!email && !phone) {
          setStep((prev) => prev + 1);
        }
      } else if (step === 3) {
        const [email, phone] = await Promise.all([
          validateField({ column: 'email', value: getValues('shopEmail'), table: 'shop', name: 'shopEmail' }),
          validateField({ column: 'phone', value: getValues('shopPhone'), table: 'shop', name: 'shopPhone' }),
        ]);
        if (!email && !phone) {
          setStep((prev) => prev + 1);
        }
      } else {
        setStep((prev) => prev + 1);
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const countryId = watch('countryId');
  useEffect(() => {
    if (countryId) {
      dispatch(fetchState(countryId));
    }
  }, [countryId, dispatch]);
  const stateId = watch('stateId');
  useEffect(() => {
    if (stateId) {
      dispatch(fetchCity(stateId));
    }
  }, [stateId, dispatch]);

  useEffect(() => {
    if (searchParams.get('switch')) {
      reset({ ...user });
    }
  }, [reset, searchParams, user]);

  return (
    <div className="container my-12">
      <div className="flex flex-col items-center justify-center relative gap-8">
        <div>
          <img className="w-full object-contain rounded-lg" src={banner} alt="" />
        </div>
        <Step step={step} count={4} />
        {/* <div className="hidden lg:block w-[18%]">
          <img src={LeftBanner} alt="Seller Left Sigup Banner" className="w-full rounded-md"  />
        </div> */}
        <div className="lg:w-[60%] w-full bg-white flex flex-col justify-center sm:p-10 p-2 md:p-5 border border-[#E0E0E0]">
          <div className="container">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full">
              <div className="flex justify-between items-baseline">
                <div className="flex flex-col justify-center relative  mb-7">
                  <h1 className="text-[34px] font-bold leading-[74px] text-qblack">
                    {step === 1 && 'Personal'}
                    {step === 2 && 'Bank'}
                    {step === 3 && 'Shop'}
                    {step === 4 && 'CNIC'}
                  </h1>
                  <div className="shape -mt-6">
                    <svg width="172" height="29" viewBox="0 0 172 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 5.08742C17.6667 19.0972 30.5 31.1305 62.5 27.2693C110.617 21.4634 150 -10.09 171 5.08727" stroke="#FCBF49" />
                    </svg>
                  </div>
                </div>
                <div className="hidden lg:flex gap-5 justify-end">
                  {step !== 1 && <Button text="prev" className="btn-primary h-max" onClick={handlePrev} disabled={step === 1} />}
                  <Button text={step !== 4 ? 'next' : 'submit'} className="btn-primary h-max" type="submit" disabled={isSubmitting} />
                </div>
              </div>
              {step === 1 && (
                <div className="input-area" data-aos="fade-up">
                  <div className="md:flex gap-2">
                    <div className="input-item mb-5 flex-1">
                      <Textinput
                        placeholder="Enter Your First Name"
                        label="First Name"
                        type="text"
                        name={'firstName'}
                        register={register}
                        error={errors.firstName}
                        onChange={(e) => setValue('firstName', e.target.value)}
                      />
                    </div>
                    <div className="input-item mb-5 flex-1">
                      <Textinput
                        placeholder="Enter Your Last Name"
                        label="Last Name"
                        type="text"
                        name={'lastName'}
                        register={register}
                        error={errors.lastName}
                        onChange={(e) => setValue('lastName', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="md:flex gap-2">
                    <div className="input-item mb-5 flex-1">
                      <Textinput
                        placeholder="Enter Your Email"
                        label="Email"
                        type="text"
                        name={'email'}
                        register={register}
                        error={errors.email}
                        onChange={(e) => setValue('email', e.target.value)}
                      />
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
                  <div className="mb-5">
                    <Select
                      label="Country"
                      name={'countryId'}
                      register={register}
                      error={errors.countryId}
                      options={options}
                      onChange={(e) => setValue('countryId', e.target.value)}
                    />
                  </div>
                  <div className="md:flex gap-2">
                    <div className="mb-5 flex-1">
                      <Select
                        label="State"
                        name={'stateId'}
                        register={register}
                        error={errors.stateId}
                        options={state}
                        disabled={state.length === 0}
                        onChange={(e) => setValue('stateId', e.target.value)}
                      />
                    </div>{' '}
                    <div className="mb-5 flex-1">
                      <Select
                        label="City"
                        name={'cityId'}
                        register={register}
                        error={errors.cityId}
                        options={city}
                        disabled={city.length === 0}
                        onChange={(e) => setValue('cityId', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="input-item mb-5  ">
                    <Textinput
                      placeholder="Enter Your Address"
                      label="Address"
                      type="text"
                      name={'address'}
                      register={register}
                      error={errors.address}
                      onChange={(e) => setValue('address', e.target.value)}
                    />
                  </div>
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
                  </div>
                  {!location.state && (
                    <div className="md:flex gap-2">
                      <div className="input-item mb-5 flex-1 ">
                        <Textinput
                          placeholder="Enter Your Password"
                          label="Password"
                          type="password"
                          name={'password'}
                          register={register}
                          error={errors.password}
                          hasicon
                          onChange={(e) => setValue('password', e.target.value)}
                        />
                      </div>
                      <div className="input-item mb-5 flex-1">
                        <Textinput
                          placeholder="Confirm Your Password"
                          label="Confirm Passoword"
                          type="password"
                          name={'cpassword'}
                          register={register}
                          error={errors.cpassword}
                          hasicon
                          onChange={(e) => setValue('cpassword', e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
              {step === 2 && (
                <div className="input-area" data-aos="fade-up">
                  <div className="mb-5">
                    <Select label="Bank" name={'bankId'} register={register} error={errors.bankId} options={bank} onChange={(e) => setValue('bankId', e.target.value)} />
                  </div>
                  <div className="md:flex gap-2">
                    <div className="input-item mb-5 fromGroup">
                      <label htmlFor="nic" className="block form-label">
                        Account IBAN Number (24 Characters)
                      </label>
                      <Controller
                        name="iban"
                        control={control}
                        render={({ field }) => <InputMask {...field} id="iban" placeholder="Enter Your IBAN Number" mask={ibanMasking} className="form-control py-2" />}
                      />
                      {errors.iban && <div className={` mt-2 text-danger-500 block text-sm`}>{errors.iban.message}</div>}
                    </div>
                    <div className="input-item mb-5 flex-1">
                      <Textinput
                        placeholder="Confirm Your Account Title"
                        label="Account Title"
                        type="text"
                        name={'title'}
                        register={register}
                        error={errors.title}
                        onChange={(e) => setValue('title', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}
              {step === 3 && (
                <div className="input-area" data-aos="fade-up">
                  <div className="input-item mb-5">
                    <Textinput
                      placeholder="Enter Your Shop Name"
                      label="Shop Name"
                      type="text"
                      name={'shopName'}
                      register={register}
                      error={errors.shopName}
                      onChange={(e) => setValue('shopName', e.target.value)}
                    />
                  </div>
                  <div className="md:flex gap-2">
                    <div className="input-item mb-5 flex-1">
                      <Textinput
                        placeholder="Enter Your Bussiness Email"
                        label="Shop Email"
                        type="text"
                        name={'shopEmail'}
                        register={register}
                        error={errors.shopEmail}
                        onChange={(e) => setValue('shopEmail', e.target.value)}
                      />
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
                      {errors.shopPhone && <div className={` mt-2 text-danger-500 block text-sm`}>{errors.shopPhone.message}</div>}
                    </div>
                  </div>

                  <div className="input-item mb-5  ">
                    <Textinput
                      placeholder="Enter Your Bussiness Address"
                      label="Bussiness Address"
                      type="text"
                      name={'shopAddress'}
                      register={register}
                      error={errors.shopAddress}
                      onChange={(e) => setValue('shopAddress', e.target.value)}
                    />
                  </div>

                  <div className="md:flex gap-2">
                    <div className="input-item mb-5 flex-1 ">
                      <Textinput
                        placeholder="Enter Your NTN Number"
                        label="National Tax Number "
                        type="number"
                        name={'ntn'}
                        register={register}
                        error={errors.ntn}
                        min={'0'}
                        onChange={(e) => setValue('ntn', e.target.value)}
                      />
                    </div>
                    <div className="input-item mb-5 flex-1">
                      <Textinput
                        placeholder="Confirm Your STN Number"
                        label="Sales Tax Number"
                        type="number"
                        name={'stn'}
                        register={register}
                        error={errors.stn}
                        onChange={(e) => setValue('stn', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}
              {step === 4 && (
                <div className="input-area" data-aos="fade-up">
                  <div className="flex  flex-col items-center gap-4 mb-5">
                    <Fileinput
                      name={'cnicfront'}
                      placeholder="Select the CNIC Front"
                      label="CNIC Front"
                      onChange={(e) => setCnicFront(e.target.files[0])}
                      preview
                      className="w-full"
                      selectedFile={cnicFront}
                      accept="image/*"
                    />
                    {!cnicFront && <img src={CNICFront} alt="CNIC Front" className="w-full md:w-[40%]" />}
                  </div>
                  <div className="flex  flex-col items-center gap-4 mb-5">
                    <Fileinput
                      name={'cnicback'}
                      placeholder="Select the CNIC Back"
                      label="CNIC Back"
                      onChange={(e) => setCnicBack(e.target.files[0])}
                      preview
                      selectedFile={cnicBack}
                      accept="image/*"
                    />
                    {!cnicBack && <img src={CNICBack} alt="CNIC Back" className="w-full md:w-[40%]" />}
                  </div>
                </div>
              )}
              <div className={`flex items-center ${step === 1 ? 'justify-between' : 'justify-end'}   mb-3.5`}>
                {step === 1 && (
                  <div className="signup-area flex justify-center">
                    <p className="text-sm md:text-base text-qgraytwo font-normal">
                      {'Already have an Account'} ?
                      <Link to={websiteRoutes.sellerLogin}>
                        <span className="ml-2 text-qblack cursor-pointer capitalize">{'log in'}</span>
                      </Link>
                    </p>
                  </div>
                )}
                <div className="flex gap-5 justify-end">
                  {step !== 1 && <Button text="prev" className="btn-primary" onClick={handlePrev} disabled={step === 1} />}
                  <Button text={step !== 4 ? 'next' : 'submit'} className="btn-primary" type="submit" disabled={isSubmitting} />
                </div>
              </div>
            </form>
          </div>
        </div>
        {/* <div className="hidden lg:block w-[18%]">
          <img src={RightBanner} alt="Seller Right Sigup Banner" className="w-full rounded-md" />
        </div> */}
      </div>
    </div>
  );
};

export default VendorSignup;
