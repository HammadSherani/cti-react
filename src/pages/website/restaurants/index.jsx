import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { Paginator } from 'primereact/paginator';
import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';

import Breadcrumbs from '@/components/websitePartials/breadcrumb';
import Textinput from '@/components/ui/Textinput';
import Checkbox from '@/components/ui/Checkbox';
import Radio from '@/components/ui/Radio';
import RestaurantCard from '@/components/websitePartials/restaurantCard';
import { fetchResellers, updateFIlter } from '@/store/reseller/slice';

import { reseller } from '@/constant/data';
import NoProduct from '@/assets/images/vectors/download.png';
import useWidth from '@/hooks/useWidth';
import Loading from '@/components/Loading';
import { useDebounce } from 'primereact/hooks';

const Restaurants = () => {
  const dispatch = useDispatch();
  const {
    resellers,
    isloading,
    filter: { name, verified, sort, rating },
  } = useSelector((state) => state.reseller);
  const { token } = useSelector((state) => state.auth);
  const {
    width,
    breakpoints: { lg },
  } = useWidth();
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(10);
  const [filterMenu, setFilterMenu] = useState(false);
  const onPageChange = (event) => {
    setFirst(event.first);
    setRows(event.rows);
  };
  const [restaurantName, debouncedValue, setRestaurantName] = useDebounce(name, 500);

  useEffect(() => {
    dispatch(fetchResellers({ token }));
  }, [dispatch, token]);

  const handleChange = async (e) => {
    const { id, value, type, checked, name } = e.target;
    if (type === 'checkbox') {
      dispatch(updateFIlter({ [id]: checked ? '1' : '0' }));
    } else if (type === 'radio') {
      dispatch(updateFIlter({ [name]: value }));
    } else {
      dispatch(updateFIlter({ [id]: value }));
    }
    dispatch(fetchResellers({ token }));
  };

  const handleInputChange = () => {
    if (debouncedValue === ' ') return;

    // Create an AbortController and its associated signal
    const controller = new AbortController();
    const signal = controller.signal;

    // If there is an existing request, abort it
    if (handleInputChange.currentController) {
      handleInputChange.currentController.abort();
    }

    // Store the current controller for future reference
    handleInputChange.currentController = controller;

    dispatch(updateFIlter({ name: debouncedValue === '' ? '0' : debouncedValue }));

    setTimeout(() => {
      dispatch(fetchResellers({ signal, token })); // Pass the signal to the fetchProducts function
    }, 1000);
  };
  handleInputChange.currentController = null;

  useEffect(() => {
    if (debouncedValue !== '0' || restaurantName !== debouncedValue) handleInputChange();
  }, [debouncedValue]);

  return (
    <div className="container relative mt-12 mb-24">
      <div className="grid grid-cols-1">
        <Breadcrumbs currentLink="Restaurants" />
        <div className="w-full flex justify-between items-center mb-4 gap-2 flex-wrap">
          <h1 className="col-span-4 lg:col-span-3 text-2xl lg:text-4xl">Restaurants Listing</h1>
          <Link className="text-xs xs:text-base text-white font-semibold tracking-wide z-50 py-2 px-2 xs:px-4 rounded-md bg-main flex items-center gap-1" to="/restaurant/signup">
            Become a Restaurant <Icon icon="uil:plus" />
          </Link>
        </div>
      </div>
      {isloading ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 ">
          <div className="col-span-1 bg-white h-max p-4 xs:py-5 lg:py-6 lg:px-4 rounded-md overflow-hidden">
            <div className="flex justify-between">
              <h6 className="text-lg">Filter Restaurants</h6>
              <button type="button" onClick={() => setFilterMenu((prev) => !prev)} className="block lg:hidden">
                <Icon icon={'ic:baseline-menu'} />
              </button>
            </div>
            {(filterMenu || width >= lg) && (
              <div data-aos="fade-up" className="grid grid-cols-1 gap-4 my-4">
                <div className="col-span-1">
                  <Textinput
                    id={'name'}
                    onChange={(e) => setRestaurantName(e.target.value)}
                    label={'Search'}
                    value={restaurantName === '0' ? '' : restaurantName}
                    placeholder="Search Here..."
                  />
                </div>
                <div className="col-span-1">
                  <span className="form-label">Verified Restaurants</span>
                  <div className="flex flex-col gap-1 mt-4 ">
                    <Checkbox label={'Verified'} id={'verified'} onChange={handleChange} value={verified === '0' ? false : true} />
                  </div>
                </div>
                <div className="col-span-1">
                  <span className="form-label">Sort By</span>
                  <div className="flex flex-wrap gap-4">
                    <Radio label={'Newest'} name={'sort'} checked={sort === 'desc'} onChange={handleChange} value={'desc'} activeClass={'ring-main dark:ring-main'} />
                    <Radio label={'Oldest'} name={'sort'} checked={sort === 'asc'} onChange={handleChange} value={'asc'} activeClass={'ring-main dark:ring-main'} />
                  </div>
                </div>
                <div className="col-span-1">
                  <span className="form-label">Filter By Rating</span>
                  <div className="flex flex-col">
                    <Radio
                      label={'5 Star'}
                      name={'rating'}
                      id={'5star'}
                      checked={parseInt(rating) === 5}
                      onChange={handleChange}
                      value={5}
                      activeClass={'ring-main dark:ring-main'}
                    />
                    <Radio
                      label={'4 Star'}
                      name={'rating'}
                      id={'4star'}
                      checked={parseInt(rating) === 4}
                      onChange={handleChange}
                      value={4}
                      activeClass={'ring-main dark:ring-main'}
                    />
                    <Radio
                      label={'3 Star'}
                      name={'rating'}
                      id={'3star'}
                      checked={parseInt(rating) === 3}
                      onChange={handleChange}
                      value={3}
                      activeClass={'ring-main dark:ring-main'}
                    />
                    <Radio
                      label={'2 Star'}
                      name={'rating'}
                      id={'2star'}
                      checked={parseInt(rating) === 2}
                      onChange={handleChange}
                      value={2}
                      activeClass={'ring-main dark:ring-main'}
                    />
                    <Radio
                      label={'1 Star'}
                      name={'rating'}
                      id={'1star'}
                      checked={parseInt(rating) === 1}
                      onChange={handleChange}
                      value={1}
                      activeClass={'ring-main dark:ring-main'}
                    />
                    <Radio
                      label={'No Reviews'}
                      name={'rating'}
                      id={'noreview'}
                      checked={parseInt(rating) === 0}
                      onChange={handleChange}
                      value={0}
                      activeClass={'ring-main dark:ring-main'}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="col-span-1 lg:col-span-3">
            {reseller.length !== 0 && (
              <div className="grid grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-4">
                {resellers.map((item, index) => (
                  <RestaurantCard data={item} key={index} allData={resellers} isListingCard={true} />
                ))}
              </div>
            )}
            {reseller.length === 0 && (
              <div className="flex justify-center items-center h-[600px]">
                <img src={NoProduct} alt="" />
              </div>
            )}
            {reseller.length > 0 && <Paginator first={first} rows={rows} totalRecords={reseller.length} onPageChange={onPageChange} className="bg-transparent" />}
          </div>
        </div>
      )}
    </div>
  );
};

export default Restaurants;
