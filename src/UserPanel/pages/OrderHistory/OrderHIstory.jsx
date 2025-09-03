import React, { useEffect, useState } from 'react';
import OrderTable from '../../../Component/OrderTable.jsx';
import Footer1 from '../../../Component/Footer1';
// import { getOrders } from '../../../api/user.api.js';
import { useSelector } from 'react-redux';
import PageLoader from '../../../Component/PageLoader.jsx';
import { getDashboradData } from '../../../api/user.api.js';
const OrderHistory = () => {
    const user = useSelector(store => store?.user);
    const userId = user?.user?._id;
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            setIsLoading(true);
            const response = await getDashboradData(userId);
            console.log(response?.data?.totalOrders, "tghjkl");
            setOrders(response?.data?.totalOrders || []);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const filterOrders = (status) => orders?.filter(order => order?.status === status);

    const orderStatuses = ["Pending"];

    if (isLoading) {
        return (
            <div>
                <PageLoader/>
            </div>
        );
    }

    return (
        <div className='flex flex-col gap-5'>
            {orderStatuses?.map((status) => (
                <div key={status}>
                    <h2 className="text-base font-medium text-black/80 mb-2">{status} Orders</h2>
                    <OrderTable orders={filterOrders(status)} isLoading={isLoading} data={filterOrders(status)}  />
                </div>
            ))}
            <Footer1 />
        </div>
    );
};

export default OrderHistory;
