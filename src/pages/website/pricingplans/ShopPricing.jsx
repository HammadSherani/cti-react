/* eslint-disable react/prop-types */
import Plan from "./Plan";

const ShopPricing = ({ handlePurchase, plans, isSubmitting }) => {
  const sellerPlans = plans;
  return (
    <div className="w-[100%] lg:mx-auto flex flex-col bg-white rounded-md lg:px-4 py-8 overflow-x-scroll xl:overflow-x-clip scrollbar">
      <div className="min-w-[800px] lg:min-w-[1100px] grid grid-cols-6">
        <div className="col-span-3 flex flex-col">
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full h-full tracking-wide " />
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full tracking-wide border-b-4 border-black-200 pb-4 font-bold text-lg lg:text-xl">
              Virtual Shop Monthly Charges
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Virtual Shop Storage - Videos / Images
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Product Category
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Total Products Allowed to Sell
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Monthly Sunday Bazar Streaming Videos
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Preferred Listing
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Chat Support
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Email Support
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Administration Panel
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Streaming upload
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Sales Analysis Dashboard
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full font-medium tracking-wide text-sm lg:text-base border-b-4 border-black-200 pb-4">
              Shops Reach
            </div>
          </div>
          <div className="w-full px-5 lg:px-10 pt-4">
            <div className="flex justify-center items-center w-full h-full tracking-wide " />
          </div>
        </div>
        {/* plans card */}
        <div className="col-span-3 grid grid-cols-3 gap-4 lg:gap-8 px-4 lg:px-8">
          {sellerPlans.map((item, index) => (
            <Plan
              isSubmitting={isSubmitting}
              handlePurchase={handlePurchase}
              key={index}
              data={item}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopPricing;
