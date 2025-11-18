import Dropdown from '../../../components/ui/Dropdown';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';
import { websiteRoutes } from '../../../constant/routes';
const LoginMenu = () => {
  return (
    // <Dropdown
    //   classMenuItems="left-0  w-[220px] top-[110%] "
    //   label={
    //     <Button
    //       text="Login"
    //       className="px-0 text-xs xl:text-sm gap-1"
    //       icon="heroicons-outline:chevron-right"
    //       iconPosition="right"
    //       div
    //       iconClass="text-sm xl:text-lg"
    //     />
    //   }
    //   items={items}
    // ></Dropdown>
    <>
      <Link to={websiteRoutes.userLogin} className="btn btn-primary bg-main px-3 py-1">
        Login
      </Link>
      <Link to={websiteRoutes.userRegister} className="btn btn-primary bg-main px-3 py-1">
        Signup
      </Link>
    </>
  );
};

export default LoginMenu;
