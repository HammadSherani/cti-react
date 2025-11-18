import BackButton from '../../../components/ui/BackButton';
import Textinput from '../../../components/ui/Textinput';
import Textarea from '../../../components/ui/Textarea';
import Select from '../../../components/ui/Select';
import Card from '../../../components/ui/Card';
import Fileinput from '../../../components/ui/Fileinput';
import { getSellerCategories, getSubCategories, getbrands, productInsert } from '../../../constant/apiRoutes';
import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSelector } from 'react-redux';
import { Chips } from 'primereact/chips';
import axios from 'axios';
import * as yup from 'yup';
import { handleError } from '@/utils/function';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import { useNavigate } from 'react-router-dom';
import Alert from '../../../components/ui/Alert';

const schema = yup.object({
  categoryId: yup.string().required('Product Category is required'),
  subcategoryId: yup.string().required('Product Sub Category is required'),
  brandId: yup.string(),
  name: yup.string().required('Product name is required'),
  price: yup.number().typeError('Price Must be a Number').positive('Price Must be a Positive Number').required('Product price is required'),
  color: yup.array(),
  size: yup.array(),
  keyword: yup.string().required('Product Keyworods is required'),
  description: yup.string().required('Product description is required'),
  specification: yup.string().required('Product specification is required'),
  feature: yup.string().required('Product Features is required'),
});

const AddProduct = () => {
  const { token } = useSelector((state) => state.auth);
  const [options, setOptions] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [file, setFile] = useState(null);
  const [brand, setBrand] = useState([]);
  const alertOptions = new AlertOptions();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema), mode: 'all' });

  const category_id = watch('categoryId');

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await axios.get(getSellerCategories, {
          headers: { Authorization: token },
        });
        if (data.error === false) {
          setOptions(data.data?.category);
        } else {
          Swal.fire(alertOptions.error(data.message));
        }
      } catch (error) {
        handleError(error);
      }
    };
    getData();
  }, [token]);

  const onSubmit = async (data) => {
    try {
      if (!file) {
        Swal.fire(alertOptions.error('Please Select A Product Image'));
        return;
      }
      const body = {
        ...data,
        brandId: data?.brand ? data?.brand : '0',
        color: data?.color && data?.color?.length > 0 ? data.color : null,
        size: data?.size && data?.size?.length > 0 ? data.size : null,
        card: file,
      };
      const { data: res } = await axios.post(productInsert, body, {
        headers: { Authorization: token, 'Content-Type': 'multipart/form-data' },
      });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
        navigate(-1, { replace: true });
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    const getSubCategory = async (id) => {
      try {
        if (!id) {
          return;
        } else {
          const [{ data: brandRes }, { data }] = await Promise.all([axios.post(getbrands, { categoryId: id }), axios.post(getSubCategories, { categoryId: id })]);
          if (brandRes.error === false) {
            setBrand(brandRes.brand);
          }
          if (data.error === false) {
            setSubCategory(data.subcategory);
          }
        }
      } catch (error) {
        handleError(error);
      }
    };
    getSubCategory(category_id);
  }, [category_id]);

  return (
    <>
      {options.length === 0 && (
        <Alert className="alert-warning mb-2">
          <div className="flex justify-between">
            <span className="font-bold">Please Select at least One Category First</span>
            {/* <a href="mailto:support@viewnshop.com">support@viewnshop.com</a> */}
          </div>
        </Alert>
      )}
      <Card title={'Add Product'} headerslot={<BackButton />}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-6">
              <Select name={'categoryId'} register={register} label={'Category'} error={errors.categoryId} placeholder="Select Your Product Category" options={options} />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <Select
                name={'subcategoryId'}
                register={register}
                label={'Sub Category'}
                error={errors.subcategoryId}
                placeholder="Select Your Product Category"
                disabled={subCategory.length === 0}
                options={subCategory}
              />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <Select
                name={'brandId'}
                register={register}
                label={'Brand'}
                error={errors.brandId}
                placeholder="Select Your Product Brand(Optional)"
                disabled={brand.length === 0}
                options={brand}
              />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <Textinput name={'name'} type={'text'} register={register} label={'Name'} error={errors.name} placeholder="Enter Your Product Name" />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <label htmlFor="color" className="form-label">
                Color
              </label>
              <Controller
                name="color"
                control={control}
                render={({ field }) => (
                  <Chips
                    id={field.name}
                    name="color"
                    value={field.value}
                    onChange={(e) => field.onChange(e.value)}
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
              <label htmlFor="color" className="form-label ">
                Size
              </label>
              <Controller
                name="size"
                control={control}
                placeholder="Edit size and press Enter"
                render={({ field }) => (
                  <Chips
                    id={field.name}
                    name="size"
                    value={field.value}
                    onChange={(e) => field.onChange(e.value)}
                    className="w-full "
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
            <div className="col-span-12 ">
              <Textinput name={'price'} type={'number'} register={register} label={'Price'} error={errors.price} placeholder="Enter Your Product Price" />
            </div>
            <div className="col-span-12 lg:col-span-6">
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
            <div className="col-span-12">
              <Textarea name={'specification'} register={register} label={'Specification'} error={errors.specification} placeholder="Enter Your Product Specifications" />
            </div>
            <div className="col-span-12">
              <Textarea name={'feature'} register={register} label={'Feature'} error={errors.feature} placeholder="Enter Your Product features" />
            </div>

            <div className="col-span-12 ">
              <Fileinput accept="image/*" placeholder="Select Product Card Image" preview selectedFile={file} onChange={(e) => setFile(e.target.files[0])} />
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
  );
};
export default AddProduct;
