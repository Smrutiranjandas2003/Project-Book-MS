import React from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useGetOrderByEmailQuery } from '../../../redux/features/orders/ordersApi';

const UserDashboard = () => {
    const { currentUser } = useAuth();
    const { data: orders = [], isLoading, isError } = useGetOrderByEmailQuery(currentUser?.email);

    if (isLoading) return <div className="text-center py-8 dark:text-white">Loading...</div>;
    if (isError) return <div className="text-center py-8 text-red-600 dark:text-red-400">Error getting orders data</div>;

    return (
        <div className="bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 min-h-screen py-16">
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 shadow-xl rounded-xl p-8">
                <h1 className="text-3xl font-semibold mb-6 dark:text-white">User Dashboard</h1>
                <p className="text-gray-800 dark:text-gray-300 mb-8 text-lg">
                    Welcome, {currentUser?.name || 'User'}! Here are your recent orders:
                </p>

                <div className="mt-8">
                    <h2 className="text-2xl font-semibold mb-6 dark:text-white">Your Orders</h2>
                    {orders.length > 0 ? (
                        <ul className="space-y-6">
                            {orders.map((order) => (
                                <li
                                    key={order._id}
                                    className="bg-white dark:bg-gray-700 dark:text-gray-100 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out"
                                >
                                    <p className="text-xl font-medium text-gray-800 dark:text-gray-200">Order ID: {order._id}</p>
                                    <p className="text-gray-600 dark:text-gray-300 mt-2">Date: {new Date(order?.createdAt).toLocaleDateString()}</p>
                                    <p className="text-gray-600 dark:text-gray-300 mt-2">Total: <span className="font-semibold">${order.totalPrice}</span></p>
                                    
                                    <div className="mt-4">
                                        {order.productIds.map((productId) => (
                                            <p key={productId} className="ml-1 text-sm text-gray-600 dark:text-gray-300">
                                                Product ID: {productId}
                                            </p>
                                        ))}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-600 dark:text-gray-300 text-lg">You have no recent orders.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
