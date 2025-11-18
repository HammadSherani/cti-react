import { Link } from 'react-router-dom';
import useSidebar from '@/hooks/useSidebar';
import useSkin from '@/hooks/useSkin';

// import images
import MobileLogo from '@/assets/images/logo/logo-light.png';
import MobileLogoWhite from '@/assets/images/logo/logo-light.png';

const SidebarLogo = ({ menuHover }) => {
  const [collapsed, setMenuCollapsed] = useSidebar();
  // semi dark
  // skin
  const [skin] = useSkin();
  return (
    <div
      className={` logo-segment flex justify-between items-center bg-white dark:bg-slate-800 z-[9] py-4  px-4 
      ${menuHover ? 'logo-hovered' : ''}
      ${skin === 'bordered' ? ' border-b border-r-0 border-slate-200 dark:border-slate-700' : ' border-none'}
      
      `}
    >
      <Link to="/">
        <div className="flex items-center space-x-4">
          <div className="logo-icon">
            <img className="h-[60px]" src={MobileLogo} alt="" />
          </div>
          {/* {(!collapsed || menuHover) && (
            <span className="pr-8 font-bold">{"View'N'Shop"}</span>
          )} */}
        </div>
      </Link>
    </div>
  );
};

export default SidebarLogo;
