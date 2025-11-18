/* eslint-disable react/prop-types */
import { Rating } from "primereact/rating";
import Avatar from "../../../assets/images/avatar/NoProfile.png";
import { imgUrl } from "../../../constant/apiRoutes";
import moment from "moment";
import { useNavigate } from "react-router-dom";

const ReviewCard = ({ data }) => {
  const navigate = useNavigate();
  console.log(data);
  const handleError = (e) => {
    e.target.src = Avatar;
  };
  const handleClick = () => {
    switch (data.user_type) {
      case 3:
        navigate(`/reseller/${data?.profile?.url}`);
        break;
      case 2:
        navigate(`/seller/${data?.profile?.url}`);
        break;
      default:
        break;
    }
  };

  return (
    <div className="w-[100%] flex flex-col items-start text-black-900 bg-black-50 p-5">
      <div className="flex items-start gap-4">
        <button onClick={handleClick}>
          <img
            className="w-10 xs:w-14 sm:w-16 h-10 xs:h-14 sm:h-16 rounded-full"
            src={`${imgUrl}${data?.profile?.profile}`}
            alt="customer profile picture"
            onError={handleError}
          />
        </button>
        <div className="flex flex-col">
          <h5 className="text-sm xs:text-base sm:text-lg">
            {data?.profile?.name}
          </h5>
          <span className="text-[10px] xs:text-xs sm:text-sm">
            {moment(data?.time).fromNow()}
          </span>
        </div>
      </div>
      <Rating
        value={data?.rating}
        cancel={false}
        className="gap-1 mt-2"
        pt={{
          offIcon: { className: "!w-4 sm:!w-5 !h-3 sm:!h-4 " },
          onIcon: {
            className: "!w-4 sm:!w-5 !h-3 sm:!h-4 !text-yellow-400",
          },
        }}
      />
      <p className="text-[10px] xs:text-xs sm:text-sm mt-[2px] xs:mt-1 text-ellipsis line-clamp-4">
        {data?.review}
      </p>
      {/* <button className="text-blue-800 font-semibold text-[10px] xs:text-xs sm:text-sm mt-1 sm:mt-2 cursor-pointer">
        Continue Reading...
      </button> */}
    </div>
  );
};

export default ReviewCard;
