import React, { useContext, useMemo } from 'react';
import { AppContext } from '../App';
import { UserRole } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { RevenueIcon, TotalOrdersIcon, CustomerIcon } from './common/Icons';
import { PRODUCT_NAMES } from '../constants';

const StatCard = ({ title, value, icon, color }: { title: string; value: string | number; icon: React.ReactNode; color: string }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
        <div className={`p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div className="ml-4">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-semibold text-gray-800">{value}</p>
        </div>
    </div>
);

const Dashboard: React.FC = () => {
    const context = useContext(AppContext);

    if (!context) return <p>Đang tải dữ liệu...</p>;

    const { orders, users, customers, currentUser } = context;

    const visibleOrders = useMemo(() => {
        if (currentUser.role === UserRole.ADMIN) {
            return orders;
        }
        const assignedCustomerIds = customers
            .filter(c => c.assignedSalespersonId === currentUser.id)
            .map(c => c.id);
        return orders.filter(o => assignedCustomerIds.includes(o.customerId));
    }, [orders, customers, currentUser]);

    const totalRevenue = useMemo(() => 
        visibleOrders.reduce((acc, order) => acc + order.totalPrice, 0),
    [visibleOrders]);

    const totalOrders = visibleOrders.length;
    
    const visibleCustomers = useMemo(() => {
        if (currentUser.role === UserRole.ADMIN) {
            return customers.length;
        }
        return customers.filter(c => c.assignedSalespersonId === currentUser.id).length;
    }, [customers, currentUser]);

    const salesBySalesperson = useMemo(() => {
        if (currentUser.role !== UserRole.ADMIN) return [];
        const salesData: { [key: string]: number } = {};
        orders.forEach(order => {
            const customer = customers.find(c => c.id === order.customerId);
            if (customer) {
                const salesperson = users.find(u => u.id === customer.assignedSalespersonId);
                if (salesperson) {
                    if (!salesData[salesperson.name]) {
                        salesData[salesperson.name] = 0;
                    }
                    salesData[salesperson.name] += order.totalPrice;
                }
            }
        });
        return Object.keys(salesData).map(name => ({ name, Doanh_số: salesData[name] }));
    }, [orders, customers, users, currentUser.role]);

    const salesByProduct = useMemo(() => {
        const productData: { [key: string]: number } = {};
        visibleOrders.forEach(order => {
            const productName = PRODUCT_NAMES[order.productId] || order.productId;
            if (!productData[productName]) {
                productData[productName] = 0;
            }
            productData[productName] += order.totalPrice;
        });
        return Object.keys(productData).map(name => ({ name, value: productData[name] }));
    }, [visibleOrders]);

    const formatCurrency = (value: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

    const PIE_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Tổng doanh số" value={formatCurrency(totalRevenue)} icon={<RevenueIcon className="w-8 h-8 text-green-500" />} color="bg-green-100" />
                <StatCard title="Tổng đơn hàng" value={totalOrders} icon={<TotalOrdersIcon className="w-8 h-8 text-blue-500" />} color="bg-blue-100" />
                <StatCard title="Số khách hàng" value={visibleCustomers} icon={<CustomerIcon className="w-8 h-8 text-purple-500" />} color="bg-purple-100" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {currentUser.role === UserRole.ADMIN && (
                    <div className="lg:col-span-3 bg-white p-6 rounded-lg shadow-md">
                        <h3 className="font-semibold text-lg text-gray-800 mb-4">Doanh số theo nhân viên</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={salesBySalesperson}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis tickFormatter={formatCurrency} />
                                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                                <Legend />
                                <Bar dataKey="Doanh_số" fill="#4f46e5" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}
                
                <div className={`${currentUser.role === UserRole.ADMIN ? 'lg:col-span-2' : 'lg:col-span-5'} bg-white p-6 rounded-lg shadow-md`}>
                    <h3 className="font-semibold text-lg text-gray-800 mb-4">Tỷ trọng doanh số theo sản phẩm</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={salesByProduct} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                                {salesByProduct.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value: number) => formatCurrency(value)} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;