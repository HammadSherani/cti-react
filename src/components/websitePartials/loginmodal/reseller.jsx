import Modal from '@/components/ui/Modal';
import Textinput from '@/components/ui/Textinput';
import { resellerLogin } from '@/constant/apiRoutes';
import { websiteRoutes } from '../../../constant/routes';
import { setAuth } from '@/store/auth/store';
import { Checkbox } from 'primereact/checkbox';

import { yupResolver } from '@hookform/resolvers/yup';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import PropTypes from 'prop-types';
import axios from 'axios';
import * as yup from 'yup';
import { handleError } from '@/utils/function';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const schema = yup.object({
  email: yup.string().email().required('Email is Required'),
  password: yup.string().required('Password is Required'),
});

const LoginModal = ({ handleClose, active }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const alertOptions = new AlertOptions();

  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    setValue,
    control,
  } = useForm({ resolver: yupResolver(schema), mode: 'onSubmit' });

  const onSubmit = async (data) => {
    try {
      const { data: res } = await axios.post(resellerLogin, { ...data, join: 1 });

      if (res.error === false) {
        if (res.verified === true) {
          dispatch(
            setAuth({
              token: res?.data?.token,
              user: res?.data?.user,
              userType: 3,
            }),
          );
          handleClose();
        } else if (res.verified === false) {
          dispatch(
            setAuth({
              token: res?.data?.token,
              user: res?.data?.user,
              userType: 3,
            }),
          );
          navigate(websiteRoutes.resellerOtp);
          handleClose();
        }
      } else {
        Swal.fire(alertOptions.error(res.message));
        handleClose();
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <Modal
      title="Login"
      label="Login Form"
      labelClass="btn-outline-dark"
      activeModal={active}
      onClose={handleClose}
      themeClass="bg-main"
      centered={true}
      noFade={false}
      className="sm:w-[70%] md:w-[60%] lg:w-[40%] xl:w-[35%] my-8"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col items-center text-base text-slate-600 dark:text-slate-300">
          <div className="w-full input-item mb-3 xs:mb-5">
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
          <div className="w-full input-item mb-3 xs:mb-5">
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
          <div className="w-full forgot-password-area flex justify-between items-center mb-3 xs:mb-5">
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
              <a>
                <span className="md:text-base text-qyellow cursor-pointer text-xs">{'Forgot password'} ?</span>
              </a>
            </Link>
          </div>
          <div className="mb-3 xs:mb-5 flex justify-end">
            <button type="submit" className="btn btn-primary py-[6px] md:py-3 px-3 md:px-5" disabled={isSubmitting}>
              Login
            </button>
          </div>

          <div className="signup-area flex justify-center">
            <p className="md:text-base text-qgraytwo font-normal text-sm">
              {'Dont have an account'} ?
              <span
                onClick={() => {
                  handleClose();
                  navigate(websiteRoutes.resellerSignup);
                }}
              >
                <span className="ml-2 text-qblack cursor-pointer capitalize">{'sign up'}</span>
              </span>
            </p>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default LoginModal;

LoginModal.propTypes = {
  active: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};
