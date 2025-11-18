import BackButton from '../../../components/ui/BackButton';
import Textinput from '../../../components/ui/Textinput';
import Textarea from '../../../components/ui/Textarea';
import Select from '../../../components/ui/Select';
import Card from '../../../components/ui/Card';
import Fileinput from '../../../components/ui/Fileinput';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSelector } from 'react-redux';
import axios from 'axios';
import * as yup from 'yup';
import { brandEdit, getSubCategories, brandInfo } from '../../../constant/apiRoutes';
import { handleError } from '@/utils/function';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import { useNavigate, useParams } from 'react-router-dom';
import Loading from '../../../components/Loading';

const schema = yup.object({
  name: yup.string().required('Brand name is required'),
  description: yup.string().required('Brand description is required'),
  categoryId: yup.mixed().required('Brand category is required'),
  subcategoryId: yup.mixed().required('Brand subcategory is required'),
});

const AddBrand = () => {
  const { token } = useSelector((state) => state.auth);
  const [file, setFile] = useState([]);
  const { url } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const { categories } = useSelector((state) => state.categories);
  const [subCategory, setSubCategory] = useState([]);
  const alertOptions = new AlertOptions();
  const [brandLogo, setBrandLogo] = useState(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm({ resolver: yupResolver(schema), mode: 'onSubmit' });
  const categoryId = watch('categoryId');
  const subcategoryId = watch('subcategoryId');

  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.post(brandInfo, { slug: url }, { headers: { Authorization: token } });
        if (data.error === false) {
          reset(data?.brand);
          setBrandLogo(data?.brand?.logo);
        }
      } catch (error) {
        Swal.fire(alertOptions.error(error.message));
      } finally {
        setIsLoading(false);
      }
    };
    getData();
  }, []);

  useEffect(() => {
    const getSubCategory = async (id) => {
      try {
        if (!id) {
          return;
        } else {
          const { data } = await axios.post(getSubCategories, { categoryId: id });
          if (data.error === false) {
            setSubCategory(data?.subcategory || []);
          }
        }
      } catch (error) {
        handleError(error);
      }
    };
    if (categoryId) getSubCategory(categoryId);
  }, [categoryId]);

  const onSubmit = async (data) => {
    try {
      const body = { ...data };
      if (file) {
        body.logo = file;
      } else {
        delete body.logo;
      }

      const { data: res } = await axios.post(
        brandEdit,
        { ...body, slug: url },
        {
          headers: {
            Authorization: token,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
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

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <Card title={'Edit Brand'} headerslot={<BackButton />}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-12 gap-4 ">
              <div className="col-span-12 lg:col-span-4">
                <Textinput name={'name'} className="py-[11px]" type={'text'} register={register} label={'Name'} error={errors.name} placeholder="Enter Your Product Name" />
              </div>
              <div className="col-span-12 lg:col-span-4">
                <Select label={'Category'} options={categories} register={register} error={errors.categoryId} name={'categoryId'} placeholder="Select Your Brand Category" />
              </div>
              <div className="col-span-12 lg:col-span-4">
                <Select
                  label={'Sub Category'}
                  value={subcategoryId} // review subcategory code!!!
                  options={subCategory}
                  register={register}
                  error={errors.subcategoryId}
                  name={'subcategoryId'}
                  placeholder="Select Your Brand Sub Category"
                />
              </div>
              <div className="col-span-12 ">
                <Textarea name={'description'} register={register} label={'Description'} error={errors.description} placeholder="Enter Your Product Description" />
              </div>
              <div className="col-span-12">
                <Fileinput
                  placeholder="Please provide Brand logo source files max three"
                  multiple
                  // onChange={handleinputChange}
                  onChange={(e) => setFile(e.target.files[0])}
                  selectedFiles={file}
                  preview={true}
                />
                {brandLogo && (
                  <div className="w-[200px] h-[200px] mx-auto mt-6  ">
                    <img src={brandLogo} className="w-full  h-full block rounded object-contain border p-2  border-slate-200" alt={'brand logo'} />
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
export default AddBrand;
