import React, { useContext, useState, useMemo } from 'react';
import { AppContext } from '../App';
import { UserRole } from '../types';
import { PRODUCT_NAMES } from '../constants';

const StatCard = ({ title, value }: { title: string; value: string | number }) => (
    <div className="bg-white p-4 rounded-lg shadow">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-semibold text-gray-800">{value}</p>
    </div>
);

const Reports: React.FC = () => {
    const context = useContext(AppContext);
    const [selectedSalesperson, setSelectedSalesperson] = useState<string>('all');
    const [selectedProduct, setSelectedProduct] = useState<string>('all');

    if (!context) {
        return <p>Đang tải dữ liệu báo cáo...</p>;
    }

    const { orders, customers, users, currentUser } = context;

    const formatCurrency = (value: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

    const getSalespersonName = (orderCustomerId: string) => {
        const customer = customers.find(c => c.id === orderCustomerId);
        if (customer) {
            return users.find(u => u.id === customer.assignedSalespersonId)?.name || 'N/A';
        }
        return 'N/A';
    };
    
    const getCustomerName = (customerId: string) => {
        return customers.find(c => c.id === customerId)?.name || 'N/A';
    };

    const filteredOrders = useMemo(() => {
        let tempOrders = [...orders];

        if (currentUser.role !== UserRole.ADMIN) {
             const assignedCustomerIds = customers
                .filter(c => c.assignedSalespersonId === currentUser.id)
                .map(c => c.id);
            tempOrders = tempOrders.filter(o => assignedCustomerIds.includes(o.customerId));
        }

        if (selectedSalesperson !== 'all') {
            const salespersonId = parseInt(selectedSalesperson, 10);
            const assignedCustomerIds = customers
                .filter(c => c.assignedSalespersonId === salespersonId)
                .map(c => c.id);
            tempOrders = tempOrders.filter(o => assignedCustomerIds.includes(o.customerId));
        }

        if (selectedProduct !== 'all') {
            tempOrders = tempOrders.filter(o => o.productId === selectedProduct);
        }

        return tempOrders;
    }, [orders, customers, currentUser, selectedSalesperson, selectedProduct]);

    const filteredRevenue = useMemo(() => {
        return filteredOrders.reduce((acc, order) => acc + order.totalPrice, 0);
    }, [filteredOrders]);

    const productOptions = useMemo(() => {
        const allProductIds = orders.map(o => o.productId);
        return [...new Set(allProductIds)].map(id => ({ id, name: PRODUCT_NAMES[id] || id }));
    }, [orders]);


    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Báo cáo Chi tiết</h2>

            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {currentUser.role === UserRole.ADMIN && (
                         <div>
                            <label htmlFor="salesperson-filter" className="block text-sm font-medium text-gray-700 mb-1">
                                Lọc theo nhân viên
                            </label>
                            <select
                                id="salesperson-filter"
                                value={selectedSalesperson}
                                onChange={e => setSelectedSalesperson(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            >
                                <option value="all">Tất cả nhân viên</option>
                                {users.filter(u => u.role === UserRole.SALES).map(user => (
                                    <option key={user.id} value={user.id}>{user.name}</option>
                                ))}
                            </select>
                        </div>
                    )}
                    <div>
                         <label htmlFor="product-filter" className="block text-sm font-medium text-gray-700 mb-1">
                            Lọc theo sản phẩm
                        </label>
                        <select
                            id="product-filter"
                            value={selectedProduct}
                            onChange={e => setSelectedProduct(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                        >
                            <option value="all">Tất cả sản phẩm</option>
                            {productOptions.map(product => (
                                 <option key={product.id} value={product.id}>{product.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <StatCard title="Tổng doanh số (đã lọc)" value={formatCurrency(filteredRevenue)} />
                    <StatCard title="Số đơn hàng (đã lọc)" value={filteredOrders.length} />
                </div>
            </div>

            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Danh sách đơn hàng chi tiết</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mã đơn hàng</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Khách hàng</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sản phẩm</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nhân viên</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Thành tiền</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày lắp đặt</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredOrders.map(order => (
                                <tr key={order.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-600">{order.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{getCustomerName(order.customerId)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{PRODUCT_NAMES[order.productId] || order.productId}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getSalespersonName(order.customerId)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-800">{formatCurrency(order.totalPrice)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(order.installationDate).toLocaleDateString('vi-VN')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {filteredOrders.length === 0 && <p className="text-center py-4 text-gray-500">Không có đơn hàng nào phù hợp với bộ lọc.</p>}
                </div>
            </div>
        </div>
    );
};

export default Reports;
