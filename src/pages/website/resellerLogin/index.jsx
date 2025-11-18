import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Textinput from '../../../components/ui/Textinput';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import imgthumb from '../../../assets/images/vectors/log-in.png';
import { useSelector } from 'react-redux';
import { resellerDashboardRoutes, websiteRoutes } from '../../../constant/routes';
import axios from 'axios';
import { resellerLogin } from '../../../constant/apiRoutes';
import { useDispatch } from 'react-redux';
import { setAuth } from '../../../store/auth/store';
import { Checkbox } from 'primereact/checkbox';
import { handleError } from '../../../utils/function';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const schema = yup.object({
  email: yup.string().email().required('Email is Required'),
  password: yup.string().required('Password is Required'),
  remember_me: yup.boolean().default(false),
});
const ResellerLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);
  const alertOptions = new AlertOptions();
  useEffect(() => {
    if (auth.token && auth.user && auth.userType === 3 && auth.verified) {
      navigate(`${resellerDashboardRoutes.dashboard}/${resellerDashboardRoutes.home}`);
    } else if (auth.token && auth.user && auth.userType === 3 && !auth.verified) {
      navigate(websiteRoutes.resellerOtp);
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
      const { data: res } = await axios.post(resellerLogin, {
        ...data,
        join: 1,
      });

      if (res.error === false) {
        if (res.verified === true) {
          dispatch(
            setAuth({
              token: res.data.token,
              user: res.data.user,
              userType: 3,
              verified: true,
            }),
          );
          navigate(`${resellerDashboardRoutes.dashboard}/${resellerDashboardRoutes.home}`);
        } else if (res.verified === false) {
          navigate(websiteRoutes.resellerOtp, { replace: true });
          dispatch(
            setAuth({
              token: res.data.token,
              user: { email: res.data.email },
              userType: 3,
              verified: false,
            }),
          );
        }
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <div className="container mx-auto my-12">
      <div className="lg:flex items-center relative">
        <div className="w-full sm:w-[80%] lg:w-[572px] mx-auto h-[650px] bg-white flex flex-col justify-center sm:p-10 md:p-5 border border-[#E0E0E0]">
          <div className="container">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full">
              <div className="title-area flex flex-col justify-center items-center relative text-center mb-7">
                <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[74px]">{'Restaurant Log In'}</h1>
                <div className="shape -mt-6 sm:mt-0">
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
                <div className="forgot-password-area flex justify-between items-center mb-7">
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
                  <Link to={websiteRoutes.resellerForgot}>
                    <span className="md:text-base text-qyellow cursor-pointer text-[13px]">{'Forgot password'}?</span>
                  </Link>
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
                      <span>{'Login'}</span>
                    </button>
                  </div>
                </div>
                <div className="signup-area flex justify-center">
                  <p className="md:text-base text-qgraytwo font-normal text-sm">
                    {'Dont have an account'} ?
                    <Link to={websiteRoutes.resellerSignup}>
                      <span className="ml-2 text-qblack cursor-pointer capitalize">{'sign up'}</span>
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
        <div className="flex-1 lg:flex hidden transform scale-60 xl:scale-100   xl:justify-center ">
          <div className="absolute ltr:xl:-right-20 ltr:-right-[138px] rtl::xl:-left-20 rtl:-left-[138px]" style={{ top: 'calc(50% - 258px)' }}>
            {imgthumb && <img width={608} height={480} src={imgthumb} alt="login" />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResellerLogin;
