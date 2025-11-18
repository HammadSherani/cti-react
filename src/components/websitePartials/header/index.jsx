import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Icon } from '@iconify/react';
import logo from '../../../assets/images/logo/logo-light.png';
import { Dropdown } from 'primereact/dropdown';
import useScrollHandler from '../../../hooks/useScrollHandler';
import { websiteRoutes } from '../../../constant/routes';
import { useSelector, useDispatch } from 'react-redux';
import { resellerLogout, sellerLogout, switchProfile, userLogout } from '../../../constant/apiRoutes';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import axios from 'axios';
import { clearAuth, setAuth } from '../../../store/auth/store';
import { toast } from 'react-toastify';
import SessionMenu from './session-menu';
import ResponsiveSessionMenu from './responsive-session-menu';
// import { ResponsiveCategoriesAside } from './responsive-categories-aside';
import { handleError } from '@/utils/function';
import { openLoginModal } from '../../../store/modals/slice';
import SweetAlert from 'sweetalert2';
import { confirmOptions } from '../../../constant/contants';
import { Menu, Transition } from '@headlessui/react';
import { DashboardLinks, OtpLinks } from '../../../constant/data';
const schema = yup.object({
  search: yup.string(),
  category: yup.object(),
});

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, userType, token, verified } = useSelector((state) => state.auth);
  const { categories } = useSelector((state) => state.categories);
  const [sidebar, setSidebar] = useState(false);
  const [rightSidebar, setRightSidebar] = useState(false);
  const fixed = useScrollHandler();
  const { pathname } = useLocation();

  const { handleSubmit, register, control } = useForm({
    resolver: yupResolver(schema),
    mode: 'onSubmit',
  });

  const onSubmit = async (data) => {
    let link = `/search-results?search=`;
    if (data?.search) link = data?.search === ' ' ? `/search-results?search=` : `/search-results?search=${data.search}`;
    if (data?.category?.id) {
      link = link + `&category=${data?.category?.id}`;
    }
    navigate(link);
  };

  function handleLogout() {
    try {
      SweetAlert.fire({ ...confirmOptions, confirmButtonText: 'Logout' }).then(async ({ isConfirmed }) => {
        if (isConfirmed) {
          const endpoint = new Map([
            [1, userLogout],
            [2, sellerLogout],
            [3, resellerLogout],
          ]);
          // console.log(userType);
          if (userType !== 4) {
            const { data } = await axios.get(endpoint.get(userType), {
              headers: { Authorization: token },
            });
            if (data.error === false) {
              dispatch(clearAuth());
              location.reload();
            } else {
              toast.error(data.message);
            }
          } else {
            dispatch(clearAuth());
            location.reload();
          }
        }
      });
    } catch (error) {
      handleError(error);
    }
  }

  const handleSwitch = async ({ switchTo, type }) => {
    try {
      const endpoint = new Map([
        [1, `${websiteRoutes.userRegister}?switch=true`],
        [2, `${websiteRoutes.sellerSignup}?switch=true`],
        [3, `${websiteRoutes.resellerSignup}?switch=true`],
      ]);
      const { data } = await axios.post(switchProfile, { switch: switchTo }, { headers: { Authorization: token } });
      if (data.error === false) {
        if (data.found === true) {
          dispatch(
            setAuth({
              token: data.data.token,
              user: data.data.account[0],
              userType: type,
            }),
          );
        } else if (data.found === false) {
          navigate(endpoint.get(type));
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <>
      <header className={`bg-white pt-10 lg:pt-0`}>
        {/* Header Top Section Start*/}
        <div className="relative hidden lg:flex w-full justify-between items-center px-6 py-2 border-b-2 bg-[#2c2c2c] text-white">
          <div className="flex items-center gap-5">
            {/* <div className="flex items-center gap-2">
              <a href="tel:+923456789123" className="flex items-center text-sm gap-1">
                <Icon className="w-3 h-3" icon="ic:baseline-call" /> (00) 92 345 6789 123
              </a>
            </div>
            <div className="flex items-center gap-2">
              <a href="mailto:info@organicfood.com" className="flex items-center text-sm  gap-1">
                <Icon className="w-3 h-3" icon="ic:round-email" /> info@Integrate.com
              </a>
            </div> */}
            {pathname !== '/quick-commerce' && (
              <div className="flex items-center gap-2">
                {/* <div className="example-1-white" /> */}
                <Link to={websiteRoutes.sellerSignup} className="text-xs font-light ">
                  Become a Shop
                </Link>
              </div>
            )}
            {/* <div className="flex items-center gap-2">
             
              <Link to={websiteRoutes.resellerSignup} className="text-xs font-light ">
                Become a Restaurant
              </Link>
            </div>{' '} */}
          </div>
          <div className="flex items-center gap-3">
            {/* <div className="flex items-center gap-2">
              <Link to={websiteRoutes.about} className="text-xs font-light">
                About
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <Link to={websiteRoutes.contact} className="text-xs font-light">
                Contact
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <Link to={`/blog`} className="text-xs font-light">
                Blog
              </Link>
            </div>
             */}
            <div className="flex items-center gap-2 border-white border-r pr-3">
              <Link to={websiteRoutes.helpCenter} className="text-xs font-light">
                Support
              </Link>
            </div>
            {userType ? (
              <Menu as="div" className="relative inline-block text-left z-[9]">
                <div>
                  <Menu.Button className="inline-flex w-full gap-1 text-black-500 justify-center items-center rounded-md bg-black/20  text-sm font-medium hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75">
                    <Icon className="w-4 h-4 text-white" icon="lucide:user" />

                    <div className="flex flex-col items-start text-white font-normal text-[10px]">
                      <span className="truncate">{userType === 4 ? 'Guest' : user?.firstName + ' ' + user?.lastName}</span>
                      <span className={`text-[9px] capitalize text-gray-100 rounded-md tracking-wide -mt-2.5`}>
                        {userType === 1 ? 'User' : userType === 2 ? 'Shop' : userType === 3 ? 'Restaurant' : ''}
                      </span>
                    </div>
                  </Menu.Button>
                </div>
                <Transition
                  as="div"
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <Menu.Items className="absolute right-2 mt-0 w-60 p-2 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-black/5 focus:outline-none z-[99999999999999999999999999999999999999]">
                    <div className="px-1 py-1 ">
                      {userType === 4 ? (
                        <Link to="/user/login" className="text-[10px] p-2 hover:bg-black-100 sm:text-sm ">
                          Profile Registration
                        </Link>
                      ) : (
                        <Menu.Item as="div">
                          <Link
                            to={verified ? DashboardLinks[parseInt(userType)].link : OtpLinks[parseInt(userType)].link}
                            className="flex items-center gap-1 text-[10px] p-2 text-black-600 hover:bg-black-100 sm:text-sm"
                          >
                            <Icon className="w-4 h-4" icon="ant-design:home-outlined" />
                            Dashboard
                          </Link>
                        </Menu.Item>
                      )}

                      <Menu.Item as="button" onClick={handleLogout} className={'w-full'}>
                        <div className="flex items-center gap-1 text-[10px] sm:text-sm p-2 text-black-600 hover:bg-black-100 cursor-pointer">
                          <Icon className="w-4  h-4 " icon={'line-md:logout'} />
                          <span>Logout</span>
                        </div>
                      </Menu.Item>
                    </div>
                  </Menu.Items>
                </Transition>
              </Menu>
            ) : (
              <Menu as="div" className="relative inline-flex items-end text-left z-[20]">
                <Menu.Button className="inline-flex w-full gap-1 text-black-500 items-end  rounded-md bg-black/20  text-sm font-medium hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75">
                  <Icon className="w-4 h-4 text-white" icon="lucide:user" />
                  <p className="flex flex-col items-start text-white">
                    <span className="font-normal text-xs">My Account</span>
                    {/* <span className="text-sm font-bold truncate">Login</span> */}
                  </p>
                </Menu.Button>

                <Transition
                  as="div"
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <Menu.Items className=" absolute right-0 mt-0 w-32 p-1 origin-top-right divide-y divide-gray-100 rounded bg-white shadow-lg ring-black/5 focus:outline-none z-[99999999999999999999999999999999999999]">
                    <div className="px-1 py-1 ">
                      <Menu.Item as="button" className={'w-full'} onClick={() => navigate(websiteRoutes.userLogin)}>
                        <p className="flex items-center gap-1 text-[10px] sm:text-sm p-2 text-black-600 hover:bg-black-100 cursor-pointer">
                          <span>Login</span>
                        </p>
                      </Menu.Item>
                      <Menu.Item as="button" className={'w-full'} onClick={() => navigate(websiteRoutes.userRegister)}>
                        <p className="flex items-center gap-1 text-[10px] sm:text-sm p-2 text-black-600 hover:bg-black-100 cursor-pointer">
                          <span>Signup</span>
                        </p>
                      </Menu.Item>
                    </div>
                  </Menu.Items>
                </Transition>
              </Menu>
            )}
          </div>
        </div>
        {/* Header Top Section End*/}

        {/* Responsive Header Start*/}
        <div className={`lg:hidden flex justify-between px-2 items-center w-full fixed top-0 bg-black-50  z-[999]`}>
          <Link to={websiteRoutes.home} className="flex item items-center p-2">
            <img className="h-[30px] md:h-[70px] lg:h-[100px]" src={logo} alt="" />
          </Link>

          <div className="flex justify-end items-center">
            <Link to={'/login'} className="flex items-center text-[9px] xs:text-xs gap-1 px-2 py-[2px] rounded-full border-[1px] border-main font-semibold">
              <Icon className="w-3 h-3" icon="fa6-solid:plus" /> Sell
            </Link>

            <div className="flex items-center p-2 gap-5 text-black ">
              <Icon onClick={() => setSidebar(true)} className=" w-6 h-6" icon="ion:menu-outline" />
            </div>

            <ResponsiveSessionMenu
              setActive={() => {
                dispatch(openLoginModal());
              }}
              handleLogout={handleLogout}
              handleSwitch={handleSwitch}
            />
          </div>
        </div>
        {/* Responsive Header End*/}

        {/* Desktops HEADER Start*/}
        <div className={`w-full lg:flex hidden items-center lg:px-3 xl:px-6 py-3 bg-white gap-2 z-[1000000000000] ${fixed ? 'fixed top-0 z-30 w-[100vw] top-animate shadow' : ''}`}>
          <div className="w-[20%]  flex items-center">
            <Link to={websiteRoutes.home} className=" flex items-center cursor-pointer ">
              <img className="w-[100%] h-[60px]" src={logo} alt="" />
            </Link>
          </div>

          <div className="w-[35%] lg:w-[60%] xl:w-[68%]">
            <form className="flex items-center gap-2" onSubmit={handleSubmit(onSubmit)}>
              <div className="relative flex  w-full bg-white  border rounded">
                <div className="relative flex items-center h-full w-full pl-[1px]">
                  <Icon className="absolute left-2.5 z-20" icon="lucide:search" />
                  <input
                    type="text"
                    className="block py-1.5 xl:py-2.5 pl-8 pr-2 w-[100%] z-10 h-full text-sm text-gray-900 border border-l-0 border-white outline-none dark:placeholder-gray-400 dark:text-white "
                    placeholder="Search Products here..."
                    {...register('search')}
                    name="search"
                  />
                </div>
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <div className="relative border-l">
                      <Dropdown
                        filter
                        id={field.name}
                        value={field.value}
                        onChange={(e) => field.onChange(e.value)}
                        options={categories}
                        optionLabel="name"
                        // showFilterClear
                        placeholder="Select Category"
                        className="min-w-[8rem] xl:!min-w-[8rem] text-xs bg-white !pt-0.5 pb-[2px] h-9 xl:h-11 !rounded-none ring-0 hover:ring-1"
                        panelClassName="max-w-[14rem] absolute top-16 !rounded-none"
                        pt={{
                          item: {
                            className: 'text-xs xl:text-xs !pl-3 py-[0.4rem]',
                          },
                          input: {
                            className: 'text-xs pr-[0.6rem] font-medium text-black-500',
                          },
                          wrapper: {
                            className: 'w-[140px] !max-h-[350px] scrollbar  ',
                          },
                          trigger: { className: '!w-[2rem]' },
                          header: { className: 'w-[140px] bg-white p-2.5 !z-[99999999999999999999999999999999999999]' },
                          filterContainer: { className: 'flex items-center relative' },
                          filterInput: { className: 'w-[100%] px-2 h-6 text-xs border ring-0' },
                          filterIcon: { className: 'w-5 h-5 p-1 absolute top-2.5 right-1 cursor-pointer bg-white' },
                          emptyMessage: { className: 'text-xs px-3' },
                        }}
                      />
                    </div>
                  )}
                />
              </div>
              <button
                type="submit"
                className="flex items-center gap-1 rounded end-0 py-[3px] xl:py-1 px-8 xl:px-10 text-sm font-medium h-9 xl:h-11 text-white bg-main border border-main shadow focus:outline-none tracking-wide focus:ring-main dark:bg-main dark:hover:bg-main dark:focus:ring-main"
              >
                <Icon className=" z-20" icon="lucide:search" />
                Search
              </button>
            </form>
          </div>

          <div className="w-[40%] lg:w-[20%] xl:w-[12%] flex justify-end items-center ml-2 xl:gap-2 xl:ml-0">
            <SessionMenu
              setActive={() => {
                dispatch(openLoginModal());
              }}
              handleSwitch={handleSwitch}
              handleLogout={handleLogout}
            />
          </div>
        </div>
        {/* Desktops HEADER End*/}
      </header>

      <aside className={`fixed top-0 left-0 w-64 h-screen transition-transform z-[1000000000000] ${sidebar ? '-translate-x-0' : '-translate-x-full'}  `} aria-label="Sidebar">
        <div className="h-full px-3 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800">
          <h4 className="px-2 py-3 text-xl font-bold flex justify-between">
            Categories <Icon icon={'charm:cross'} className="cursor-pointer" onClick={() => setSidebar(false)} />
          </h4>
          <ul className="space-y-2 font-medium">
            {/* <TreeMenu /> */}
            {/* <ResponsiveCategoriesAside /> */}
          </ul>
        </div>
      </aside>

      <aside className={`fixed top-0 right-0 z-40 w-64 h-screen transition-transform ${rightSidebar ? 'translate-x-0' : 'translate-x-full'}  `} aria-label="Sidebar">
        <div className="h-full px-3 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800">
          <h4 className="px-2 py-3 text-xl font-bold flex justify-between">
            <Icon icon={'charm:cross'} className="cursor-pointer" onClick={() => setRightSidebar(false)} />{' '}
          </h4>
          <ul className="space-y-2 font-medium">
            <li>
              <Link to={websiteRoutes.userLogin} className="flex items-center p-1 text-gray-900 rounded-lg hover:bg-gray-100 group">
                <Icon width={20} height={20} icon="line-md:account" />
                <span className="ms-3">LogIn</span>
              </Link>
            </li>
            <li>
              <Link to={websiteRoutes.userRegister} className="flex items-center p-1 text-gray-900 rounded-lg hover:bg-gray-100 group">
                <Icon width={20} height={20} icon="line-md:account" />
                <span className="ms-3">SignUp</span>
              </Link>
            </li>
            <li>
              <Link to={websiteRoutes.compare} className="flex items-center p-1 text-gray-900 rounded-lg hover:bg-gray-100 group">
                <Icon width={20} height={20} icon="uil:exchange" />
                <span className="ms-3">Compare</span>
              </Link>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Header;
