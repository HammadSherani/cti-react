/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Collapse } from 'react-collapse';
import Icon from '@/components/ui/Icon';
import { useDispatch } from 'react-redux';
import { clearAuth } from '../../../store/auth/store';
import { toast } from 'react-toastify';
import axios from 'axios';
import { userLogout } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import { websiteRoutes } from '../../../constant/routes';
import { handleError } from '@/utils/function';
import SweetAlert from 'sweetalert2';
import { confirmOptions } from '../../../constant/contants';
import useMobileMenu from '@/hooks/useMobileMenu';

const Navmenu = ({ menus }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const auth = useSelector((state) => state.auth);
  const toggleSubmenu = (i) => {
    if (activeSubmenu === i) {
      setActiveSubmenu(null);
    } else {
      setActiveSubmenu(i);
    }
  };
  const [mobileMenu, setMobileMenu] = useMobileMenu();
  const location = useLocation();
  const locationName = location.pathname.replaceAll('/', ' ');
  const locationtester = location.pathname;
  useEffect(() => {
    let submenuIndex = null;
    menus.map((item, i) => {
      if (!item.child) return;
      if (item.link === locationName) {
        submenuIndex = null;
      } else {
        const ciIndex = item.child.findIndex((ci) => ci.childlink === locationName);
        if (ciIndex !== -1) {
          submenuIndex = i;
        }
      }
    });
    document.title = `Integrate E-commerce | ${locationName}`;
    setActiveSubmenu(submenuIndex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  const handleLogout = () => {
    try {
      setMobileMenu(!mobileMenu);
      SweetAlert.fire({ ...confirmOptions, confirmButtonText: 'Logout' }).then(async ({ isConfirmed }) => {
        if (isConfirmed) {
          const { data } = await axios.get(userLogout, {
            headers: { Authorization: auth.token },
          });
          if (data.error === false) {
            dispatch(clearAuth());
            navigate('/');
          } else {
            toast.error(data.message);
          }
        }
      });
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <>
      <ul>
        {menus.map((item, i) => (
          <li
            key={i}
            className={` single-sidebar-menu 
              ${item.child ? 'item-has-children' : ''}
              ${activeSubmenu === i ? 'open' : ''}
              ${locationtester === item.link ? 'menu-item-active' : ''}`}
          >
            {/* single menu with no childred*/}
            {!item.child && !item.isHeadr && (
              <NavLink className="menu-link" to={item.link}>
                <span className="menu-icon flex-grow-0">
                  <Icon icon={item.icon} />
                </span>
                <div className="text-box flex-grow">{item.title}</div>
                {item.badge && <span className="menu-badge">{item.badge}</span>}
              </NavLink>
            )}
            {/* only for menulabel */}
            {item.isHeadr && !item.child && <div className="menulabel">{item.title}</div>}
            {/*    !!sub menu parent   */}
            {item.child && (
              <div className={`menu-link ${activeSubmenu === i ? 'parent_active not-collapsed' : 'collapsed'}`} onClick={() => toggleSubmenu(i)}>
                <div className="flex-1 flex items-start">
                  <span className="menu-icon">
                    <Icon icon={item.icon} />
                  </span>
                  <div className="text-box">{item.title}</div>
                </div>
                <div className="flex-0">
                  <div className={`menu-arrow transform transition-all duration-300 ${activeSubmenu === i ? ' rotate-90' : ''}`}>
                    <Icon icon="heroicons-outline:chevron-right" />
                  </div>
                </div>
              </div>
            )}
            <Collapse isOpened={activeSubmenu === i}>
              <ul className="sub-menu ">
                {item.child?.map((subItem, j) => (
                  <li key={j} className="block pl-4 pr-1 mb-4 first:mt-4">
                    <NavLink to={subItem.childlink}>
                      {({ isActive }) => (
                        <span
                          className={`${
                            isActive ? ' text-black dark:text-white font-medium' : 'text-slate-600 dark:text-slate-300'
                          } text-sm flex space-x-3 items-center transition-all duration-150`}
                        >
                          <span
                            className={`${
                              isActive ? ' bg-slate-900 dark:bg-slate-300 ring-4 ring-opacity-[15%] ring-black-500 dark:ring-slate-300 dark:ring-opacity-20' : ''
                            } h-2 w-2 rounded-full border border-slate-600 dark:border-white inline-block flex-none`}
                          ></span>
                          <span className="flex-1">{subItem.childtitle}</span>
                        </span>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </Collapse>
          </li>
        ))}
        {/* <li
					className='single-sidebar-menu'
					onClick={() =>
						handleSwitch({ switchTo: profileSwitchTypes.seller, type: 2 })
					}
				>
					<div className='menu-link'>
						<span className='menu-icon flex-grow-0'>
							<Icon icon={"fluent:building-shop-20-regular"} />
						</span>
						<div className='text-box flex-grow'>Switch to Shop</div>
					</div>
				</li> */}
        {/* <li
          className="single-sidebar-menu"
          onClick={() => handleSwitch({ switchTo: profileSwitchTypes.reseller, type: 3 })}
        >
          <div className="menu-link">
            <span className="menu-icon flex-grow-0">
              <Icon icon="iconoir:verified-user" />
            </span>
            <div className="text-box flex-grow">Switch to Reseller</div>
          </div>
        </li> */}
        <li className="single-sidebar-menu " onClick={() => navigate(websiteRoutes.home)}>
          <div className="menu-link">
            <span className="menu-icon flex-grow-0">
              <Icon icon={'tabler:logout'} />
            </span>
            <div className="text-box flex-grow">Go to Website</div>
            <span
              className="menu-icon flex-grow-0"
              onClick={(e) => {
                e.stopPropagation();
                window.open(websiteRoutes.home);
              }}
            >
              <Icon icon="majesticons:open" />
            </span>
          </div>
        </li>

        <li className="single-sidebar-menu " onClick={handleLogout}>
          <div className="menu-link">
            <span className="menu-icon flex-grow-0">
              <Icon icon={'line-md:logout'} />
            </span>
            <div className="text-box flex-grow">Logout</div>
          </div>
        </li>
      </ul>
    </>
  );
};

export default Navmenu;
