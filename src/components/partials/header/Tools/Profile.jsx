import { useSelector } from 'react-redux';
import NoProfile from '@/assets/images/avatar/NoProfile.png';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="flex items-center">
      <div className="flex-1 ltr:mr-[10px] rtl:ml-[10px]">
        <div className="lg:h-8 lg:w-8 h-7 w-7 rounded-full">
          <img
            src={user?.profile ? (typeof user?.profile === 'string' ? `${user.profile}` : URL.createObjectURL(user?.profile)) : NoProfile}
            alt={`${user?.firstName} ${user?.lastName}`}
            className="block w-full h-full object-cover rounded-full"
          />
        </div>
      </div>
      <div className="flex-none  dark:text-white text-sm font-normal items-center lg:flex hidden overflow-hidden text-ellipsis whitespace-nowrap">
        <span className="overflow-hidden text-ellipsis whitespace-nowrap block">{`${user?.firstName} ${user?.lastName}`}</span>
      </div>
    </div>
  );
};

export default Profile;
