import { useCallback, useEffect, useState } from 'react';
import Breadcrumbs from '@/components/websitePartials/breadcrumb';
import Textinput from '@/components/ui/Textinput';
import Select from '../../../components/ui/Select';

import { Paginator } from 'primereact/paginator';
import NoProduct from '@/assets/images/vectors/download.png';
import { useSelector, useDispatch } from 'react-redux';
import { fetchItems } from '@/store/item/slice';
import Loading from '@/components/Loading';
import { setItems, updateFilter } from '../../../store/item/slice';
import axios from 'axios';
import { getSubtype, getType, updateWishlist } from '../../../constant/apiRoutes';
import { Icon } from '@iconify/react';
import useWidth from '../../../hooks/useWidth';
import ItemCard from '../../../components/websitePartials/itemCard';
import { handleError, optimisticUpdateWishlist } from '../../../utils/function';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import { openAlertModal, openLoginModal } from '../../../store/modals/slice';
import { useDebounce } from 'primereact/hooks';
import AboutImage from '../../../assets/images/banner/product.jpg';

const Items = () => {
  // const { options } = useSelector((state) => state.categories);
  const [options, setOptions] = useState([]);
  const { token, userType } = useSelector((state) => state.auth);
  const {
    items,
    isLoading,
    filter: { typeId, subtypeId, name, maxPrice, minPrice },
  } = useSelector((state) => state.item);
  const [subTypes, setSubTypes] = useState([]);
  const dispatch = useDispatch();
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(10);
  const [filterMenu, setFilterMenu] = useState(false);
  const alertOptions = new AlertOptions();
  const {
    width,
    breakpoints: { lg },
  } = useWidth();
  const [itemFilters, debouncedValue, setItemFilters] = useDebounce(
    {
      name,
      maxPrice,
      minPrice,
    },
    500,
  );
  const getTypes = useCallback(async () => {
    try {
      const { data } = await axios.get(getType, { headers: { Authorization: token } });
      if (data.error === false) {
        setOptions(data.type);
      } else {
        Swal.fire(alertOptions.error(data.message));
      }
    } catch (error) {
      handleError(error);
    }
  }, []);

  useEffect(() => {
    dispatch(fetchItems());
    getTypes();
  }, [dispatch, getTypes]);

  useEffect(() => {
    if (width > lg) {
      setFilterMenu(true);
    }
  }, [lg, width]);

  const handleChange = async (e) => {
    const { id, value, type, checked } = e.target;
    if (type === 'checkbox') {
      dispatch(updateFilter({ [id]: checked ? '1' : '0' }));
    } else {
      dispatch(updateFilter({ [id]: value }));

      if (id === 'typeId' && value !== '0') {
        const { data } = await axios.post(getSubtype, {
          typeId: value,
        });
        if (data.error === false) {
          setSubTypes(data.subtype);
        }
      }
      if (id === 'typeId' && value === '0') {
        setSubTypes([]);
        dispatch(updateFilter({ subtypeId: '0' }));
      }
    }
    dispatch(fetchItems());
  };

  const handleInputChange = () => {
    // const { id, value } = e.target;

    // Create an AbortController and its associated signal
    const controller = new AbortController();
    const signal = controller.signal;

    // If there is an existing request, abort it
    if (handleInputChange.currentController) {
      handleInputChange.currentController.abort();
    }

    // Store the current controller for future reference
    handleInputChange.currentController = controller;

    dispatch(
      updateFilter({
        maxPrice: debouncedValue.maxPrice === '' ? '0' : debouncedValue.maxPrice,
        minPrice: debouncedValue.minPrice === '' ? '0' : debouncedValue.minPrice,
      }),
    );

    setTimeout(() => {
      dispatch(fetchItems(signal)); // Pass the signal to the fetchItems function
    }, 1000);
  };

  const handleKeywordChange = () => {
    // Create an AbortController and its associated signal
    const controller = new AbortController();
    const signal = controller.signal;

    // If there is an existing request, abort it
    if (handleInputChange.currentController) {
      handleInputChange.currentController.abort();
    }

    // Store the current controller for future reference
    handleInputChange.currentController = controller;

    dispatch(updateFilter({ name: debouncedValue.name === '' ? '0' : debouncedValue.name }));

    setTimeout(() => {
      dispatch(fetchItems(signal)); // Pass the signal to the fetchItems function
    }, 1000);
  };
  handleInputChange.currentController = null;

  useEffect(() => {
    if (debouncedValue.name !== '0' || itemFilters.name !== debouncedValue.name) handleKeywordChange();
  }, [debouncedValue.name]);

  useEffect(() => {
    if (debouncedValue.minPrice !== '0' || debouncedValue.maxPrice !== '0') handleInputChange();
  }, [debouncedValue.minPrice, debouncedValue.maxPrice]);

  const onPageChange = (event) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  const handleWishlist = async ({ contentType, slug, data, wishlist }) => {
    try {
      if (!token) {
        dispatch(openLoginModal());
      }
      if (userType !== 1) {
        dispatch(openAlertModal());
        return;
      }

      const body = {
        contentType,
        slug,
      };

      const updatedData = optimisticUpdateWishlist(slug, wishlist, data);

      dispatch(setItems(updatedData));

      const { data: res } = await axios.post(updateWishlist, body, { headers: { Authorization: token } });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <div>
      <div
        style={{ backgroundImage: `url(${AboutImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        className="w-full h-[250px] sm:h-[450px] "
      ></div>
      <div className="container mt-12 mb-24">
        <div className="grid grid-cols-1">
          <Breadcrumbs currentLink="Item" />
        </div>
        {isLoading ? (
          <Loading />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            <div className="w-full col-span-1 bg-white h-max p-4 xs:py-5 lg:py-6 lg:px-4 rounded-md">
              <div className={`w-[100%] flex justify-between items-center lg:hidden`}>
                <h6 className="text-base">Filter Items</h6>
                <button type="button" onClick={() => setFilterMenu((prev) => !prev)} className="block lg:hidden">
                  <Icon icon={'ic:baseline-menu'} />
                </button>
              </div>
              {(filterMenu || width >= lg) && (
                <div data-aos="fade-up" className="w-[100%] mt-5 lg:mt-2">
                  <h6 className="text-base">Tell Us What You Want</h6>
                  <div className="grid grid-cols-1 gap-4 my-4">
                    <div className="col-span-1">
                      <Textinput
                        id={'keyword'}
                        onChange={(e) => setItemFilters((prev) => ({ ...prev, name: e.target.value }))}
                        label={'Name'}
                        value={itemFilters.name === '0' ? '' : itemFilters.name}
                        placeholder="Write Name Here..."
                      />
                    </div>
                    <div className="col-span-1">
                      <Select onChange={handleChange} label={'Type'} id={'typeId'} options={options} placeholder="Select Type" value={typeId} />
                    </div>
                    <div className="col-span-1">
                      <Select
                        onChange={handleChange}
                        label={'Sub Type'}
                        id={'subtypeId'}
                        options={subTypes}
                        placeholder="Select Sub Type"
                        value={subtypeId}
                        disabled={subTypes.length === 0}
                      />
                    </div>
                    <div className="col-span-1">
                      <label className="form-label">Price Range</label>
                      <div className="flex items-center gap-1">
                        <Textinput
                          type="number"
                          id={'minPrice'}
                          placeholder="min"
                          value={itemFilters.minPrice === '0' ? '' : itemFilters.minPrice}
                          onChange={(e) => setItemFilters((prev) => ({ ...prev, minPrice: e.target.value }))}
                        />
                        <span className="">To</span>
                        <Textinput
                          type="number"
                          id={'maxPrice'}
                          placeholder="max"
                          value={itemFilters.maxPrice === '0' ? '' : itemFilters.maxPrice}
                          onChange={(e) => setItemFilters((prev) => ({ ...prev, maxPrice: e.target.value }))}
                        />
                      </div>
                    </div>
                    {/* <div className="col-span-1">
                    <span className="form-label">Suggested For You</span>
                    <div className="flex flex-col gap-1 mt-4 ">
                      <Checkbox label={'Top Rated'} id="top_rated" onChange={handleChange} value={top_rated !== '0'} />
                      <Checkbox label={'Most Viewed'} onChange={handleChange} id="most_viewed" value={most_viewed !== '0'} />
                      <Checkbox label={"Popular"} onChange={() => {}} value={false} />
                    </div>
                  </div> */}
                  </div>
                </div>
              )}
            </div>
            <div className=" col-span-1 lg:col-span-3 ">
              {items?.length !== 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-2 sm:gap-4 my-4 sm:my-0">
                  {items?.map((item, index) => (
                    <ItemCard key={index} item={item} allData={items} handleWishlist={handleWishlist} />
                  ))}
                </div>
              )}
              {items?.length === 0 && (
                <div className="flex justify-center items-center h-[600px]">
                  <img src={NoProduct} alt="" />
                </div>
              )}
              {items?.length > 0 && <Paginator first={first} rows={rows} totalRecords={items?.length} onPageChange={onPageChange} className="bg-transparent" />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Items;
