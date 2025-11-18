/* eslint-disable react-hooks/exhaustive-deps */
import { RestuarentCategoryUpdate, getRestuarentCategories, getType } from '../../../constant/apiRoutes';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import Card from '@/components/ui/Card';
import axios from 'axios';
import DashboardLoader from '@/components/DashboardLoader';
import { handleError } from '@/utils/function';
import SweetAlert from 'sweetalert2';
import { confirmOptions } from '../../../constant/contants';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import { Button } from 'primereact/button';

const Category = () => {
  const auth = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(true);
  const [type, setType] = useState([]);
  const [selectedType, setSelectedType] = useState([]);
  const alertOptions = new AlertOptions();

  const getData = async () => {
    try {
      setIsLoading(true);
      const { data: type } = await axios.get(getType);
      if (type.error === false) {
        setType(type.type || []);
      }

      const { data } = await axios.get(getRestuarentCategories, {
        headers: { Authorization: auth.token },
      });
      if (data.error === false) {
        setSelectedType(data.data.type);
      } else {
        Swal.fire(alertOptions.error(data.message));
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

  const onTypeChange = (category) => {
    let _selectedType = [...selectedType];

    if (_selectedType.includes(category.id)) _selectedType = _selectedType.filter((item) => item.id !== category.id);
    else _selectedType.push(category);

    setSelectedType(_selectedType);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      SweetAlert.fire(confirmOptions).then(async (response) => {
        if (response.isConfirmed) {
          const selected = selectedType.map((item) => item.id);

          const { data } = await axios.post(RestuarentCategoryUpdate, { typeIds: selected }, { headers: { Authorization: auth.token } });
          if (data.error === false) {
            Swal.fire(alertOptions.success(data.message));
          } else {
            Swal.fire(alertOptions.error(data.message));
          }
        }
      });
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <>
      {isLoading ? (
        <DashboardLoader />
      ) : (
        <form onSubmit={handleSubmit}>
          <Card titleClass="" bodyClass="p-4 lg:p-6" title={'Type'}>
            <div className="grid grid-cols-12 gap-4">
              {type.map((item) => {
                return (
                  <div key={item.id} className="col-span-6 sm:col-span-4 md:col-span-3 flex items-center md:gap-2 text-xs md:text-xm xl:text-base outline-none">
                    <Button
                      type="button"
                      label={item.name}
                      onClick={() => onTypeChange(item)}
                      className={`${!selectedType.some((value) => value.id === item.id) ? 'bg-gray-100' : 'bg-main text-white'} p-2 w-full`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end mt-4">
              <button type="submit" className="btn btn-primary">
                Update
              </button>
            </div>
          </Card>
        </form>
      )}
    </>
  );
};

export default Category;
