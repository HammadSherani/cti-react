import Textinput from '../../../components/ui/Textinput';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { updateUserPassword } from '../../../constant/apiRoutes';
import { setAuth } from '../../../store/auth/store';
import { useNavigate } from 'react-router-dom';
import { websiteRoutes } from '../../../constant/routes';
import { handleError } from '@/utils/function';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const schema = yup.object({
  currentPassword: yup.string().required('Current password is Required'),
  password: yup.string().required('New password is Required'),
  cpassword: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match'),
});
const Password = () => {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const alertOptions = new AlertOptions();
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm({ resolver: yupResolver(schema), mode: 'onSubmit' });

  const onSubmit = async (data) => {
    try {
      const { data: res } = await axios.post(updateUserPassword, data, {
        headers: { Authorization: auth.token },
      });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
        dispatch(setAuth({ token: null, user: null, userType: null }));
        navigate(websiteRoutes.userLogin);
      } else if (res.error === true) {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full p-2 md:p-4 ">
      <div className="input-area">
        <div className="input-item mb-3 md:mb-5 flex-1 ">
          <Textinput
            placeholder="Enter Your Current Password"
            label="Current Password"
            type="password"
            name={'currentPassword'}
            register={register}
            error={errors.currentPassword}
            hasicon
          />
        </div>
        <div className="flex flex-col md:flex-row gap-2">
          <div className="input-item mb-3 md:mb-5 flex-1 ">
            <Textinput placeholder="Enter Your Password" label="New Password" type="password" name={'password'} register={register} error={errors.password} hasicon />
          </div>
          <div className="input-item mb-3 md:mb-5 flex-1">
            <Textinput placeholder="Confirm Your Password" label="Confirm Passoword" type="password" name={'cpassword'} register={register} error={errors.cpassword} hasicon />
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
  );
};

export default Password;
