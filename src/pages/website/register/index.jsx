import { Link, useNavigate, redirect, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Textinput from '../../../components/ui/Textinput';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { registerUser } from '@/constant/apiRoutes';
import { setAuth } from '../../../store/auth/store';
import { useDispatch } from 'react-redux';
import { userDashboardRoutes, websiteRoutes } from '../../../constant/routes';
import { useSelector } from 'react-redux';
import { handleError } from '@/utils/function';
import banner from '../../../assets/images/all-img/user-signup.jpg';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const schema = yup.object({
  firstName: yup.string().required('First Name is Requied'),
  lastName: yup.string().required('Last Name is Requied'),
  email: yup.string().email().required('Email is Required'),
  phone: yup.string(),
  password: yup
    .string()
    .required('Password is Required')
    .matches(/^(?=.*[a-z])/, ' Must Contain One Lowercase Character')
    .matches(/^(?=.*[A-Z])/, '  Must Contain One Uppercase Character')
    .matches(/^(?=.*[0-9])/, '  Must Contain One Number Character')
    .matches(/^(?=.*[!@#$%^&*])/, '  Must Contain  One Special Case Character'),
  // .test("len", "Must be greater than 8 Characters", (val) => val.length >= 8)
  cpassword: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match'),
});

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const auth = useSelector((state) => state.auth);
  const alertOptions = new AlertOptions();

  useEffect(() => {
    if (auth.token && auth.user && parseInt(auth.userType) === 1) {
      redirect(`${userDashboardRoutes.dashboard}/${userDashboardRoutes.home}`);
    }
  }, [auth.token, auth.user, auth.userType]);

  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    setValue,
    reset,
  } = useForm({ resolver: yupResolver(schema), mode: 'onSubmit' });
  useEffect(() => {
    if (searchParams.get('switch')) {
      reset({ ...auth.user });
    }
  }, [auth.user, reset, searchParams]);
  const onSubmit = async (data) => {
    try {
      if (!checked) {
        Swal.fire(alertOptions.error('You have to agree Terms and Condition'));
        return;
      }
      const { data: res } = await axios.post(registerUser, {
        ...data,
        join: 1,
      });
      if (res.error === false) {
        dispatch(setAuth({ token: res.data.token, user: res.data.user, userType: 1, verified: false }));
        Swal.fire(alertOptions.success(res.message));
        navigate(websiteRoutes.userOtp);
      } else if (res.error === true) {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  const [checked, setChecked] = useState(false);
  const rememberMe = () => {
    setChecked(!checked);
  };
  return (
    <div className="container mx-auto my-12">
      <div className="flex flex-col items-center justify-center relative gap-4">
        <div>
          <img className="w-full object-contain rounded-lg" src={banner} alt="" />
        </div>
        <div className="lg:w-[700px] w-full bg-white flex flex-col justify-center md:p-10 p-5 border border-[#E0E0E0]">
          <div className="container">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full">
              <div className="title-area flex flex-col justify-center items-center relative text-center mb-7">
                <h1 className="text-[34px] font-bold leading-[74px] text-qblack">{'User Sign Up'}</h1>
                <div className="shape -mt-6">
                  <svg width="172" height="29" viewBox="0 0 172 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 5.08742C17.6667 19.0972 30.5 31.1305 62.5 27.2693C110.617 21.4634 150 -10.09 171 5.08727" stroke="#FCBF49" />
                  </svg>
                </div>
              </div>
              <div className="input-area">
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
                    <Textinput
                      placeholder="Enter Your Phone Number"
                      label="Phone #"
                      name={'phone'}
                      register={register}
                      error={errors.phone}
                      onChange={(e) => setValue('phone', e.target.value)}
                      isMask
                      options={{ prefix: '+92', delimiter: '-', blocks: [3, 3, 7], numericOnly: true }}
                      isRequired
                    />
                  </div>
                </div>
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
                <div className="forgot-password-area flex justify-between items-center mb-7">
                  <div className="remember-checkbox flex items-center space-x-2.5 rtl:space-x-reverse">
                    <button onClick={rememberMe} type="button" className="w-5 h-5 text-qblack flex justify-center items-center border border-light-gray">
                      {checked && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </button>
                    <span
                      // onClick={rememberMe}
                      className="text-[13px] md:text-base text-black cursor-pointer"
                    >
                      I agree all{' '}
                      <Link to={websiteRoutes.termsAndConditions} className="text-primary-700 ">
                        Terms and Condition
                      </Link>{' '}
                      in Organic Food
                    </span>
                  </div>
                </div>
                <div className="signin-area mb-3.5">
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className={`rounded-md mb-6 text-sm text-white w-full h-[50px] font-semibold flex justify-center bg-main items-center ${
                        isSubmitting && 'cursor-not-allowed'
                      }`}
                      disabled={isSubmitting}
                    >
                      <span>{'Signup'}</span>
                    </button>
                  </div>
                </div>
                <div className="signup-area flex justify-center">
                  <p className="text-sm md:text-base text-qgraytwo font-normal">
                    {'Already have an Account'} ?
                    <Link to={websiteRoutes.userLogin}>
                      <span className="ml-2 text-qblack cursor-pointer capitalize">{'log in'}</span>
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
