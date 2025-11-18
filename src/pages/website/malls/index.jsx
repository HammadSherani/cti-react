import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { Paginator } from 'primereact/paginator';
import { Icon } from '@iconify/react';

import Breadcrumbs from '@/components/websitePartials/breadcrumb';
import Textinput from '@/components/ui/Textinput';
import Radio from '@/components/ui/Radio';
import { fetchMalls, updateFilter } from '@/store/mall/slice';

import NoProduct from '@/assets/images/vectors/download.png';
import useWidth from '@/hooks/useWidth';
import Loading from '@/components/Loading';
import MallCard from '../../../components/websitePartials/mallCard';
import { useDebounce } from 'primereact/hooks';
import AboutImage from '../../../assets/images/banner/product.jpg';

const Malls = () => {
  const dispatch = useDispatch();
  const {
    malls,
    isLoading,
    filter: { name, sort, rating },
  } = useSelector((state) => state.mall);
  const { token } = useSelector((state) => state.auth);
  const {
    width,
    breakpoints: { lg },
  } = useWidth();
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(10);
  const [filterMenu, setFilterMenu] = useState(false);
  const [mallName, debouncedValue, setMallName] = useDebounce(name, 500);
  const onPageChange = (event) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  useEffect(() => {
    dispatch(fetchMalls({ token }));
  }, [dispatch, token]);

  const handleChange = async (e) => {
    const { id, value, type, checked, name } = e.target;
    if (type === 'checkbox') {
      dispatch(updateFilter({ [id]: checked ? '1' : '0' }));
    } else if (type === 'radio') {
      dispatch(updateFilter({ [name]: value }));
    } else {
      dispatch(updateFilter({ [id]: value }));
    }
    dispatch(fetchMalls({ token }));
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

    dispatch(updateFilter({ name: debouncedValue === '' ? '0' : debouncedValue }));

    setTimeout(() => {
      dispatch(fetchMalls({ signal, token })); // Pass the signal to the fetchMalls function
    }, 1000);
  };
  handleInputChange.currentController = null;

  useEffect(() => {
    if (debouncedValue !== '0') handleInputChange();
  }, [debouncedValue]);

  return (
    <div>
      <div
        style={{ backgroundImage: `url(${AboutImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        className="w-full h-[250px] sm:h-[450px] "
      ></div>
      <div className="container relative mt-12 mb-24">
        <div className="grid grid-cols-1">
          <Breadcrumbs currentLink="Outlets" />
          <h1 className="col-span-4 lg:col-span-3 text-2xl lg:text-4xl mb-4">Outlets Listing</h1>
        </div>
        {isLoading ? (
          <Loading />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-4 ">
            <div className="col-span-1 lg:col-span-3 bg-white h-max p-4 xs:py-5 lg:pt-14 lg:pb-8 lg:px-10 rounded-md overflow-hidden">
              <div className="flex justify-between">
                <h6 className="text-lg">Filter Outlets Commerce</h6>
                <button type="button" onClick={() => setFilterMenu((prev) => !prev)} className="block lg:hidden">
                  <Icon icon={'ic:baseline-menu'} />
                </button>
              </div>
              {(filterMenu || width >= lg) && (
                <div data-aos="fade-up" className="grid grid-cols-1 gap-4 my-4">
                  <div className="col-span-1">
                    <Textinput id={'name'} onChange={(e) => setMallName(e.target.value)} label={'Search'} value={mallName === '0' ? '' : mallName} placeholder="Search Here..." />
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
                        wrapperClass=""
                        label={'5 Star'}
                        name={'rating'}
                        id={'5star'}
                        checked={parseInt(rating) === 5}
                        onChange={handleChange}
                        value={5}
                        activeClass={'ring-main dark:ring-main'}
                      />
                      <Radio
                        wrapperClass=""
                        label={'4 Star'}
                        name={'rating'}
                        id={'4star'}
                        checked={parseInt(rating) === 4}
                        onChange={handleChange}
                        value={4}
                        activeClass={'ring-main dark:ring-main'}
                      />
                      <Radio
                        wrapperClass=""
                        label={'3 Star'}
                        name={'rating'}
                        id={'3star'}
                        checked={parseInt(rating) === 3}
                        onChange={handleChange}
                        value={3}
                        activeClass={'ring-main dark:ring-main'}
                      />
                      <Radio
                        wrapperClass=""
                        label={'2 Star'}
                        name={'rating'}
                        id={'2star'}
                        checked={parseInt(rating) === 2}
                        onChange={handleChange}
                        value={2}
                        activeClass={'ring-main dark:ring-main'}
                      />
                      <Radio
                        wrapperClass=""
                        label={'1 Star'}
                        name={'rating'}
                        id={'1star'}
                        checked={parseInt(rating) === 1}
                        onChange={handleChange}
                        value={1}
                        activeClass={'ring-main dark:ring-main'}
                      />
                      <Radio
                        wrapperClass=""
                        label={'No Rating'}
                        name={'rating'}
                        id={'0star'}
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
            <div className="col-span-1 lg:col-span-7">
              {malls.length !== 0 && (
                <div className="grid grid-cols-1 md:grid-cols-1 gap-2 sm:gap-4">
                  {malls.map((item, index) => (
                    <MallCard data={item} key={index} allData={malls} isListingCard={true} />
                  ))}
                </div>
              )}
              {malls.length === 0 && (
                <div className="flex justify-center items-center h-[600px]">
                  <img src={NoProduct} alt="" />
                </div>
              )}
              {malls.length > 0 && <Paginator first={first} rows={rows} totalRecords={malls.length} onPageChange={onPageChange} className="bg-transparent" />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Malls;
