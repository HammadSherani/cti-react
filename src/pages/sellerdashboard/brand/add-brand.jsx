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
import { brandInsert as brandApi, getSubCategories } from '../../../constant/apiRoutes';
import { handleError } from '@/utils/function';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const schema = yup.object({
  name: yup.string().required('Brand name is required'),
  description: yup.string().required('Brand description is required'),
  categoryId: yup.mixed().required('Brand category is required'),
  subcategoryId: yup.mixed().required('Brand subcategory is required'),
});

const AddBrand = () => {
  const { token } = useSelector((state) => state.auth);
  const [file, setFile] = useState([]);
  const { categories } = useSelector((state) => state.categories);
  const [subCategory, setSubCategory] = useState([]);
  const alertOptions = new AlertOptions();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm({ resolver: yupResolver(schema), mode: 'onSubmit' });
  const categoryId = watch('categoryId');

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
    getSubCategory(categoryId);
  }, [categoryId]);

  const onSubmit = async (data) => {
    try {
      if (file.length === 0) {
        Swal.fire(alertOptions.error('Please Select Files'));
        return;
      }

      const { data: res } = await axios.post(
        brandApi,
        { ...data, logo: file },
        {
          headers: {
            Authorization: token,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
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

  // const handleinputChange = (e) => {
  //   if (e.target.files.length > 3) {
  //     Swal.fire(alertOptions.error('Please Select Max 3 Files'));
  //   } else {
  //     setFile(Array.from(e.target.files));
  //   }
  // };

  return (
    <>
      <Card title={'Add Brand'} headerslot={<BackButton />}>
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
                options={subCategory}
                register={register}
                error={errors.subcategoryId}
                name={'subcategoryId'}
                placeholder="Select Your Brand Sub Category"
              />
              {/* <label htmlFor="category" className="form-label">
                Category
              </label>
              <Controller
                name="category"
                control={control}
                rules={{ required: "Value is required." }}
                render={({ field }) => (
                  <MultiSelect
                    id={field.name}
                    name="category"
                    value={field.value}
                    options={categories}
                    onChange={(e) => field.onChange(e.value)}
                    optionLabel="name"
                    placeholder="Select Category"
                    className="w-[100%]"
                    display="chip"
                    pt={{
                      label: { className: "px-3 py-2 text-sm" },
                      token: { className: "text-[12px] px-3 py-1" },
                      wrapper: { className: " scrollbar" },
                    }}
                  />
                )}
              /> */}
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
export default AddBrand;
