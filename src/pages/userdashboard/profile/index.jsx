import { Link } from 'react-router-dom';
import Icon from '@/components/ui/Icon';

// import images
import NoProfile from '@/assets/images/avatar/NoProfile.png';
import { useSelector } from 'react-redux';
import { getUserProfile, userProfile } from '../../../constant/apiRoutes';
import { useEffect, useState } from 'react';
import axios from 'axios';
import DashboardLoader from '../../../components/DashboardLoader';
import { handleError } from '@/utils/function';

const Profile = () => {
  const [user, setUser] = useState({});
  const { token } = useSelector((state) => state.auth);
  const [isLoading, setIsloading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        setIsloading(true);
        const { data } = await axios.get(getUserProfile, {
          headers: { Authorization: token },
        });
        if (data.error === false) {
          setUser(data?.profile);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsloading(false);
      }
    };

    if (token) getData();
  }, [token]);

  return (
    <div>
      {isLoading ? (
        <DashboardLoader />
      ) : (
        <div className="space-y-5 profile-page">
          <div
            className={`profile-wrap bg-white md:px-[35px] pb-10 md:pt-[84px]   pt-10 rounded-lg dark:bg-slate-800 flex lg:space-y-0 space-y-6 gap-8 relative min-h-[30rem] justify-center`}
          >
            <div className="flex flex-col md:items-center bg-white rounded-md md:w-[45%] max-w-full  shadow-xl justify-center border border-slate-100">
              <div className="profile-box flex-none text-center relative -top-16">
                <div className="md:space-x-6 rtl:space-x-reverse space-y-4">
                  <div className="flex-none">
                    <div className=" h-[140px] w-[140px] ml-auto mr-auto md:mb-0 mb-4 rounded-full ring-4 ring-[#FAA525] bg-slate-50 relative">
                      <img
                        src={`${userProfile}/${user?.profile}`}
                        alt={`${user?.firstName} ${user?.lastName}`}
                        onError={(e) => (e.target.src = NoProfile)}
                        className="w-full h-full object-cover rounded-full"
                      />
                      <Link
                        to={'/dashboard/user/settings'}
                        className="absolute right-2 h-8 w-8 bg-slate-50 text-slate-600 rounded-full shadow-sm flex flex-col items-center justify-center bottom-2"
                      >
                        <Icon icon="heroicons:pencil-square" />
                      </Link>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-2xl font-medium text-slate-900 dark:text-slate-200 mb-[3px]">{`${user?.firstName} ${user?.lastName}`}</div>
                    <div className="text-sm font-light text-slate-600 dark:text-slate-400">Buyer</div>
                  </div>
                </div>
              </div>
              <div className="profile-info-500 flex  text-end flex-1 flex-col md:w-5/6 gap-8  pb-7 px-5">
                <div className="flex-1 flex justify-between border-b">
                  <div className="text-slate-900 dark:text-slate-300 font-medium mb-1">Email</div>
                  <div className="text-sm text-slate-600 font-light dark:text-slate-300">{user?.email}</div>
                </div>
                <div className="flex-1 flex justify-between border-b">
                  <div className="text-slate-900 dark:text-slate-300 font-medium mb-1">Phone</div>
                  <div className="text-sm text-slate-600 font-light dark:text-slate-300">{user?.phone}</div>
                </div>
                <div className="flex-1 flex justify-between border-b">
                  <div className="text-slate-900 dark:text-slate-300 font-medium mb-1">Address</div>
                  <div className="text-sm text-slate-600 font-light text-ellipsis line-clamp-1 dark:text-slate-300 w-60 md:w-full">{user?.address || '--'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
