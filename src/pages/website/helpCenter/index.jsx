import Textinput from '../../../components/ui/Textinput';
import TextArea from '../../../components/ui/Textarea';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import { handleError } from '../../../utils/function';
import axios from 'axios';
import { InsertHelpRequest } from '../../../constant/apiRoutes';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import AboutImage from '../../../assets/images/banner/help center.jpg';

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().required('Email is required'),
  phone: yup.string().required('Phone is required'),
  message: yup.string().required('Message is required'),
});

const HelpCenter = () => {
  const alertOptions = new AlertOptions();
  const {
    handleSubmit,
    formState: { errors, isSubmitting },
    register,
    reset,
    setValue,
  } = useForm({ resolver: yupResolver(schema), mode: 'all' });

  const onSubmit = async (data) => {
    try {
      const { data: res } = await axios.post(InsertHelpRequest, data);
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
        reset();
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <div>
      <div
        style={{ backgroundImage: `url(${AboutImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        className="w-full h-[250px] sm:h-[450px] "
      ></div>
      <div className="container my-8">
        <Breadcrumbs currentLink="help centre" />
        <div className="xs:w-[80%] md:w-[70%] lg:w-[60%] mx-auto bg-white rounded-lg py-8 md:px-8 px-4">
          <h1 className="text-center text-main text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-4">Help Center</h1>
          <form className="flex flex-col gap-4 my-4" onSubmit={handleSubmit(onSubmit)}>
            <Textinput
              name={'name'}
              register={register}
              type={'text'}
              label={'Name'}
              placeholder="Enter your Name"
              error={errors.name}
              onChange={(e) => setValue('name', e.target.value)}
            />
            <Textinput
              name={'email'}
              register={register}
              type={'text'}
              label={'Email'}
              placeholder="Enter your Email"
              error={errors.email}
              onChange={(e) => setValue('email', e.target.value)}
            />
            <Textinput
              name={'phone'}
              register={register}
              type={'text'}
              label={'Phone #'}
              placeholder="Enter your Phone #"
              error={errors.phone}
              onChange={(e) => setValue('phone', e.target.value)}
            />
            <TextArea
              label={'Message'}
              register={register}
              name={'message'}
              placeholder={'Enter your Message Here'}
              error={errors.message}
              row={5}
              onChange={(e) => setValue('message', e.target.value)}
            />
            <button type="submit" className="btn btn-primary w-max" disabled={isSubmitting}>
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
