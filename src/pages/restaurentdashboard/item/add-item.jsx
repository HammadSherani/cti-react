/* eslint-disable react-hooks/exhaustive-deps */
import DashboardLoader from '../../../components/DashboardLoader';
import BackButton from '../../../components/ui/BackButton';
import Textinput from '../../../components/ui/Textinput';
import Textarea from '../../../components/ui/Textarea';
import Select from '../../../components/ui/Select';
import Card from '../../../components/ui/Card';
import Fileinput from '../../../components/ui/Fileinput';
import { Checkbox } from 'primereact/checkbox';
import { Chips } from 'primereact/chips';
import { getRestuarentCategories, insertRestaurantProducts, getSubtype as subTypeApi } from '../../../constant/apiRoutes';

import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSelector } from 'react-redux';
import axios from 'axios';
import * as yup from 'yup';

import { useNavigate, useParams } from 'react-router-dom';
import { handleError } from '@/utils/function';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import Alert from '../../../components/ui/Alert';

const schema = yup.object({
  typeId: yup.string().required('Item Type is required'),
  subtypeId: yup.string().required('Item Sub type is required'),
  name: yup.string().required('Item name is required'),
  price: yup.string().when('hasVariant', {
    is: true,
    then: (schema) => schema,
    otherwise: (schema) => schema.required('Product price is required'),
  }),
  keyword: yup.string().required('Product Keyworods is required'),
  description: yup.string().required('Product description is required'),
  hasVariant: yup.bool().default(false),
  flavour: yup.array(),
  size: yup.array(),
});
const AddProduct = () => {
  const alertOptions = new AlertOptions();
  const { code } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const [options, setOptions] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [card, setCard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema), mode: 'all' });
  const hasVariant = watch('hasVariant');
  const typeId = watch('typeId');

  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data: res } = await axios.get(getRestuarentCategories, { headers: { Authorization: token } });
        if (res.error === false) {
          setOptions(res.data?.type);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };

    getData();
  }, [code, token]);

  const onSubmit = async (data) => {
    try {
      if (!card) {
        Swal.fire(alertOptions.error('Please Select A Card Image'));
        return;
      }
      const body = {
        ...data,
        price: data.hasVariant ? '0' : data.price,
        flavour: data?.flavour && data?.flavour?.length > 0 ? data.flavour : null,
        size: data?.size && data?.size?.length > 0 ? data.size : null,
        card,
      };
      const { data: res } = await axios.post(insertRestaurantProducts, body, {
        headers: { Authorization: token, 'Content-Type': 'multipart/form-data' },
      });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
        navigate(-1);
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  const getSubType = async (id) => {
    try {
      if (!id) {
        return;
      } else {
        const { data } = await axios.post(subTypeApi, { typeId: id });

        if (data.error === false) {
          setSubCategory(data.subtype);
        }
      }
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    getSubType(typeId);
  }, [typeId]);
  return (
    <>
      {isLoading ? (
        <DashboardLoader />
      ) : (
        <>
          {options.length === 0 && (
            <Alert className="alert-warning mb-2">
              <div className="flex justify-between">
                <span className="font-bold">Please Select at least One Type First</span>
                {/* <a href="mailto:support@viewnshop.com">support@viewnshop.com</a> */}
              </div>
            </Alert>
          )}{' '}
          <Card title={'Add Item'} headerslot={<BackButton />}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 lg:col-span-6">
                  <Select name={'typeId'} register={register} label={'Type'} error={errors.typeId} placeholder="Select Your Item Type" options={options} />
                </div>
                <div className="col-span-12 lg:col-span-6">
                  <Select
                    name={'subtypeId'}
                    register={register}
                    label={'Sub Type'}
                    error={errors.subtypeId}
                    placeholder="Select Your Item Sub Type"
                    disabled={subCategory.length === 0}
                    options={subCategory}
                  />
                </div>
                <div className="col-span-12 lg:col-span-6">
                  <Textinput name={'name'} type={'text'} register={register} label={'Name'} error={errors.name} placeholder="Enter Your Product Name" />
                </div>

                <div className="col-span-12 lg:col-span-6">
                  <Textinput name={'price'} type={'number'} register={register} label={'Price'} error={errors.price} placeholder="Enter Your Product Price" disabled={hasVariant} />
                </div>

                <div className="col-span-12 ">
                  <Textinput
                    name={'keyword'}
                    type={'text'}
                    register={register}
                    label={'Keywords (space between each keyword)'}
                    error={errors.keyword}
                    placeholder="Enter Your Product Keywords"
                  />
                </div>
                <div className="col-span-12 ">
                  <Textarea name={'description'} register={register} label={'Description'} error={errors.description} placeholder="Enter Your Product Description" />
                </div>
                <div className="col-span-12 ">
                  <Controller
                    name="hasVariant"
                    control={control}
                    render={({ field }) => (
                      <div className="space-x-4">
                        <Checkbox
                          inputId={field.name}
                          checked={field.value}
                          inputRef={field.ref}
                          onChange={(e) => field.onChange(e.checked)}
                          pt={{
                            box: { className: `${!field.value && 'border border-black-500'}` },
                          }}
                        />
                        <label htmlFor={field.name}>Has Variants</label>
                      </div>
                    )}
                  />
                </div>
                {hasVariant && (
                  <>
                    <div className="col-span-12 lg:col-span-6">
                      <label htmlFor="flavour" className="form-label">
                        Flavour
                      </label>
                      <Controller
                        name="flavour"
                        control={control}
                        render={({ field }) => (
                          <Chips
                            id={field.name}
                            name="flavour"
                            value={field.value}
                            onChange={(e) => field.onChange(e.value)}
                            addOnBlur
                            className="w-full"
                            pt={{
                              container: { className: 'form-control  pb-1 space-y-1' },
                              root: { className: '!overflow-x-scroll !scrollbar !flex' },
                              token: { className: 'rounded px-2' },
                              label: { className: 'text-xs font-medium' },
                              inputToken: { className: 'w-[30%] text-xs font-medium rounded px-2' },
                            }}
                          />
                        )}
                      />
                    </div>
                    <div className="col-span-12 lg:col-span-6">
                      <label htmlFor="size" className="form-label">
                        Size
                      </label>
                      <Controller
                        name="size"
                        control={control}
                        render={({ field }) => (
                          <Chips
                            id={field.name}
                            name="size"
                            value={field.value}
                            onChange={(e) => field.onChange(e.value)}
                            addOnBlur
                            className="w-full"
                            pt={{
                              container: { className: 'form-control  pb-1 space-y-1' },
                              root: { className: '!overflow-x-scroll !scrollbar !flex' },
                              token: { className: 'rounded px-2' },
                              label: { className: 'text-xs font-medium' },
                              inputToken: { className: 'w-[30%] text-xs font-medium rounded px-2' },
                            }}
                          />
                        )}
                      />
                    </div>
                  </>
                )}
                <div className="col-span-12 ">
                  <Fileinput name={'card'} placeholder="Select Your Item Card Image" onChange={(e) => setCard(e.target.files[0])} preview selectedFile={card} accept="image/*" />
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
                  Submit
                </button>
              </div>
            </form>
          </Card>
        </>
      )}
    </>
  );
};
export default AddProduct;
