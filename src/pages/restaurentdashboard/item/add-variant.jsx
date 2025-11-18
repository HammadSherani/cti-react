import DashboardLoader from '../../../components/DashboardLoader';
import Card from '../../../components/ui/Card';
import Textinput from '../../../components/ui/Textinput';
import BackButton from '../../../components/ui/BackButton';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { handleError } from '../../../utils/function';
import axios from 'axios';
import { InsertRestaurantVariant, getRestaurantVariant } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';

const AddVarients = () => {
  const { token } = useSelector((state) => state.auth);
  const { url } = useParams();
  const alertOptions = new AlertOptions();

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [data, setData] = useState({
    flavour: [],
    size: [],
  });
  const [prices, setPrices] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.post(getRestaurantVariant, { slug: url }, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          setData(() => ({ flavour: data.item.flavour, size: data.item.size }));
          if (data?.item?.flavour && data?.item?.size) generatePriceState(data?.item?.flavour, data?.item?.size, data?.item?.variant);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };

    getData();

    return () => controller.abort();
  }, [url, token]);

  const generatePriceState = (flavours, sizes, variant) => {
    let priceState = {};
    flavours.forEach((flavour) => {
      sizes.forEach((size) => {
        priceState[`${flavour}-${size}`] = {
          price: variant ? variant.find((vrnt) => vrnt.flavour === flavour && vrnt.size === size).price : '',
          flavour,
          size,
        };
      });
    });
    setPrices(priceState);
  };

  const handlePriceChange = (key, value) => {
    setPrices((prevPrices) => ({
      ...prevPrices,
      [key]: {
        ...prevPrices[key],
        price: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const variant = Object.keys(prices).map((item) => {
        const price = parseInt(prices[item]?.price);
        const [flavour, size] = item.split('-');
        return { flavour, size, price };
      });

      const { data } = await axios.post(InsertRestaurantVariant, { slug: url, variant }, { headers: { Authorization: token } });
      if (data.error === false) {
        Swal.fire(alertOptions.success(data.message));
      }
    } catch (error) {
      handleError(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {isLoading ? (
        <DashboardLoader />
      ) : (
        <Card title={'Add Variants'} headerslot={<BackButton />}>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-12 gap-4">
              {data.flavour?.map((flavour) =>
                data.size?.map((size) => {
                  const key = `${flavour}-${size}`;
                  return (
                    <div key={key} className="col-span-6">
                      <Textinput
                        label={`${flavour} - ${size}`}
                        value={prices[key]?.price}
                        onChange={(e) => handlePriceChange(key, e.target.value)}
                        placeholder={`Please Insert Price for ${flavour} - ${size}`}
                        // type={'number'}
                        required
                      />
                    </div>
                  );
                }),
              )}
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

export default AddVarients;
