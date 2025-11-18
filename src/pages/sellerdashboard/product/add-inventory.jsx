/* eslint-disable react/prop-types */
import BackButton from '@/components/ui/BackButton';
import Textinput from '@/components/ui/Textinput';
import Card from '@/components/ui/Card';
import Select from '../../../components/ui/Select';
import { insertProductInventory, getProductInventory } from '@/constant/apiRoutes';
import DashboardLoader from '../../../components/DashboardLoader';

import { yupResolver } from '@hookform/resolvers/yup';
import { useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { handleError } from '@/utils/function';
import { useParams } from 'react-router-dom';
import { sellerProductInfo } from '../../../constant/apiRoutes';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const schema = yup.object({
  color: yup.string(),
  size: yup.string(),
  stock: yup.number().typeError('Stoke should ba a number').required('Stock is Required'),
});

const AddInventory = () => {
  const { url } = useParams();
  const alertOptions = new AlertOptions();
  const { token } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(true);
  const [color, setColor] = useState([]);
  const [size, setSize] = useState([]);
  const [inventoryData, setInventoryData] = useState([]);

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema), mode: 'all' });

  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
        // await axios.post(getProductInventory, { slug: url }, { headers: { Authorization: token } });
        const [productInfoRes, inventoryRes] = await Promise.all([
          axios.post(sellerProductInfo, { slug: url }, { headers: { Authorization: token } }),
          axios.post(getProductInventory, { slug: url }, { headers: { Authorization: token } }),
        ]);
        if (productInfoRes.data.error === false) {
          const { color, size } = productInfoRes.data.product;
          setColor(color || []);
          setSize(size || []);
          setInventoryData(inventoryRes.data.inventory);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
  }, [token, url]);

  const onSubmit = async (data) => {
    const inventoryData = {
      color: data?.color,
      size: data?.size,
      stock: data?.stock,
    };
    try {
      setInventoryData((prev) => [...prev, inventoryData]);
      const { data: res } = await axios.post(insertProductInventory, { ...data, slug: url }, { headers: { Authorization: token } });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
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
        <div className="space-y-4">
          <Card bodyClass="p-4 md:p-6" title="Add Inventory" headerslot={<BackButton />}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 lg:col-span-4">
                  <Select
                    label={'Color'}
                    name={'color'}
                    register={register}
                    error={errors.color}
                    placeholder="Enter the Stock of Product"
                    options={color}
                    disabled={color.length === 0}
                  />
                </div>
                <div className="col-span-12 lg:col-span-4">
                  <Select
                    label={'Size'}
                    name={'size'}
                    register={register}
                    error={errors.size}
                    placeholder="Enter the Stock of Product"
                    options={size}
                    disabled={size.length === 0}
                  />
                </div>
                <div className="col-span-12 lg:col-span-4">
                  <Textinput label={'Stock'} name={'stock'} register={register} error={errors.stock} placeholder="Enter the Stock of Product" />
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
                  Add
                </button>
              </div>
            </form>
          </Card>

          <Card bodyClass="p-4 md:p-6" title="Inventory">
            {inventoryData.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-4 items-center">
                {inventoryData.map((item, index) => (
                  <div key={index} className="divide-y-2 space-y-1 border border-black-500 rounded-md p-4">
                    <div className="flex items-center justify-between px-2">
                      <span>Color</span>
                      <span>{item.color}</span>
                    </div>
                    <div className="flex items-center justify-between px-2">
                      <span>Size</span>
                      <span>{item.size || 'No Size'}</span>
                    </div>
                    <div className="flex items-center justify-between px-2">
                      <span>Stock</span>
                      <span>{item.stock}</span>
                    </div>
                    {/* <div className="flex items-center justify-between px-2">
                      <span>Inventory Code</span>
                      <span className="truncate max-w-16 md:max-w-fit">{item.code}</span>
                    </div> */}
                  </div>
                ))}
              </div>
            ) : (
              'No Inventory Added Yet!'
            )}
          </Card>
        </div>
      )}
    </>
  );
};

export default AddInventory;
