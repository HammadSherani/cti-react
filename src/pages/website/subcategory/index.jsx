import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from '../../../components/websitePartials/productCard';
import { useDispatch } from 'react-redux';
import { fetchProducts, updateFilter } from '../../../store/product/slice';
import Loading from '../../../components/Loading';
import NoProduct from '../../../assets/images/vectors/download.png';
import axios from 'axios';
import { getSubCategories } from '../../../constant/apiRoutes';
import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import { handleError } from '../../../utils/function';
const SubCategory = () => {
  const { url } = useParams();
  const [data, setData] = useState({});
  const { products, isLoading } = useSelector((state) => state.product);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(updateFilter({ subcategorySlug: url }));
    dispatch(fetchProducts());
    const getData = async () => {
      try {
        const { data } = await axios.get(`${getSubCategories}/${url}`);
        if (data.error === false) {
          setData(data?.data);
        }
      } catch (error) {
        handleError(error);
      }
    };
    getData();
  }, [dispatch, url]);

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <div className="container my-5 lg:my-10">
            <Breadcrumbs previosLinks={[{ name: `${data?.category}`, link: `/category/${data?.slug}` }]} currentLink={data?.subcategory} />
            <div className="grid md:grid-cols-4 gap-5 bg-white p-2 sm:p-6 rounded-md">
              <div className="col-span-4 w-full flex flex-col gap-2">
                {/* <div className=" grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-4 py-2 sm:py-6 container-fluid w-[100%] overflow-hidden"> */}
                <h6 className="col-span-2 lg:col-span-5 text-2xl font-semibold">Products</h6>
                {products.length === 0 ? (
                  <div className="col-span-full w-full flex items-center justify-center py-8">
                    <img src={NoProduct} alt="" />
                  </div>
                ) : (
                  <div className="w-full flex flex-col gap-2">
                    <div className=" grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 py-8 container-fluid w-[100%] overflow-hidden">
                      {products.map((item, index) => (
                        <ProductCard key={index} data={item} className="!bg-slate-50" />
                      ))}
                    </div>
                  </div>
                )}
                {/* </div> */}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SubCategory;
