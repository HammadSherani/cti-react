import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import Card from '@/components/ui/Card';
// import NoData from '@/assets/images/vectors/download.png';
import { handleError } from '../../../utils/function';
import axios from 'axios';
import { getUserOrderPlaced } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import DashboardLoader from '../../../components/DashboardLoader';
import { orderColumn } from '../../../constant/columns';
import OrderTable from '../../../components/partials/Table/order-table';
import { Tab } from '@headlessui/react';

const Orders = () => {
  const { token } = useSelector((state) => state.auth);
  const columns = useMemo(() => orderColumn, []);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const getData = useCallback(
    async (contentType) => {
      try {
        setIsLoading(true);
        const { data } = await axios.post(getUserOrderPlaced, { contentType }, { headers: { Authorization: token } });
        if (data.error === false) {
          setData(data?.data?.order || []);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    },
    [token],
  );
  useEffect(() => {
    const controller = new AbortController();
    getData(1);
    return () => controller.abort();
  }, []);

  const handleTabChange = async (index) => {
    getData(index + 1);
  };

  return (
    <Tab.Group onChange={handleTabChange}>
      <Tab.List className="lg:space-x-8 md:space-x-4 space-x-2 flex justify-end mb-4">
        <Tab as={Fragment}>
          {({ selected }) => (
            <button
              className={`text-[11px] xs:text-sm font-medium mb-0 capitalize dark:bg-slate-800 ring-0 foucs:ring-0 focus:outline-none px-0 transition duration-150 before:transition-all before:duration-150 relative before:absolute before:left-1/2 before:bottom-[-1px] before:h-[1.5px] before:bg-main before:-translate-x-1/2 ${
                selected ? 'text-main before:w-full' : 'text-slate-500 before:w-0 dark:text-slate-300'
              }`}
            >
              Products
            </button>
          )}
        </Tab>
        <Tab as={Fragment}>
          {({ selected }) => (
            <button
              className={`text-[11px] xs:text-sm font-medium mb-0 capitalize dark:bg-slate-800 ring-0 foucs:ring-0 focus:outline-none px-0 transition duration-150 before:transition-all before:duration-150 relative before:absolute before:left-1/2 before:bottom-[-1px] before:h-[1.5px] before:bg-main before:-translate-x-1/2 ${
                selected ? 'text-main before:w-full' : 'text-slate-500 before:w-0 dark:text-slate-300'
              }`}
            >
              Items
            </button>
          )}
        </Tab>
      </Tab.List>
      <Tab.Panels>
        <Tab.Panel>
          {isLoading ? (
            <DashboardLoader />
          ) : (
            <Card noborder>
              <div className="md:flex justify-between items-center mb-6">
                <h4 className="card-title">Orders</h4>
              </div>
              <OrderTable columns={columns} data={data} />
            </Card>
          )}
        </Tab.Panel>
        <Tab.Panel>
          {isLoading ? (
            <DashboardLoader />
          ) : (
            <Card noborder>
              <div className="md:flex justify-between items-center mb-6">
                <h4 className="card-title">Orders</h4>
              </div>
              <OrderTable columns={columns} data={data} />
            </Card>
          )}
        </Tab.Panel>
      </Tab.Panels>
    </Tab.Group>
  );
};

export default Orders;
