import useDarkMode from '@/hooks/useDarkMode';
import { Link } from 'react-router-dom';
import useWidth from '@/hooks/useWidth';

import MainLogo from '@/assets/images/logo/logo.png';
import LogoWhite from '@/assets/images/logo/logo.png';
import MobileLogo from '@/assets/images/logo/logo.png';
import MobileLogoWhite from '@/assets/images/logo/logo.png';
const Logo = () => {
  const [isDark] = useDarkMode();
  const { width, breakpoints } = useWidth();

  return (
    <div>
      <Link to="/">
        {width >= breakpoints.xl ? (
          <img className="w-20 xs:w-28" src={isDark ? LogoWhite : MainLogo} alt="" width={36} />
        ) : (
          <img className="w-20 xs:w-28" src={isDark ? MobileLogoWhite : MobileLogo} alt="" width={36} />
        )}
      </Link>
    </div>
  );
};

export default Logo;
