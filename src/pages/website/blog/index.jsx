import blogImg from '../../../assets/images/all-img/blog.jpg';
import { Icon } from '@iconify/react';
import Textarea from '../../../components/ui/Textarea';
import Textinput from '../../../components/ui/Textinput';
// import Checkbox from '../../../components/ui/Checkbox';
import { useEffect, useState } from 'react';
import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { getBlog, insertComment } from '../../../constant/apiRoutes';
import { useDispatch, useSelector } from 'react-redux';
import { handleError } from '../../../utils/function';
import Loading from '../../../components/Loading';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import Comment from './comment';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { openLoginModal } from '../../../store/modals/slice';

const commentSchema = yup.object({
  comment: yup.string().required('Comment is required'),
  name: yup.string().required('Name is required'),
  email: yup.string().email().required('Email is required'),
  website: yup.string(),
});

const Blog = () => {
  // const [isChecked, setIsChecked] = useState(false);
  // const categories = ['Cooking', 'Discount', 'Health', 'New', 'Trends'];
  const { url } = useParams();
  const { token } = useSelector((state) => state.auth);
  const [data, setData] = useState({});
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const alertOptions = new AlertOptions();
  const [comments, setComments] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(commentSchema), mode: 'onSubmit' });

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        const { data } = await axios.get(`${getBlog}/${url}`, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          setData(data.data);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, []);

  const onSubmit = async (data) => {
    if (!token) {
      dispatch(openLoginModal());
      return;
    }
    try {
      const { data: res } = await axios.post(insertComment, { ...data, slug: url }, { headers: { Authorization: token } });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  return isLoading ? (
    <Loading />
  ) : (
    <section className="container my-8">
      <Breadcrumbs currentLink={`${data?.blog?.slug}`} previosLinks={[{ name: 'blog', link: `/blog` }]} />
      <h1 className="px-3 sm:w-[90%] md:w-[80%] lg:w-[70%] sm:mx-auto text-lg sm:text-2xl md:text-3xl lg:text-4xl text-center">{data?.blog?.title}</h1>
      <div className=" grid grid-cols-12 gap-5 my-5 sm:my-8">
        <div className="col-span-12 lg:col-span-8 text-black-900">
          <div className="w-full h-[220px] sm:h-[350px] md:h-[400px] lg:h-[450px] rounded-t-md">
            <img className="w-full h-full object-cover rounded-t-md" src={data?.blog?.banner || blogImg} alt="blog banner" />
          </div>
          <div className="flex flex-col px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10 lg:py-12 rounded-b-md bg-white mb-8">
            <p className="mt-2 sm:mt-4 md:mt-6 lg:mt-8 text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: data?.blog?.longDescription }}></p>
            <div className="w-full flex items-center justify-between text-sm mt-2 sm:mt-4 lg:mt-6">
              <p className="flex items-center gap-2 hover:cursor-pointer" onClick={() => setComments(!comments)}>
                <span>Comments</span>
                <Icon icon="material-symbols:comment" />
              </p>
              <p className="flex items-center gap-2">
                <span>Share</span>
                <Icon icon="material-symbols:share" />
              </p>
            </div>
            {comments && (
              <Swiper
                // breakpoints={{
                //   280: { slidesPerView: 1 },
                //   350: { slidesPerView: 2 },
                //   640: { slidesPerView: 2 },
                //   768: { slidesPerView: 2.5 },
                //   1024: { slidesPerView: 3 },
                //   1280: { slidesPerView: 4 },
                // }}
                slidesPerView={2}
                spaceBetween={10}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                loop={true}
                // data-aos="fade-up"
                className="w-full !p-1"
              >
                {data?.comments?.map((comment, index) => (
                  <SwiperSlide key={index}>
                    <Comment data={comment} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>
          <div className=" px-4 sm:px-8 md:px-10 lg:px-14 py-6 sm:py-8 lg:py-12 rounded-md bg-white flex flex-col">
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold">Post a Comment</h3>
            <p className="mt-2 sm:mt-4 lg:mt-6 text-xs sm:text-sm md:text-base">Your email address will not be published. Required fields are marked *</p>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-2 sm:mt-3 grid grid-cols-3 gap-2 sm:gap-4">
              <Textarea classWrapper="col-span-3" label="Comment" placeholder={'Comment'} register={register} error={errors.comment} name={'comment'} required />
              <Textinput
                mainClassName="col-span-3 lg:col-span-1"
                label="Name"
                placeholder="Enter your name..."
                type="text"
                register={register}
                error={errors.name}
                name={'name'}
                required={true}
              />
              <Textinput
                mainClassName="col-span-3 lg:col-span-1"
                label="Email"
                placeholder="Enter your email"
                type="email"
                register={register}
                error={errors.email}
                name={'email'}
                required={true}
              />
              <Textinput mainClassName="col-span-3 lg:col-span-1" label="Website" placeholder="website" type="text" register={register} error={errors.website} name={'website'} />
              {/* <Checkbox
                value={isChecked}
                onChange={() => setIsChecked((prev) => !prev)}
                classWrapper="col-span-3"
                labelClass="text-xs sm:text-sm"
                label="Save my name, email, and website in this browser for the next time I comment."
              /> */}
              <button
                type="submit"
                className="col-span-3 py-2 lg:py-4 bg-black-600 hover:bg-black-700 transition-all duration-200 ease-in text-base font-semibold text-white rounded-full"
              >
                Post Comment
              </button>
            </form>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          <div className="lg:sticky top-[80px] flex flex-col gap-4 sm:gap-6 p-6  rounded-md bg-white">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold ">Related Posts</h3>
            {data?.relatedBlogs?.map((item, index) => (
              <Link key={index} to={`/blog/${item?.slug}`}>
                <div className="flex items-start gap-2 sm:gap-4 ">
                  <img className="w-[60px] sm:w-[80px] h-[60px] sm:h-[80px] object-cover rounded-md" src={item?.banner} alt="post image" />
                  <div className="flex flex-col">
                    <h6 className="text-[15px] sm:text-base md:text-lg lg:text-xl font-semibold">{item?.title}</h6>
                    <span className="text-[11px] sm:text-xs text-black-400">{item?.time}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
