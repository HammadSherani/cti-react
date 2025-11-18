import { useEffect, useState } from 'react';
import FormLoader from '../../../components/FormLoader';
import * as yup from 'yup';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Textinput from '../../../components/ui/Textinput';
// import moment from 'moment';
import axios from 'axios';
import { getResellerProfile, updateRestaurantWorkingHours } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import { handleError } from '../../../utils/function';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import Checkbox from '../../../components/ui/Checkbox';

const createDaySchema = (day) => {
  return yup.object({
    isTrue: yup.boolean().required().default(false),
    start: yup.string().when('isTrue', {
      is: true,
      then: (schema) => schema.required(`${day} Start time is required`),
      otherwise: (schema) => schema.nullable(),
    }),
    end: yup.string().when('isTrue', {
      is: true,
      then: (schema) => schema.required(`${day} End time is required`),
      otherwise: (schema) => schema.nullable(),
    }),
  });
};

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Create the schema using the createDaySchema function
const schema = yup.object(
  days.reduce((acc, day) => {
    acc[day.toLowerCase()] = createDaySchema(day);
    return acc;
  }, {}),
);

const WorkingHours = () => {
  const alertOptions = new AlertOptions();
  const { token } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    control,
    reset,
    setValue,
  } = useForm({ resolver: yupResolver(schema), mode: 'all' });

  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(getResellerProfile, {
          headers: { Authorization: token },
        });
        if (data.error === false && data?.profile?.workingHour) {
          // const values = data?.profile;
          reset(data?.profile?.workingHour[0]);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
  }, [token, reset]);
  const formValue = useWatch({ control });

  useEffect(() => {
    days.forEach((day) => {
      const isTrue = formValue?.[day.toLowerCase()]?.isTrue;
      if (!isTrue) {
        setValue(`${day.toLowerCase()}.start`, '');
        setValue(`${day.toLowerCase()}.end`, '');
      }
    });
  }, [formValue, setValue]);

  const onSubmit = async (timings) => {
    try {
      const { data } = await axios.post(
        updateRestaurantWorkingHours,
        { workingHour: timings },
        {
          headers: {
            Authorization: token,
          },
        },
      );
      if (data.error === false) {
        setIsLoading(false);
        Swal.fire(alertOptions.success(data.message));
      }
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading ? (
        <FormLoader />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full p-2 md:p-4 ">
          <div className="input-area space-y-2">
            {days.map((day) => {
              return (
                <div key={day} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Controller control={control} name={`${day.toLowerCase()}.isTrue`} render={({ field }) => <Checkbox {...field} />} />
                    <label className="w-[20%]" htmlFor="">
                      {day}
                    </label>
                  </div>
                  <div className="w-[80%] grid grid-cols-2 gap-2">
                    <Textinput
                      placeholder="Set Starting Time"
                      type="time"
                      name={`${day.toLowerCase()}.start`}
                      register={register}
                      error={errors?.[day.toLowerCase()]?.start}
                      disabled={!formValue?.[day.toLowerCase()]?.isTrue}
                    />
                    <Textinput
                      placeholder="Set Closing Time"
                      type="time"
                      name={`${day.toLowerCase()}.end`}
                      register={register}
                      error={errors?.[day.toLowerCase()]?.end}
                      disabled={!formValue?.[day.toLowerCase()]?.isTrue}
                    />
                  </div>
                </div>
              );
            })}
            <div className="w-full flex items-end justify-end mt-5">
              <button type="submit" className={`btn btn-primary ${isSubmitting ? 'cursor-not-allowed' : ''}`}>
                Submit
              </button>
            </div>
          </div>
        </form>
      )}
    </>
  );
};

export default WorkingHours;
