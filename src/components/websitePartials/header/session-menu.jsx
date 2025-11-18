/* eslint-disable react/prop-types */
import { useSelector } from 'react-redux';
// import { DashboardLinks, OtpLinks } from '../../../constant/data';
import { userDashboardRoutes, websiteRoutes } from '../../../constant/routes';
import { useNavigate } from 'react-router-dom';
import wishlist from '../../../assets/images/icon/wishlist.png';
import cartImg from '../../../assets/images/icon/shopping-cart.png';
import { useState } from 'react';
import Modal from '../../ui/Modal';

const SessionMenu = ({ setActive }) => {
  const { userType, verified } = useSelector((state) => state.auth);
  const { subtotal, totalItems } = useSelector((state) => state.cart);
  const [modalActive, setModalActive] = useState(false);
  const navigate = useNavigate();
  const totalCartItems = totalItems || 0;

  return (
    <>
      <div className="flex items-center justify-end xl:gap-1.5 lg:gap-1">
        {userType ? (
          <>
            {parseInt(userType) ? (
              <>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={
                      parseInt(userType) === 1
                        ? () => {
                          verified ? navigate(`/dashboard/user/${userDashboardRoutes.wishlist}`) : navigate(websiteRoutes.userOtp);
                        }
                        : () => setModalActive(true)
                    }
                    className="flex items-center gap-1 ml-2 cursor-pointer relative"
                  >
                    <img className="w-4 xl:w-5 h-4 xl:h-5 " src={wishlist} alt="" />
                    {/* <span className="bg-main rounded-full w-3 h-3 text-white text-[10px] absolute flex justify-center items-center -top-1 -right-2">0</span> */}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={
                      parseInt(userType) === 1
                        ? () => {
                          verified && parseInt(userType) === 1 ? navigate(websiteRoutes.cart) : navigate(websiteRoutes.userOtp);
                        }
                        : () => setModalActive(true)
                    }
                    className="flex items-center gap-3 ml-2 cursor-pointer relative"
                  >
                    <span className="relative">
                      <img className="w-4 xl:w-5 h-4 xl:h-5 " src={cartImg} alt="" />
                      <span className="bg-main rounded-full w-3 h-3 text-white text-[10px] absolute flex justify-center items-center -top-1 -right-2">{totalCartItems}</span>
                    </span>
                    <p className="flex flex-col items-start">
                      <span className="text-black-400 font-normal text-[10px]">My Cart</span>
                      <span className="text-xs font-semibold truncate">{`${parseInt(subtotal).toFixed(2)} $`}</span>
                    </p>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    // onClick={
                    //   parseInt(userType) === 1
                    //     ? () => {
                    //         verified ? navigate(`/dashboard/user/${userDashboardRoutes.wishlist}`) : navigate(websiteRoutes.userOtp);
                    //       }
                    //     : () => setActive()
                    // }
                    className="flex items-center gap-1 ml-2 cursor-pointer relative"
                  >
                    <img className="w-4 xl:w-5 h-4 xl:h-5 " src={wishlist} alt="" />
                    <span className="bg-main rounded-full w-3.5 h-3.5 text-white text-[11px] absolute flex justify-center items-center -top-1 -right-2">0</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    // onClick={
                    //   parseInt(userType) === 1 || parseInt(userType) === 4
                    //     ? () => {
                    //         verified && parseInt(userType) === 1 ? navigate(websiteRoutes.cart) : navigate(websiteRoutes.userOtp);
                    //       }
                    //     : () => setActive()
                    // }
                    className="flex items-center gap-1 ml-2 cursor-pointer relative"
                  >
                    <img className="w-4 xl:w-5 h-4 xl:h-5 " src={cartImg} alt="" />
                    <span className="bg-main rounded-full w-3 h-3 text-white text-[10px] absolute flex justify-center items-center -top-1 -right-2">0</span>
                  </button>
                  <p className="flex flex-col">
                    <span className="text-black-400 font-normal text-[10px]">My Cart</span>
                    <span className="text-xs font-semibold truncate">{`${parseInt(subtotal).toFixed(2)} $`}</span>
                  </p>
                </div>
              </>
            )}
          </>
        ) : (
          <div className="flex items-center justify-end xl:gap-3.5 lg:gap-1 gap-1.5 ">
            <div className="flex items-center gap-3">
              <button type="button" onClick={setActive} className="flex items-center gap-1 ml-2 cursor-pointer relative">
                {/* <Icon className="w-3 xl:w-4 h-3 xl:h-4 " icon="octicon:heart-16" /> */}
                <img className="w-4 xl:w-5 h-4 xl:h-5 " src={wishlist} alt="" />
                {/* <span className="bg-main rounded-full w-3.5 h-3.5 text-white text-[11px] absolute flex justify-center items-center -top-1 -right-2">0</span> */}
                {/* <h1 className="text-xs xl:text-sm">Wishlist</h1> */}
              </button>
              {/* <p className="text-sm font-bold">My Wishlist</p> */}
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={setActive} className="flex items-center gap-1 ml-2 cursor-pointer relative">
                {/* <Icon className="w-3 xl:w-4 h-3 xl:h-4 " icon="octicon:heart-16" /> */}
                <img className="w-4 xl:w-5 h-4 xl:h-5 " src={cartImg} alt="" />
                <span className="bg-main rounded-full w-3 h-3 text-white text-[10px] absolute flex justify-center items-center -top-1 -right-2">0</span>
                {/* <h1 className="text-xs xl:text-sm">Wishlist</h1> */}
              </button>
              <p className="flex flex-col">
                <span className="text-black-400 font-normal text-[10px]">My Cart</span>
                <span className="text-xs font-semibold truncate">{`${parseInt(subtotal).toFixed(2)} PKR`}</span>
              </p>
            </div>
          </div>
        )}
      </div>
      <Modal activeModal={modalActive} onClose={() => setModalActive(false)} centered={true} title="Alert" themeClass="bg-main">
        Please Login/Signup as an User to view Wishlist or Cart Page
      </Modal>
    </>
  );
};

export default SessionMenu;
