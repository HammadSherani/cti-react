import loader from '../assets/images/logo/logo-light.png';

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center app_height relative">
      <span className="loader2"></span>
      <img className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-[100px] " src={loader} alt="" />
    </div>
  );
};

export default Loading;
