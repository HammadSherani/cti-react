import { Icon } from '@iconify/react';
import AboutImage from '../../../assets/images/banner/about us.jpg';
import AboutImage1 from '../../../assets/images/all-img/about-img-1.jpg';
import AboutImage2 from '../../../assets/images/all-img/about-img-2.jpg';
import FaqSection from '../../../components/websitePartials/faqs';

const About = () => {
  return (
    <>
      <div
        style={{ backgroundImage: `url(${AboutImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        className="w-full h-[250px] sm:h-[450px] "
      >
        {/* <div className="w-full h-full flex items-center justify-center text-white bg-black-500 bg-opacity-40">
          <div className="w-[90%] lg:w-[40%] sm:gap-2 flex flex-col items-center">
            <span className="font-semibold text-base sm:text-xl">About Us</span>
            <h2 className="text-xl sm:text-3xl font-semibold text-white">Do You Want To Know Us?</h2>
            <p className="text-sm sm:text-lg text-center font-medium">Let us introduce the furnob to you briefly, so you will have a better understanding of our quality</p>
          </div>
        </div> */}
      </div>
      <div className="container w-full flex flex-col gap-4 sm:gap-5 justify-center items-center my-5 sm:my-8 px-4 sm:px-8 py-6 sm:py-10">
        <h4 className="lg:w-[80%] text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center font-semibold">
          It is a long established fact that a reader will be distracted by the readable content.{' '}
        </h4>
        <p className="lg:w-[90%] text-sm sm:text-base md:text-lg text-center">
          Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.
          Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage,
        </p>
      </div>
      <div className="container lg:grid-cols-4 grid grid-cols-2 py-6 sm:py-8 place-items-center border-t border-black-300">
        <div className="flex flex-col justify-center my-6">
          <h6 className="text-lg md:text-3xl font-semibold text-center">1000+</h6>
          <p className="text-center font-medium">Tottal Products</p>
        </div>
        <div className="flex flex-col justify-center my-6">
          <h6 className="text-lg md:text-3xl font-semibold text-center">1130+</h6>
          <p className="text-center font-medium">Tottal Items</p>
        </div>
        <div className="flex flex-col justify-center my-6">
          <h6 className="text-lg md:text-3xl font-semibold text-center">1200+</h6>
          <p className="text-center font-medium">Tottal Customers</p>
        </div>
        <div className="flex flex-col my-6">
          <h6 className="text-lg md:text-3xl font-semibold text-center">15032+</h6>
          <p className="text-center font-medium">Tottal Reviews</p>
        </div>
      </div>
      <div className="container w-full grid grid-cols-12 gap-4 lg:gap-6 py-4">
        <div className="col-span-12 lg:col-span-8 w-full h-full">
          <img className="w-full object-cover object-center rounded-lg h-[300px] sm:h-[400px] md:h-[450px] lg:h-[550px]" src={AboutImage1} alt="about-image" />
        </div>
        <div className="col-span-12 lg:col-span-4 w-full h-full">
          <img className="w-full object-cover object-center rounded-lg h-[300px] sm:h-[400px] md:h-[450px] lg:h-[550px]" src={AboutImage2} alt="about image-2" />
        </div>
      </div>
      <div className="container my-8 overflow-hidden">
        <FaqSection />
      </div>
    </>
  );
};

export default About;
