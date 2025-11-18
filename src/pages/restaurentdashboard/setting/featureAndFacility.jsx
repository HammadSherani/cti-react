import { ListBox } from 'primereact/listbox';
import { pillsColor, restaurantFacilities, restaurantFeatures } from '../../../constant/data';
import { Icon } from '@iconify/react/dist/iconify.js';
import { useEffect, useState } from 'react';
import { getResellerProfile, updateRestaurantFeaturesAndFacilities } from '../../../constant/apiRoutes';
import axios from 'axios';
import { useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import { handleError } from '../../../utils/function';
import FormLoader from '../../../components/FormLoader';

const featureTemplate = (option) => {
  return (
    <div className="flex items-center gap-3">
      <Icon icon={option.icon} />
      <span>{option.name}</span>
    </div>
  );
};

function FeatureAndFacility() {
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [selectedFacilities, setSelectedFacilities] = useState([]);
  const { token } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const alertOptions = new AlertOptions();

  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(getResellerProfile, {
          headers: { Authorization: token },
        });
        if (data.error === false) {
          setSelectedFeatures(data?.profile?.feature || []);
          setSelectedFacilities(data?.profile?.facility || []);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
  }, []);
  const onSubmit = async () => {
    try {
      const { data } = await axios.post(
        updateRestaurantFeaturesAndFacilities,
        {
          facility: selectedFacilities,
          feature: selectedFeatures,
        },
        {
          headers: {
            Authorization: token,
          },
        },
      );
      if (data.error === false) {
        Swal.fire(alertOptions.success(data.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <>
      {isLoading ? (
        <FormLoader />
      ) : (
        <>
          <div className="flex gap-8 w-full items-center flex-wrap md:flex-nowrap">
            <div className="space-y-2 md:basis-1/3">
              <label htmlFor="features">Features (Select Suitable Features of your Restaurant)</label>
              <ListBox
                onChange={(e) => setSelectedFeatures(e.value)}
                value={selectedFeatures}
                filter
                optionLabel="name"
                options={restaurantFeatures}
                itemTemplate={featureTemplate}
                className=""
                listStyle={{ maxHeight: '180px' }}
                multiple
              />
            </div>
            <div className="flex gap-4 flex-wrap md:basis-2/3">
              {selectedFeatures.map((feature, index) => (
                <div key={feature.name} className={`whitespace-nowrap rounded-md text-xs sm:text-sm flex items-center gap-2 px-2 py-1.5 ${pillsColor[index % 4]}`}>
                  <Icon icon={feature.icon} />
                  <span className="truncate font-semibold">{feature.name}</span>
                </div>
              ))}
            </div>
          </div>
          <hr className="my-8" />
          <div className="flex gap-8 w-full items-center flex-wrap md:flex-nowrap">
            <div className="space-y-2 md:basis-1/3">
              <label htmlFor="features">Facilities (Select Suitable Facilities of your Restaurant)</label>
              <ListBox
                onChange={(e) => setSelectedFacilities(e.value)}
                value={selectedFacilities}
                filter
                optionLabel="name"
                options={restaurantFacilities}
                className=""
                listStyle={{ maxHeight: '180px' }}
                multiple
              />
            </div>
            <div className="flex gap-6 flex-wrap md:basis-2/3">
              {selectedFacilities.map((facility, index) => (
                <Icon icon={facility.icon} key={index} />
              ))}
            </div>
          </div>
          <div className="w-full flex justify-end">
            <button onClick={onSubmit} className="btn btn-primary">
              Submit
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default FeatureAndFacility;
