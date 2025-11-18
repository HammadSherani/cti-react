import GroupChart1 from '@/components/partials/widget/chart/group-chart-1';
// import GroupChart5 from "@/components/partials/widget/chart/group-chart5";
// import GroupChart2 from "@/components/partials/widget/chart/group-chart-2";
import Card from '@/components/ui/Card';
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { handleError } from '../../utils/function';
import DashboardLoader from '../../components/DashboardLoader';
import { getUserHome } from '../../constant/apiRoutes';
const Dashboard = () => {
  const { token } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(getUserHome, { headers: { Authorization: token }, signal: controller.signal });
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
    return () => controller.abort();
  }, [token]);

  return (
    <>
      {isLoading ? (
        <DashboardLoader />
      ) : (
        <div>
          {/* <div className="mb-5">
            <Card>
              <div className="grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 place-content-center">
                <GroupChart5 data={data} />
              </div>
            </Card>
          </div> */}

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
        </div>
      )}
    </>
  );
};

export default Dashboard;
