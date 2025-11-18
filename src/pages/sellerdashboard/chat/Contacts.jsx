/* eslint-disable react/prop-types */
import { useDispatch } from "react-redux";
import { openChat } from "@/store/chat/slice";
import moment from "moment";
import Avatar from "@/assets/images/avatar/avatar.png";
import { profileLinks } from "../../../constant/data";

const Contacts = ({ contact }) => {
  
  const dispatch = useDispatch();
  return (
    <div
      className="block w-full py-5 focus:ring-0 outline-none cursor-pointer group transition-all duration-150 hover:bg-slate-100 dark:hover:bg-slate-600 dark:hover:bg-opacity-70"
      onClick={() => {
        dispatch(
          openChat({
            contact,
            activechat: true,
          })
        );
      }}
    >
      <div className="flex space-x-3 px-6 rtl:space-x-reverse">
        <div className="flex-none">
          <div className="h-10 w-10 rounded-full relative">
            <img
              src={`${profileLinks.get(contact?.profile?.type)}/${contact?.profile?.profile}`}
              alt={contact?.profile?.name}
              className="block w-full h-full object-cover rounded-full"
              onError={(e) => (e.target.src = Avatar)}
            />
          </div>
        </div>
        <div className="flex-1 text-start flex">
          <div className="flex-1">
            <span className="block text-slate-800 dark:text-slate-300 text-sm font-medium mb-[2px]">
              {contact?.profile?.name}
            </span>
            <span className="block text-slate-600 dark:text-slate-300 text-xs font-normal">
              {contact?.lastMessage==="" ? "No Message" :  contact?.lastMessage?.slice(0, 15) + "..."}
            </span>
          </div>
          <div className="flex-none ltr:text-right rtl:text-end">
            <span className="block text-xs text-slate-400 dark:text-slate-400 font-normal">
              {contact.dateTime ?  moment(contact.dateTime.toDate()).format("hh:mm A") : moment().format("hh:mm A")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
