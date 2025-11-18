/* eslint-disable react/prop-types */
import { Icon } from "@iconify/react";

const Plan = ({ theme, data, handlePurchase, isSubmitting }) => {
  return (
    <div className="col-span-1 flex flex-col">
      <span className="col-span-1 flex justify-center items-center font-bold text-base lg:text-lg pb-1">
        {data?.plan_type}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 pb-4 font-bold text-lg lg:text-xl">
        {data?.charges_Type}: {data?.charges}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
        <Icon className="text-green-600" icon="icon-park-solid:correct" />
        {`${data?.storage}${data?.storage_Type}`}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
        <Icon className="text-green-600" icon="icon-park-solid:correct" />
        {data?.product_category}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
        <Icon className="text-green-600" icon="icon-park-solid:correct" />
        {data?.total_product_allowed}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
        {data?.monthly_sunday_bazar_streaming_videos === 0 ||
        data?.monthly_sunday_bazar_streaming_videos === "No" ? (
          <Icon className="text-red-600 my-1" icon="icomoon-free:cross" />
        ) : (
          <>
            <Icon className="text-green-600" icon="icon-park-solid:correct" />{" "}
            <span>{data?.monthly_sunday_bazar_streaming_videos}</span>
          </>
        )}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
        {data?.preferred_listing === 0 || data?.preferred_listing === "No" ? (
          <Icon className="text-red-600 my-1" icon="icomoon-free:cross" />
        ) : (
          <>
            <Icon className="text-green-600" icon="icon-park-solid:correct" />
            <span>{data?.preferred_listing}</span>
          </>
        )}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
        {data?.chat_support === 0 || data?.chat_support === "No" ? (
          <Icon className="text-red-600 my-1" icon="icomoon-free:cross" />
        ) : (
          <>
            <Icon className="text-green-600" icon="icon-park-solid:correct" />
            <span>{data?.chat_support}</span>
          </>
        )}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
        {data?.email_support === 0 || data?.email_support === "No" ? (
          <Icon className="text-red-600 my-1" icon="icomoon-free:cross" />
        ) : (
          <>
            <Icon className="text-green-600" icon="icon-park-solid:correct" />
            <span>{data?.email_support}</span>
          </>
        )}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
        <Icon className="text-green-600" icon="icon-park-solid:correct" />
        {data?.administration_panel}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
        {data?.streaming_upload === 0 || data?.streaming_upload === "No" ? (
          <Icon className="text-red-600 my-1" icon="icomoon-free:cross" />
        ) : (
          <>
            <Icon className="text-green-600" icon="icon-park-solid:correct" />
            <span>{data?.streaming_upload}</span>
          </>
        )}
      </span>
      <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
        {data?.sales_analysis_dashboard === 0 ||
        data?.sales_analysis_dashboard === "No" ? (
          <Icon className="text-red-600 my-1" icon="icomoon-free:cross" />
        ) : (
          <>
            <Icon className="text-green-600" icon="icon-park-solid:correct" />
            <span>{data?.sales_analysis_dashboard}</span>
          </>
        )}
      </span>
      {data?.for === "seller" && (
        <span className=" flex justify-center items-center gap-1 border-b-4 border-black-200 py-4 font-medium tracking-wide text-sm lg:text-base">
          {data?.shops_reach === 0 || data?.shops_reach === "No" ? (
            <Icon className="text-red-600 my-1" icon="icomoon-free:cross" />
          ) : (
            <>
              <Icon className="text-green-600" icon="icon-park-solid:correct" />
              <span className="w-[90%] text-ellipsis line-clamp-1">
                {data?.shops_reach}
              </span>
            </>
          )}
        </span>
      )}
      <button
        className={`mx-auto w-max px-4 ${
          theme ? "bg-white text-main" : "bg-main text-white"
        } justify-end items-end font-medium rounded-full mt-2 text-sm xl:text-base xl:mt-4 py-2 xl:py-3`}
        type="button"
        disabled={isSubmitting}
        onClick={() =>
          handlePurchase({ plan_id: data?.plan_id, planFor: data?.for })
        }
      >
        Get {data?.plan_type}
      </button>
    </div>
  );
};

export default Plan;
