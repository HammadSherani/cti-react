import Textinput from '../../../components/ui/Textinput';
import Select from '../../../components/ui/Select';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import { getResellerProfile, updateResellerBank } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import axios from 'axios';
import { handleError } from '@/utils/function';
import { useDispatch } from 'react-redux';
import { fetchBank } from '../../../store/bank/slice';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import { InputMask } from 'primereact/inputmask';
import { ibanMasking } from '../../../constant/contants';

const schema = yup.object({
  bankId: yup.string().required('Bank is Required'),
  iban: yup.string().required('IBAN is Required').length(26, 'IBAN Must be 24 Characters'),
  title: yup.string().required('Account Title is Required'),
});
const Bank = () => {
  const { options: bank } = useSelector((state) => state.bank);
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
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
    dispatch(fetchBank({ signal: controller.signal }));
    return () => controller.abort();
  }, [dispatch]);

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await axios.get(getResellerProfile, {
          headers: { Authorization: auth.token },
        });
        if (data.error === false) {
          reset(data?.profile?.bank);
        }
      } catch (error) {
        handleError(error);
      }
    };

    getData();
  }, [auth.token, reset]);

  const onSubmit = async (data) => {
    try {
      const { data: res } = await axios.post(updateResellerBank, data, {
        headers: { Authorization: auth.token },
      });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
      } else if (res.error === true) {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full p-2 md:p-4 ">
      <div className="input-area" data-aos="fade-up">
        <div className="mb-5">
          <Select label="Bank" name={'bankId'} register={register} error={errors.bankId} options={bank} />
        </div>
        <div className="flex flex-col lg:flex-row lg:gap-4">
          {/* <div className="input-item mb-5 flex-1 ">
            <Textinput
              placeholder="Enter Your IBAN Number"
              label="Account IBAN Number (24 Characters)"
              classLabel="truncate mb-2"
              type="number"
              name={'iban'}
              register={register}
              error={errors.iban}
              min={0}
            />
          </div> */}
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
          </div>{' '}
          <div className="input-item mb-5 flex-1">
            <Textinput placeholder="Confirm Your Account Title" label="Account Title" type="text" name={'title'} register={register} error={errors.title} />
          </div>
        </div>
        <div className="signin-area mb-3.5">
          <div className="flex justify-end">
            <button type="submit" className={'btn btn-primary'} disabled={isSubmitting}>
              <span>{'Update'}</span>
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Bank;
