import { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleMobileChatSidebar } from "@/store/chat/slice";
import useWidth from "@/hooks/useWidth";
import Icon from "@/components/ui/Icon";
import Avatar from "@/assets/images/avatar/avatar.png";
import { insertMessage, listenForNewMessages } from "../../../utils/firebase/chat";
import { handleError } from "../../../utils/function";
import moment from "moment";
import { profileLinks } from "../../../constant/data";
import SpeedDial from "../../../components/websitePartials/speeddial";
import axios from "axios";
import { UpdatefileOfChat, chatImageRoute } from "../../../constant/apiRoutes";

const Chat = () => {
  const imageRef = useRef(null);
  const { user: myUser ,userType} = useSelector((state) => state.auth);
  const {  user } = useSelector((state) => state.chat);
  const chatheight = useRef(null);
  const { width, breakpoints } = useWidth();
  const dispatch = useDispatch();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [file, setFile] = useState(null);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    try {
      const url = user.uidList.find((item) => item !== myUser.url);
      const body = { url, userUrl: myUser.url, message };
      if (file) {
        const { data } = await axios.post(
          UpdatefileOfChat,
          { files: file, path: `uploads/chat/${user.id}` },
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        if (data.error === false) {
          body.fileName = file?.name;
          body.image = data?.file_name;
        }
      }
      const isInserted = await insertMessage(user.id, body);
      if (isInserted) {
        setMessage("");
        setFile(null);
      } else {
        throw new Error("Couldn't insert message");
      }
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    chatheight.current.scrollTop = chatheight.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (user.id) {
      const handleNewMessage = (newMessage) => {
        const isDuplicate = messages.some((message) => message.id === newMessage.id);
        if (!isDuplicate) {
          setMessages((prev) => {
            const newArray = [...prev, newMessage];
            newArray.sort((a, b) => a?.dateTime?.toMillis() - b?.dateTime?.toMillis());
            return newArray;
          });
        }
      };
      const unsubscribe = listenForNewMessages(user.id, handleNewMessage);
      return () => {
        unsubscribe();
        setMessages([])
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.id]);

  return (
    <div className="h-full">
      <header className="border-b border-slate-100 dark:border-slate-700">
        <div className="flex py-6 md:px-6 px-3 items-center">
          <div className="flex-1">
            <div className="flex space-x-3 rtl:space-x-reverse">
              {width <= breakpoints.lg && (
                <span
                  onClick={() => dispatch(toggleMobileChatSidebar(true))}
                  className="text-slate-900 dark:text-white cursor-pointer text-xl self-center ltr:mr-3 rtl:ml-3"
                >
                  <Icon icon="heroicons-outline:menu-alt-1" />
                </span>
              )}
              <div className="flex-none">
                <div className="h-10 w-10 rounded-full relative">
                  <img
                    src={`${profileLinks.get(user?.profile?.type)}/${user?.profile?.profile}`}
                    alt={user?.profile?.name}
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => (e.target.src = Avatar)}
                  />
                </div>
              </div>
              <div className="flex-1 text-start">
                <span className="block text-slate-800 dark:text-slate-300 text-sm font-medium mb-[2px] truncate">
                  {user?.profile?.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="chat-content parent-height">
        <div className="msgs overflow-y-auto msg-height pt-6 space-y-6" ref={chatheight}>
          {messages.map((item, i) => (
            <div className="block md:px-6 px-4" key={i}>
              {item.uId === myUser.url ? (
                <div className="flex space-x-2 items-start justify-end group w-full rtl:space-x-reverse">
                  <div className="no flex space-x-4 rtl:space-x-reverse">
                    <div className="whitespace-pre-wrap break-all">
                      <div className="text-contrent p-3 bg-slate-300 dark:bg-slate-900 dark:text-slate-300 text-slate-800 text-sm font-normal rounded-md flex-1 mb-1">
                      {item.image !== "" && (
                          <div className="size-40">
                            <img
                              src={`${chatImageRoute}/${user.id}/${item.image}`}
                              alt={item.fileName}
                              className="size-full object-cover"
                            />
                          </div>
                        )}
                        {item.message !== "" && <div className={item.image !== "" && "mt-2"}>{item.msg}</div>}
                      </div>
                      <span className="font-normal text-xs text-slate-400">
                        {item.dateTime ? moment(item.dateTime.toDate()).format("hh:mm A") : moment().format("hh:mm A")}
                      </span>
                    </div>
                  </div>
                  <div className="flex-none">
                    <div className="h-8 w-8 rounded-full">
                      <img
                       src={`${profileLinks.get(userType)}/${myUser?.profile}`}
                        alt={`${myUser.first_name} ${myUser.last_name}`}
                        className="block w-full h-full object-cover rounded-full"
                        onError={(e) => (e.target.src = Avatar)}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex space-x-2 items-start group rtl:space-x-reverse">
                  <div className="flex-none">
                    <div className="h-8 w-8 rounded-full">
                      <img
                          src={`${profileLinks.get(user?.profile?.type)}/${user?.profile?.profile}`}
                          alt={user?.profile?.name}
                        className="block w-full h-full object-cover rounded-full"
                        onError={(e) => (e.target.src = Avatar)}
                      />
                    </div>
                  </div>
                  <div className="flex-1 flex space-x-4 rtl:space-x-reverse">
                    <div>
                      <div className="text-contrent p-3 bg-slate-100 dark:bg-slate-600 dark:text-slate-300 text-slate-600 text-sm font-normal mb-1 rounded-md flex-1 whitespace-pre-wrap break-all">
                      {item.image !== "" && (
                          <div className="size-40">
                            <img
                              src={`${chatImageRoute}/${user.id}/${item.image}`}
                              alt={item.fileName}
                              className="size-full object-cover"
                            />
                          </div>
                        )}
                        {item.message !== "" && <div className={item.image !== "" && "mt-2"}>{item.msg}</div>}
                      </div>
                      <span className="font-normal text-xs text-slate-400 dark:text-slate-400">
                        {item.dateTime
                          ? moment(item?.dateTime?.toDate()).format("hh:mm A")
                          : moment().format("hh:mm A")}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <footer className="md:px-6 px-4 sm:flex md:space-x-4 sm:space-x-2 rtl:space-x-reverse border-t md:pt-6 pt-4 border-slate-100 dark:border-slate-700">
        <form onSubmit={handleSendMessage} className="flex-1 relative flex space-x-3 rtl:space-x-reverse">
        {file && (
            <div className="absolute bottom-14 left-12 rounded-md h-[200px] bg-gray-200 w-[calc(100%-3rem)] p-2">
              <div className=" h-full w-[200px] relative">
                <img
                  src={URL.createObjectURL(file)}
                  alt={file?.name}
                  className="w-full h-full object-cover rounded-md"
                />
                <button
                  type="button"
                  className="btn-danger absolute top-2 right-2 p-1 rounded-md"
                  onClick={() => setFile(null)}
                >
                  <Icon icon="mdi:trash-outline" />
                </button>
              </div>
            </div>
          )}
          <input
            type="file"
            className="hidden"
            ref={imageRef}
            onChange={(e) => setFile(e.target.files[0])}
            accept="image/*"
          />
          <SpeedDial imageRef={imageRef} />
          <div className="flex-1">
            <input
              type="text"
              placeholder="Type your message..."
              className="focus:ring-0 focus:outline-0 block w-full bg-transparent dark:text-white resize-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div className="flex-none md:pr-0 pr-3">
            <button
              type="submit"
              className="h-8 w-8 bg-main text-white flex flex-col justify-center items-center text-lg rounded-full"
            >
              <Icon icon="heroicons-outline:paper-airplane" className="transform rotate-[60deg]" />
            </button>
          </div>
        </form>
      </footer>
    </div>
  );
};

export default Chat;
