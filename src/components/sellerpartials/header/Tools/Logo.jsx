import useDarkMode from '@/hooks/useDarkMode';
import { Link } from 'react-router-dom';
import useWidth from '@/hooks/useWidth';

import MainLogo from '@/assets/images/logo/logo-light.png';
import LogoWhite from '@/assets/images/logo/logo-light.png';
import MobileLogo from '@/assets/images/logo/logo-light.png';
import MobileLogoWhite from '@//assets/images/logo/logo-light.png';
const Logo = () => {
  const [isDark] = useDarkMode();
  const { width, breakpoints } = useWidth();

  return (
    <div>
      <Link to="/">
        {width >= breakpoints.xl ? (
          <img className="w-20  object-cover " src={isDark ? LogoWhite : MainLogo} alt="" />
        ) : (
          <img className="w-20  object-cover " src={isDark ? MobileLogoWhite : MobileLogo} alt="" />
        )}
      </Link>
    </div>
  );
};

export default Logo;
