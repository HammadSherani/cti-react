import Card from '@/components/ui/Card';
import { useState, useEffect } from 'react';
import { handleError } from '../../utils/function';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { getSellerHome } from '../../constant/apiRoutes';
import DashboardLoader from '../../components/DashboardLoader';
import EarningChart from '../../components/sellerpartials/widget/chart/earning-chart';
import GroupChart4 from '../../components/sellerpartials/widget/chart/group-chart-4';
import { categories } from '../../constant/data';
import Alert from '../../components/ui/Alert';
import OrderCards from '../../components/sellerpartials/widget/chart/orderCards';

const Dashboard = () => {
  const { token } = useSelector((state) => state.auth);

  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(getSellerHome, {
          headers: { Authorization: token },
          signal: controller.signal,
        });
        if (data.error === false) {
          console.log(data);
          setData(data.data);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, [token]);

  return (
    <>
      {isLoading ? (
        <DashboardLoader />
      ) : (
        <div className="space-y-5">
          {/* {data?.user?.approval === 2 && (
            <Alert className="alert-warning mb-2" label={`Your account approval is pending from the Integrate. Please await confirmation.`} dismissible icon={'ep:warning'} />
          )}

          {data?.reason && (
            <Alert className="alert-danger mb-2">
              <div className="flex justify-between">
                <span className="font-bold">
                  Approval Rejection Reason : <span className="font-normal">{data.reason}</span>
                </span>
                <a href="mailto:support@viewnshop.com">support@viewnshop.com</a>
              </div>
            </Alert>
          )} */}

          <Card title="Products" bodyClass="grid lg:grid-cols-3 grid-cols-1 gap-4 px-4 py-6">
            <GroupChart4 data={data} />
          </Card>
          <Card title="Orders" bodyClass="grid lg:grid-cols-4 grid-cols-1 gap-4 px-4 py-6">
            <OrderCards data={data} />
          </Card>
        </div>
      )}
    </>
  );
};

export default Dashboard;
