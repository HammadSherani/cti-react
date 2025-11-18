import { useEffect, useState } from 'react';
import Breadcrumbs from '@/components/websitePartials/breadcrumb';
import Textinput from '@/components/ui/Textinput';
import Select from '../../../components/ui/Select';

import ProductCard from '@/components/websitePartials/productCard';
import { Paginator } from 'primereact/paginator';
import NoProduct from '@/assets/images/vectors/download.png';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '@/store/product/slice';
import Loading from '@/components/Loading';
import { setProducts, updateFilter } from '../../../store/product/slice';
import axios from 'axios';
import { getSubCategories, updateWishlist } from '../../../constant/apiRoutes';
import { Icon } from '@iconify/react';
import useWidth from '../../../hooks/useWidth';
import { openAlertModal, openLoginModal } from '../../../store/modals/slice';
import { handleError, optimisticUpdateWishlist } from '../../../utils/function';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import { useDebounce } from 'primereact/hooks';
import AboutImage from '../../../assets/images/banner/product.jpg';

const Product = () => {
  const alertOptions = new AlertOptions();
  const { token, userType } = useSelector((state) => state.auth);
  const { options } = useSelector((state) => state.categories);
  const {
    products,
    isLoading,
    filter: { categoryId, subcategoryId, keyword, maxPrice, minPrice },
  } = useSelector((state) => state.product);
  const [subCategories, setSubCategories] = useState([]);
  const [productFilters, debouncedValue, setProductFilters] = useDebounce(
    {
      keyword,
      maxPrice,
      minPrice,
    },
    500,
  );
  const dispatch = useDispatch();
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(10);
  const [filterMenu, setFilterMenu] = useState(false);
  const {
    width,
    breakpoints: { lg },
  } = useWidth();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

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

      if (id === 'categoryId' && value !== '0') {
        const { data } = await axios.post(getSubCategories, {
          categoryId: value,
        });
        if (data.error === false) {
          setSubCategories(data?.subcategory);
        }
      }
      if (id === 'categoryId' && value === '0') {
        setSubCategories([]);
        dispatch(updateFilter({ subcategoryId: '0' }));
      }
    }
    dispatch(fetchProducts());
  };

  const handleInputChange = () => {
    const controller = new AbortController();
    const signal = controller.signal;
    if (handleInputChange.currentController) {
      handleInputChange.currentController.abort();
    }
    handleInputChange.currentController = controller;
    dispatch(
      updateFilter({
        keyword: debouncedValue.keyword === '' ? '0' : debouncedValue.keyword,
        minPrice: debouncedValue.minPrice === '' ? '0' : debouncedValue.minPrice,
        maxPrice: debouncedValue.maxPrice === '' ? '0' : debouncedValue.maxPrice,
      }),
    );
    setTimeout(() => {
      dispatch(fetchProducts(signal));
    }, 1000);
  };
  handleInputChange.currentController = null;

  const onPageChange = (event) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  const handleWishlist = async ({ contentType, slug, data, wishlist }) => {
    try {
      if (!token) {
        dispatch(openLoginModal());
        return;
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

      dispatch(setProducts(updatedData));

      const { data: res } = await axios.post(updateWishlist, body, {
        headers: { Authorization: token },
      });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res?.message));
      } else {
        Swal.fire(alertOptions.error(res?.message));
      }
    } catch (error) {
      handleError(error);
    }
  };
  useEffect(() => {
    if (debouncedValue.keyword !== '0' || debouncedValue.minPrice !== '0' || debouncedValue.maxPrice !== '0') handleInputChange();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue.keyword, debouncedValue.minPrice, debouncedValue.maxPrice]);

  const handleDebounceValue = (e) => {
    const { id, value } = e.target;
    setProductFilters((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div>
      <div
        style={{ backgroundImage: `url(${AboutImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        className="w-full h-[250px] sm:h-[450px] "
      ></div>
      <div className="container mt-12 mb-24">
        <div className="grid grid-cols-1">
          <Breadcrumbs currentLink="Product" />
        </div>
        {isLoading ? (
          <Loading />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            <div className="w-full col-span-1 bg-white h-max p-4 xs:py-5 lg:py-6 lg:px-4 rounded-md">
              <div className={`w-[100%] flex justify-between items-center lg:hidden`}>
                <h6 className="text-base">Filter Products</h6>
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
                        onChange={handleDebounceValue}
                        label={'Name'}
                        value={productFilters.keyword === '0' ? '' : productFilters.keyword}
                        placeholder="Write Name Here..."
                      />
                    </div>
                    <div className="col-span-1">
                      <Select onChange={handleChange} label={'Category'} id={'categoryId'} options={options} placeholder="Select Category" value={categoryId} />
                    </div>
                    <div className="col-span-1">
                      <Select
                        onChange={handleChange}
                        label={'Sub Category'}
                        id={'subcategoryId'}
                        options={subCategories}
                        placeholder="Select Sub Category"
                        value={subcategoryId}
                        disabled={subCategories.length === 0}
                      />
                    </div>

                    <div className="col-span-1">
                      <label className="form-label">Price Range</label>
                      <div className="flex items-center gap-1">
                        <Textinput
                          type="number"
                          id={'minPrice'}
                          placeholder="min"
                          value={productFilters.minPrice === '0' ? '' : productFilters.minPrice}
                          onChange={handleDebounceValue}
                        />
                        <span className="">To</span>
                        <Textinput
                          type="number"
                          id={'maxPrice'}
                          placeholder="max"
                          value={productFilters.maxPrice === '0' ? '' : productFilters.maxPrice}
                          onChange={handleDebounceValue}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className=" col-span-1 lg:col-span-3 ">
              {products.length !== 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 my-4 sm:my-0">
                  {products.map((item, index) => (
                    <ProductCard key={index} data={item} allData={products} handleWishlist={handleWishlist} />
                  ))}
                </div>
              )}
              {products.length === 0 && (
                <div className="flex justify-center items-center h-[600px]">
                  <img src={NoProduct} alt="" />
                </div>
              )}
              {products.length > 0 && <Paginator first={first} rows={rows} totalRecords={products.length} onPageChange={onPageChange} className="bg-transparent" />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;
