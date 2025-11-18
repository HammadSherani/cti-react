import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';
import { Checkbox } from 'primereact/checkbox';
import * as yup from 'yup';
import axios from 'axios';

import Textinput from '../../../components/ui/Textinput';

import { setAuth } from '../../../store/auth/store';
import { userLogin } from '../../../constant/apiRoutes';
import { websiteRoutes, userDashboardRoutes } from '../../../constant/routes';
import { handleError } from '@/utils/function';

import banner from '@/assets/images/all-img/user-login.jpg';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const schema = yup.object({
  email: yup.string().email().required('Email is Required'),
  password: yup.string().required('Password is Required'),
  rememberMe: yup.boolean().default(false),
});
const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  const alertOptions = new AlertOptions();

  useEffect(() => {
    if (auth.token && auth.user && auth.userType === 1 && auth.verified) {
      navigate(`${userDashboardRoutes.dashboard}/${userDashboardRoutes.home}`);
    } else if (auth.token && auth.user && auth.userType === 1 && !auth.verified) {
      navigate(websiteRoutes.userOtp);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    setValue,
    control,
  } = useForm({ resolver: yupResolver(schema), mode: 'onSubmit' });

  const onSubmit = async (data) => {
    try {
      const { data: res } = await axios.post(userLogin, { ...data, join: 1 });
      if (res.error === false) {
        if (res.verified) {
          dispatch(
            setAuth({
              token: res.data.token,
              user: res.data.user,
              userType: 1,
              verified: true,
            }),
          );
          navigate(`${userDashboardRoutes.dashboard}/${userDashboardRoutes.home}`);
        } else {
          dispatch(
            setAuth({
              token: res.data.token,
              user: { email: res.data.email },
              userType: 1,
              verified: false,
            }),
          );
          navigate(websiteRoutes.userOtp);
        }
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <div className="container flex justify-center mx-auto my-12">
      <div className="flex flex-col items-center justify-center relative gap-4">
        <div>
          <img className="w-full object-contain rounded-lg" src={banner} alt="User Login Banner" />
        </div>
        <div className="md:w-[50%] h-[650px] bg-white flex flex-col justify-center sm:px-10 md:px-5 border border-[#E0E0E0]">
          <div className="container">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full">
              <div className="title-area flex flex-col justify-center items-center relative text-center mb-7">
                <h1 className="text-[34px] font-bold leading-[74px] text-qblack">{'User Log In'}</h1>
                <div className="shape -mt-6">
                  <svg width="172" height="29" viewBox="0 0 172 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 5.08742C17.6667 19.0972 30.5 31.1305 62.5 27.2693C110.617 21.4634 150 -10.09 171 5.08727" stroke="#FCBF49" />
                  </svg>
                </div>
              </div>
              <div className="input-area">
                <div className="input-item mb-5">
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
                <div className="input-item mb-5">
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
                <div className="forgot-password-area md:flex justify-between items-center mb-7">
                  <div className="remember-checkbox flex items-center space-x-2.5 rtl:space-x-reverse">
                    <Controller
                      name="remember_me"
                      control={control}
                      render={({ field }) => (
                        <>
                          <Checkbox inputId={field.name} checked={field.value} inputRef={field.ref} onChange={(e) => field.onChange(e.checked)} />
                          <label htmlFor={field.name}>Remember Me</label>
                        </>
                      )}
                    />
                  </div>
                  <Link to={websiteRoutes.userForgotPassword}>
                    <span className="md:text-base text-qyellow cursor-pointer text-[13px]">{'Forgot password'}?</span>
                  </Link>
                </div>
                <div className="signin-area mb-4">
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className={`rounded-md mb-6 text-sm text-white w-full h-[50px] font-semibold flex justify-center bg-main items-center ${
                        isSubmitting && 'cursor-not-allowed'
                      }`}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? <span>{'Logging In'}</span> : <span>{'Login'}</span>}
                    </button>
                  </div>
                </div>
                <div className="signup-area flex justify-center">
                  <p className="md:text-base text-qgraytwo font-normal text-sm">
                    {'Dont have an account'} ?
                    <Link to={websiteRoutes.userRegister}>
                      <span className="ml-2 text-qblack cursor-pointer capitalize">{'sign up'}</span>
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

export default Login;
