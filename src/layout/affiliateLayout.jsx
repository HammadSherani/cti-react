import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '@/components/affiliatepartials/header';
import Sidebar from '@/components/affiliatepartials/sidebar';
import useWidth from '@/hooks/useWidth';
import useSidebar from '@/hooks/useSidebar';
import useContentWidth from '@/hooks/useContentWidth';
import useMenulayout from '@/hooks/useMenulayout';
import useMenuHidden from '@/hooks/useMenuHidden';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import MobileMenu from '../components/affiliatepartials/sidebar/MobileMenu';
import useMobileMenu from '@/hooks/useMobileMenu';
import { ToastContainer } from 'react-toastify';
import DashboardLoader from '../components/DashboardLoader';
import { motion } from 'framer-motion';
const SellerLayout = () => {
  const { width, breakpoints } = useWidth();
  const [collapsed] = useSidebar();

  const switchHeaderClass = () => {
    if (menuType === 'horizontal' || menuHidden) {
      return 'ltr:ml-0 rtl:mr-0';
    } else if (collapsed) {
      return 'ltr:ml-[72px] rtl:mr-[72px]';
    } else {
      return 'ltr:ml-[248px] rtl:mr-[248px]';
    }
  };
  // content width
  const [contentWidth] = useContentWidth();
  const [menuType] = useMenulayout();
  const [menuHidden] = useMenuHidden();
  // mobile menu
  const [mobileMenu, setMobileMenu] = useMobileMenu();

  return (
    <>
      <ToastContainer position="bottom-right" theme="colored" />
      <Header className={width > breakpoints.xl ? switchHeaderClass() : ''} />
      {menuType === 'vertical' && width > breakpoints.xl && !menuHidden && <Sidebar />}

      <MobileMenu className={`${width < breakpoints.xl && mobileMenu ? 'left-0 visible opacity-100  z-[9999]' : 'left-[-300px] invisible opacity-0  z-[-999] '}`} />
      {/* mobile menu overlay*/}
      {width < breakpoints.xl && mobileMenu && (
        <div className="overlay bg-slate-900/50 backdrop-filter backdrop-blur-sm opacity-100 fixed inset-0 z-[999]" onClick={() => setMobileMenu(false)}></div>
      )}
      <div className={`content-wrapper transition-all duration-150 ${width > 1280 ? switchHeaderClass() : ''}`}>
        {/* md:min-h-screen will h-full*/}
        <div className="page-content   page-min-height  ">
          <div className={contentWidth === 'boxed' ? 'container mx-auto' : 'container-fluid'}>
            <Suspense fallback={<DashboardLoader />}>
              <motion.div
                initial="pageInitial"
                animate="pageAnimate"
                exit="pageExit"
                variants={{
                  pageInitial: {
                    opacity: 0,
                    y: 50,
                  },
                  pageAnimate: {
                    opacity: 1,
                    y: 0,
                  },
                  pageExit: {
                    opacity: 0,
                    y: -50,
                  },
                }}
                transition={{
                  type: 'tween',
                  ease: 'easeInOut',
                  duration: 0.5,
                }}
              >
                <Breadcrumbs />
                {<Outlet />}
              </motion.div>
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
};

export default SellerLayout;
