import React, { useEffect, useState } from 'react';
import HeaderCard from './HeaderCard';
import Footer1 from '../../../Component/Footer1';
import NewMembers from './NewMembers';
import OrderHistoryReport from './OrderHistoryReport';
import { getDashboradData } from '../../../api/user.api';
import PageLoader from '../../../Component/PageLoader';

const DashboardPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const response = await getDashboradData();
      setDashboard(response?.data || {});
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div>
        <PageLoader/>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <HeaderCard data={dashboard} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <OrderHistoryReport />
        </div>
        <NewMembers members={dashboard} />
      </div>
      <Footer1 />
    </div>
  );
};

export default DashboardPage;
