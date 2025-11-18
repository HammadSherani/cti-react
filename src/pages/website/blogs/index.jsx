import { useEffect, useState } from 'react';
import BlogCard from '../../../components/websitePartials/blogCard';
import { handleError } from '../../../utils/function';
import axios from 'axios';
import { getBlogs } from '../../../constant/apiRoutes';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import Loading from '../../../components/Loading';
import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import Select from '../../../components/ui/Select';
import Textinput from '../../../components/ui/Textinput';
import { fetchBlogs, updateFilter } from '../../../store/blog/slice';

const Blogs = () => {
  // const [data, setData] = useState([]);
  // const [isLoading, setIsLoading] = useState(true);
  const {
    blogs: data,
    categories,
    isLoading,
    filter: { category, title },
  } = useSelector((state) => state.blog);
  const { token } = useSelector((state) => state.auth);
  const alertOptions = new AlertOptions();
  const dispatch = useDispatch();

  useEffect(() => {
    // const controller = new AbortController();
    // const getData = async () => {
    //   try {
    //     const { data } = await axios.post(getBlogs, { headers: { Authorization: token }, signal: controller.signal });
    //     if (data.error === false) {
    //       setData(data);
    //     } else {
    //       Swal.fire(alertOptions.error(data.message));
    //     }
    //   } catch (error) {
    //     handleError(error);
    //   } finally {
    //     setIsLoading(false);
    //   }
    // };
    // getData();
    // return () => controller.abort();
    dispatch(fetchBlogs({ token }));
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    dispatch(updateFilter({ [id]: value }));
    dispatch(fetchBlogs({ token }));
  };

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <div className="container mt-12 mb-24">
          <div className="grid grid-cols-1">
            <Breadcrumbs currentLink="Blogs" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="w-full col-span-1  bg-white h-max p-4 xs:py-5 lg:py-10 lg:px-6 rounded-md shadow-md">
              <div className={`w-full flex justify-between items-center`}>
                <h1 className="text-base">Filter Blogs</h1>
                {/* <button type="button" onClick={() => setFilterMenu((prev) => !prev)} className="block lg:hidden">
                  <Icon icon={'ic:baseline-menu'} />
                </button> */}
              </div>
              <div className="w-[100%] mt-5">
                {/* <h2 className="text-base">Tell Us What You Want</h2> */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 my-4">
                  <div className="col-span-1">
                    <Textinput onChange={handleChange} label={'Search'} placeholder="Search Keywords Here..." id={'title'} value={title === '0' ? '' : title} />
                  </div>
                  <div className="col-span-1">
                    <Select
                      onChange={handleChange}
                      label={'Category'}
                      placeholder="select category"
                      options={categories}
                      value={category === '0' ? '' : category}
                      id={'category'}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-3 grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 mt-4 lg:mt-0">
              {data?.map((item, index) => (
                // {Array.from({ length: 12 }, (_, index) => (
                <BlogCard key={index} data={item} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Blogs;
