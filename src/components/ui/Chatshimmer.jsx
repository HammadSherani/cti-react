const ChatShimmer = () => {
  return (
    <>
      <div className="block w-full py-5 focus:ring-0 outline-none cursor-pointer group transition-all duration-150 ">
        <div className="flex space-x-3 px-6 rtl:space-x-reverse animate-pulse">
          <div className="flex-none">
            <div className="h-10 w-10 rounded-full relative">
              <div className="block w-full h-full object-cover rounded-full bg-[#C4C4C4]" />
            </div>
          </div>
          <div className="flex-1 flex flex-col">
            <div className="flex-1 flex justify-between">
              <div className="h-[14px] w-1/2 bg-[#C4C4C4]" />
              <div className="h-[14px] w-1/3 bg-[#C4C4C4]" />
            </div>
            <div className="h-[14px] w-2/3 bg-[#C4C4C4]" />
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatShimmer;
