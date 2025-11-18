/* eslint-disable react-hooks/exhaustive-deps */
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getSubCategories, updateWishlist } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import ProductCard from '../../../components/websitePartials/productCard';
import { useDispatch } from 'react-redux';
import { fetchProducts, setProducts, updateFilter } from '../../../store/product/slice';
import Loading from '../../../components/Loading';
import { handleError } from '@/utils/function';
import { openAlertModal, openLoginModal } from '../../../store/modals/slice';
import { optimisticUpdateWishlist } from '../../../utils/function';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import { Icon } from '@iconify/react/dist/iconify.js';
import NoProduct from '../../../assets/images/vectors/download.png';

const Category = () => {
  const alertOptions = new AlertOptions();
  const { url } = useParams();
  const [data, setData] = useState([]);
  const [isLoading, setisLoading] = useState(false);
  const { token, userType } = useSelector((state) => state.auth);
  const { products } = useSelector((state) => state.product);
  const dispatch = useDispatch();

  const getData = async () => {
    try {
      setisLoading(true);
      dispatch(updateFilter({ categorySlug: url, subcategorySlug: '0' }));
      dispatch(fetchProducts());
      const { data } = await axios.post(getSubCategories, {
        categorySlug: url,
      });
      if (data.error === false) {
        setData(data?.subcategory || []);
      }
    } catch (error) {
      handleError(error);
    } finally {
      setisLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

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

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <div className="container my-10">
            <h3 className=" text-xl sm:text-lg md:text-xl lg:text-2xl mb-2 sm:mb-5">Sub Categories</h3>
            <div className="">
              <Swiper
                className="w-full h-full  !p-1"
                breakpoints={{
                  280: { slidesPerView: 1.8, spaceBetween: 8 },
                  425: { slidesPerView: 2, spaceBetween: 10 },
                  500: { slidesPerView: 2.5, spaceBetween: 10 },
                  640: { slidesPerView: 3, spaceBetween: 14 },
                  768: { slidesPerView: 3.2, spaceBetween: 14 },
                  1024: { slidesPerView: 3.5, spaceBetween: 16 },
                  1280: { slidesPerView: 5, spaceBetween: 16 },
                }}
                autoplay={{
                  delay: 1500,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                loop
              >
                {data.map((item, index) => (
                  <SwiperSlide key={index}>
                    <Link to={`/subcategory/${item?.slug}`} className=" ">
                      <div className="flex justify-center items-center gap-2  group cursor-pointer shadow rounded-lg bg-white border border-white hover:border-main ransition-all duration-200 ease-in px-3 sm:px-4 py-6 sm:py-8">
                        {/* <img className="w-7 sm:w-10 md:w-12 h-7 sm:h-10 md:h-12 transition-all duration-300 ease-in-out" src={item?.icon} alt={item?.name} /> */}
                        <Icon icon={'material-symbols-light:category-rounded'} />
                        <span className="truncate text-xs sm:text-sm md:text-base font-medium">{item?.name || 'Subcategory Name'}</span>
                      </div>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className=" my-5 md:my-8">
              <div className="grid grid-cols-4 gap-5 bg-white p-2 sm:p-6 rounded-md">
                <div className="col-span-4 w-full flex flex-col gap-2">
                  <div className=" grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-4 py-2 sm:py-6 container-fluid w-[100%] overflow-hidden">
                    <h6 className="col-span-2 lg:col-span-5 text-2xl font-semibold">Products</h6>
                    {products.length === 0 ? (
                      <div className="col-span-5 justify-self-center items-center py-8">
                        <img src={NoProduct} alt="" />
                      </div>
                    ) : (
                      products?.map((item, index) => <ProductCard className="!bg-black-50" key={index} data={item} allData={products} handleWishlist={handleWishlist} />)
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Category;
