/* eslint-disable react-hooks/exhaustive-deps */
import { SellerCategoryUpdate, getSellerCategories } from '../../../constant/apiRoutes';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import Card from '@/components/ui/Card';
import axios from 'axios';
import DashboardLoader from '@/components/DashboardLoader';
import { Button } from 'primereact/button';
import { handleError } from '@/utils/function';
import SweetAlert from 'sweetalert2';
import { confirmOptions } from '../../../constant/contants';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
const Category = () => {
  const { categories } = useSelector((state) => state.categories);
  const auth = useSelector((state) => state.auth);
  const alertOptions = new AlertOptions();
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const getData = async () => {
    try {
      setIsLoading(true);
      const { data } = await axios.get(getSellerCategories, {
        headers: { Authorization: auth.token },
      });
      if (data.error === false) {
        setSelectedCategories(data.data.category);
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

  const onCategoryChange = (category) => {
    let _selectedCategories = [...selectedCategories];

    if (_selectedCategories.includes(category.id)) _selectedCategories = _selectedCategories.filter((item) => item.id !== category.id);
    else _selectedCategories.push(category);

    setSelectedCategories(_selectedCategories);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      SweetAlert.fire(confirmOptions).then(async (response) => {
        if (response.isConfirmed) {
          const selected = selectedCategories.map((category) => category.id);

          const { data } = await axios.post(SellerCategoryUpdate, { categoryIds: selected }, { headers: { Authorization: auth.token } });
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
          <Card titleClass="" bodyClass="p-4 lg:p-6" title={"Categories"}>
            <div className="grid grid-cols-12 gap-4">
              {categories.map((category) => {
                const isSelected = selectedCategories.some(
                  (item) => item.id === category.id
                );

                return (
                  <div
                    key={category.id}
                    className="col-span-6 sm:col-span-4 md:col-span-3 flex items-center md:gap-2 text-xs md:text-xm xl:text-base"
                  >
                    <Button
                      type="button"
                      label={category.name}
                      onClick={() => {
                        if (isSelected) {
                          // unselect (remove from selectedCategories)
                          onCategoryChange(
                            selectedCategories.filter((item) => item.id !== category.id)
                          );
                        } else {
                          // select (add to selectedCategories)
                          onCategoryChange([...selectedCategories, category]);
                        }
                      }}
                      className={`${isSelected ? "bg-main text-white" : "bg-gray-100"
                        } p-2 w-full`}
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
