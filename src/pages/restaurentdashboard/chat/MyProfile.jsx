import MainUser from '@/assets/images/avatar/avatar.png';
import { useSelector } from 'react-redux';
import { profileLinks } from '../../../constant/data';
const MyProfile = () => {
  const { user, userType } = useSelector((state) => state.auth);
  return (
    <div>
      <header>
        <div className="flex px-6 pt-6">
          <div className="flex-1">
            <div className="flex space-x-3 rtl:space-x-reverse">
              <div className="flex-none">
                <div className="h-10 w-10 rounded-full">
                  <img
                    src={`${profileLinks.get(userType)}/${user?.profile}`}
                    alt=""
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => (e.target.src = MainUser)}
                  />
                </div>
              </div>
              <div className="flex-1 text-start">
                <span className="block text-slate-800 dark:text-slate-300 text-sm font-medium mb-[2px]">
                  {`${user?.firstName} ${user?.lastName}`}
                  <span className="status bg-success-400 inline-block h-[10px] w-[10px] rounded-full ml-3"></span>
                </span>
                <span className="block text-slate-500 dark:text-slate-300 text-xs font-normal">Available</span>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default MyProfile;
