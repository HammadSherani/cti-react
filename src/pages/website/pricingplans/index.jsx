import { useEffect, useState } from 'react';
import { Tab } from '@headlessui/react';
import { Icon } from '@iconify/react';
import { handleError } from '../../../utils/function';
import axios from 'axios';
import { checkPlan, getPlans } from '../../../constant/apiRoutes';
import Loading from '../../../components/Loading';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { websiteRoutes } from '../../../constant/routes';
import ResellerPricing from './ResellerPricing';
import ShopPricing from './ShopPricing';
import SweetAlert from 'sweetalert2';
import { confirmOptions } from '../../../constant/contants';
import { openLoginModal } from '../../../store/modals/slice';
const PricingPlans = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token, userType } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [plans, setPlans] = useState([]);
  const [selectedTab, setSelectedTab] = useState(userType === 3 ? 'reseller' : 'seller');
  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(getPlans, {
          signal: controller.signal,
        });
        if (data.error === false) {
          setPlans(data?.plan || []);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, []);

  const handlePurchase = async ({ plan_id, planFor }) => {
    try {
      if (!plan_id || !planFor) {
        return;
      }
      if (!token) {
        dispatch(openLoginModal());
        return;
      }
      // Check user type
      switch (userType) {
        case 1:
          toast.error('Plan cannot be purchased by user!');
          return;
        case 2:
          if (planFor === 'reseller') {
            toast.error('This plan is for resellers!');
            return;
          }
          break;
        case 3:
          if (planFor === 'seller') {
            toast.error('This plan is for sellers!');
            return;
          }
          break;
        default:
          break;
      }
      setIsSubmitting(true);
      const { data } = await axios.post(
        checkPlan,
        { plan_id },
        {
          headers: { Authorization: token },
        },
      );
      if (data.error === false) {
        if (data.planStatus.dataeffect) {
          SweetAlert.fire({
            ...confirmOptions,
            text: data.planStatus.message,
          }).then(({ isConfirmed }) => {
            if (isConfirmed) {
              navigate(`${websiteRoutes.planPayment}?plan=${plan_id}`);
            }
          });
        } else {
          navigate(`${websiteRoutes.planPayment}?plan=${plan_id}`);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      handleError(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <div className="container flex flex-col my-10 items-center gap-5">
          <h1 className="text-lg xs:text-xl md:text-xl lg:text-2xl xl:text-3xl md:w-[80%] lg:w-[70%] text-center">Q-Commerce Rapid Delivery Pricing Plans</h1>

          <Tab.Group selectedIndex={selectedTab === 'reseller' ? 1 : 0}>
            <Tab.List>
              <Tab className="outline-none">
                <button
                  onClick={() => setSelectedTab('seller')}
                  className={`font-semibold  text-sm leading-6 px-6 md:py-3 py-[10px] rounded-l-lg capitalize  transition-all duration-150 md:whitespace-nowrap whitespace-normal relative ${
                    selectedTab === 'seller'
                      ? 'bg-main dark:hover:bg-opacity-70  text-white ring-main disabled:opacity-50'
                      : 'bg-secondary-500 dark:hover:bg-opacity-70  text-white ring-secondary-500'
                  }`}
                >
                  Shop
                </button>
              </Tab>
              <Tab className="outline-none">
                <button
                  onClick={() => setSelectedTab('reseller')}
                  className={`font-semibold  text-sm leading-6 px-6 md:py-3 py-[10px] rounded-r-lg capitalize  transition-all duration-150 md:whitespace-nowrap whitespace-normal relative ${
                    selectedTab === 'reseller'
                      ? 'bg-main dark:hover:bg-opacity-70  text-white ring-main disabled:opacity-50'
                      : 'bg-secondary-500 dark:hover:bg-opacity-70  text-white ring-secondary-500'
                  }`}
                >
                  Reseller
                </button>
              </Tab>
            </Tab.List>
            <h6 className="my-4 md:text-[18px]">
              <b>Note</b> Launch Offer: Pay for One Month, keep shop operation for 2 Months. Offer is valid for 3 Months only!
            </h6>
            <Tab.Panels className="w-full">
              <Tab.Panel>
                <ShopPricing isSubmitting={isSubmitting} handlePurchase={handlePurchase} plans={plans.filter((item) => item.for === selectedTab)} />
                <div className="flex justify-center">
                  <div className="mt-[50px]  lg:w-[88%] w-full">
                    <h1 className="text-lg xs:text-xl md:text-xl lg:text-2xl xl:text-3xl">Shop Pricing Terms</h1>

                    <ul>
                      <li className="flex item-center mt-2">
                        <Icon className="mt-[2px] mr-1" icon="mdi:progress-check" /> No commissions on your Sales, Pay for your Digital Shop’s monthly rent and Sell your contents
                        to Pakistan.
                      </li>
                      <li className="flex item-center mt-2">
                        <Icon className="mt-[2px] mr-1" icon="mdi:progress-check" /> Select your Shop Level with Below Plans.
                      </li>
                      <li className="flex item-center mt-2">
                        <Icon className="mt-[2px] mr-1" icon="mdi:progress-check" /> No hassle to call or SMS, Enter your information and submit for approval.
                      </li>
                      <li className="flex item-center mt-2">
                        <Icon className="mt-[2px] mr-1" icon="mdi:progress-check" /> Gold & Platinum shops will be visible to buyers in NA & UAE.
                      </li>
                    </ul>
                  </div>
                </div>
              </Tab.Panel>
              <Tab.Panel>
                <ResellerPricing isSubmitting={isSubmitting} handlePurchase={handlePurchase} plans={plans.filter((item) => item.for === selectedTab)} />
                <div className="flex justify-center">
                  <div className="mt-[50px] lg:w-[88%] w-full">
                    <h1 className="text-lg xs:text-xl md:text-xl lg:text-2xl xl:text-3xl">Rseller Pricing Terms</h1>

                    <ul>
                      <li className="flex item-center mt-2">
                        <Icon className="mt-[2px] mr-1" icon="mdi:progress-check" /> No commissions on your Sales, Pay for your Digital Shop’s monthly rent and Display your
                        contents to Pakistan.
                      </li>
                      <li className="flex item-center mt-2">
                        <Icon className="mt-[2px] mr-1" icon="mdi:progress-check" /> Select your Shop Level with Below Plans.
                      </li>
                      <li className="flex item-center mt-2">
                        <Icon className="mt-[2px] mr-1" icon="mdi:progress-check" /> No hassle to call or SMS, Enter your information and submit for approval.
                      </li>
                    </ul>
                  </div>
                </div>
              </Tab.Panel>
            </Tab.Panels>
          </Tab.Group>
        </div>
      )}
    </>
  );
};

export default PricingPlans;
