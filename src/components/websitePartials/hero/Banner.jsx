/* eslint-disable react/prop-types */
import { useState } from "react";
import { homeBannerRoute } from "../../../constant/apiRoutes";
import Modal from "../../ui/Modal";
const Banner = ({ data, className }) => {
  const [active, setActive] = useState(false);
  return (
    <div className={`w-[100%] h-[100%] ${className}`}>
      <img
        className="w-[100%] h-[100%] "
        // src={`${homeBannerRoute}/${data?.image}`}
        // alt={data?.image}
        src={data}
        onClick={() => setActive(true)}
      />
      <Modal
        title=""
        label="Banner"
        activeModal={active}
        onClose={() => setActive(false)}
        themeClass="bg-main p-2 xs:p-4"
        centered={true}
        noFade={false}
        className="max-w-xl md:max-w-3xl lg:max-w-7xl flex flex-col items-end justify-center "
      >
        <img
          className="w-full h-full object-cover rounded-md"
          src={data}
          // src={`${homeBannerRoute}/${data?.image}`}
          // alt={data?.image}
        />
        {/* <h4 className="mt-2 md:mt-4 text-lg md:text-2xl">
          Where does it come from?
        </h4>
        <p className="text-[10px] md:text-sm md:mt-2">
          Contrary to popular belief, Lorem Ipsum is not simply random text. It
          has roots in a piece of classical Latin literature from 45 BC, making
          it over 2000 years old. Richard McClintock, a Latin professor at
          Hampden-Sydney College in Virginia, looked up one of the more obscure
          Latin words, consectetur,
        </p> */}
      </Modal>
    </div>
  );
};

export default Banner;
