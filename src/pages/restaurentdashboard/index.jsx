// import GroupChart2 from "@/components/affiliatepartials/widget/chart/group-chart-2";
import GroupChart1 from '@/components/affiliatepartials/widget/chart/group-chart-1';
import GroupChart5 from '@/components/affiliatepartials/widget/chart/group-chart5';
import Card from '@/components/ui/Card';
import { useState, useEffect } from 'react';
import { handleError } from '../../utils/function';
import axios from 'axios';
import { getResellerHome } from '../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import DashboardLoader from '../../components/DashboardLoader';
import PollerAreaChart from '../../components/chart/chartjs/PollerAreaChart';
import Alert from '../../components/ui/Alert';
import moment from 'moment';
import UsageChart from '../../components/affiliatepartials/widget/chart/usage-chart';

// import LatestOrders from "../../components/affiliatepartials/LatestOrders"
const Home = () => {
  const { token, user } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState({});

  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(getResellerHome, { headers: { Authorization: token } });
        if (data.error === false) {
          setData(data.data);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    // getData();
  }, [token]);

  return (
    <>
      {isLoading ? (
        <DashboardLoader />
      ) : (
        <>
          {user && user.plan && user.plan.expiry && moment(user.plan.expiry).diff(moment(), 'days') <= 5 && (
            <Alert className="alert-danger mb-2" label={`Your Plan Is Expiring Within ${moment(user.plan.expiry).from(false)}`} dismissible icon={'ep:warning'} />
          )}
          <div className="mb-5">
            <Card>
              <div className="grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 place-content-center">
                <GroupChart5 data={data} />
              </div>
            </Card>
          </div>

          {/* <div className="grid grid-cols-12 gap-5 mb-5">
            <div className="2xl:col-span-12 lg:col-span-12 col-span-12">
              <Card bodyClass="p-4">
                <div className="grid md:grid-cols-4 col-span-1 gap-4">
                  <GroupChart2 data={data} />
                </div>
              </Card>
            </div>
          </div> */}
          <div className="mb-5">
            <Card>
              <div className="grid xl:grid-cols-4 lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 place-content-center">
                <GroupChart1 data={data} />
              </div>
            </Card>
          </div>
          <div className="grid grid-cols-12 gap-5 mb-5">
            <div className="lg:col-span-12 col-span-12">
              <Card title={'product'}>
                <div className="legend-ring">
                  <PollerAreaChart data={data[`productCount`]} selected={'product'} />
                </div>
              </Card>
            </div>
          </div>

          {user?.plan && user?.plan?.memoryLimit && (
            <div>
              <Card title={'Storage Usage'}>
                <UsageChart total={user?.plan?.memoryLimit || 0} used={data?.storageUsuage || 0} />
              </Card>
            </div>
          )}
          {/* <LatestOrders data={data.lattestOrder}/> */}
        </>
      )}
    </>
  );
};

export default Home;
