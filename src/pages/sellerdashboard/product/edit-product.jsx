/* eslint-disable react-hooks/exhaustive-deps */
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useEffect, useState } from 'react';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Card from '../../../components/ui/Card';
import Textinput from '../../../components/ui/Textinput';
import Select from '../../../components/ui/Select';
import BackButton from '../../../components/ui/BackButton';
import Textarea from '../../../components/ui/Textarea';
import axios from 'axios';
import { editProduct, getSellerCategories, getSubCategories, getbrands, sellerProductInfo } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import DashboardLoader from '../../../components/DashboardLoader';
import { Chips } from 'primereact/chips';
import { handleError } from '@/utils/function';
import Fileinput from '../../../components/ui/Fileinput';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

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
const EditProduct = () => {
  const alertOptions = new AlertOptions();
  const { url } = useParams();
  const { token } = useSelector((state) => state.auth);
  const [options, setOptions] = useState([]);
  const navigate = useNavigate();
  const [subCategory, setSubCategory] = useState([]);
  const [brand, setBrand] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [file, setFile] = useState(null);
  const [image, setImage] = useState(null);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema), mode: 'all' });

  const getData = async () => {
    try {
      setIsLoading(true);

      const [categoryResponse, productResponse] = await Promise.all([
        axios.get(getSellerCategories, { headers: { Authorization: token } }),
        axios.post(sellerProductInfo, { slug: url }, { headers: { Authorization: token } }),
      ]);

      if (categoryResponse?.data.error === false) {
        const categoryData = categoryResponse.data.data.category || [];
        setOptions(categoryData);
      }

      if (productResponse?.data?.error === false) {
        const resData = productResponse.data.product;
        const updatedData = {
          ...resData,
          color: resData.color ?? [],
          size: resData.size ?? [],
        };

        const [{ data: brandRes }, { data: subCategoryData }] = await Promise.all([
          axios.post(getbrands, { categoryId: resData.categoryId }),
          axios.post(getSubCategories, { categoryId: resData.categoryId }),
        ]);
        if (brandRes.error === false) {
          setBrand(brandRes.brand.map((item) => ({ id: item.brandId, name: item.name })));
        }
        if (subCategoryData.error === false) {
          setSubCategory(subCategoryData.subcategory);
        }
        setImage(updatedData.card || null);
        reset(updatedData);
      }
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const onSubmit = async (data) => {
    try {
      const body = {
        ...data,
        color: data?.color && data?.color?.length > 0 ? data.color : null,
        size: data?.size && data?.size?.length > 0 ? data.size : null,
        slug: url,
      };

      if (file) {
        body.card = file;
      }

      const { data: res } = await axios.post(editProduct, body, { headers: { Authorization: token, 'Content-Type': 'multipart/form-data' } });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
        navigate(-1);
      }
    } catch (error) {
      handleError(error);
    }
  };
  return (
    <>
      {isLoading ? (
        <DashboardLoader />
      ) : (
        <Card title={'Edit Product'} headerslot={<BackButton />}>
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
                <label htmlFor="color" className="form-label">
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
              <div className="col-span-12">
                <Fileinput accept="image/*" placeholder="Select Product Card Image" preview selectedFile={file} onChange={(e) => setFile(e.target.files[0])} />
                {image && !file && (
                  <div className="w-[200px] h-[200px] mx-auto mt-6  ">
                    <img src={image} className="w-full  h-full block rounded object-contain border p-2  border-slate-200" alt={'Product Image'} />
                  </div>
                )}
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
                Submit
              </button>
            </div>
          </form>
        </Card>
      )}
    </>
  );
};

export default EditProduct;
