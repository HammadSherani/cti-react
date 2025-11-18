import { Link } from 'react-router-dom';
import useSkin from '@/hooks/useSkin';

// import images
import MobileLogo from '@/assets/images/logo/logo-light.png';

const SidebarLogo = () => {
  const [skin] = useSkin();
  return (
    <div
      className={` logo-segment flex justify-between items-center bg-white dark:bg-slate-800 z-[9] py-6  px-4 
      ${skin === 'bordered' ? ' border-b border-r-0 border-slate-200 dark:border-slate-700' : ' border-none'}
      
      `}
    >
      <Link to="/">
        <div className="flex items-center space-x-4">
          <div className="logo-icon">
            <img className=" h-[60px]" src={MobileLogo} alt="" />
          </div>
        </div>
      </Link>
    </div>
  );
};

export default SidebarLogo;
