import React, { useContext, useMemo, useState } from 'react';
import { AppContext } from '../App';
import { Order, UserRole } from '../types';
import { PRODUCT_NAMES } from '../constants';
import { PlusIcon } from './common/Icons';
import Modal from './common/Modal';

const DetailItem = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-2 border-b border-gray-100">
        <dt className="text-sm font-medium text-gray-500">{label}</dt>
        <dd className="text-sm text-gray-900 sm:col-span-2 mt-1 sm:mt-0">{value}</dd>
    </div>
);

const OrderList: React.FC = () => {
  const context = useContext(AppContext);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  if (!context) {
    return <p>Đang tải dữ liệu đơn hàng...</p>;
  }

  const { orders, customers, currentUser } = context;

  const visibleOrders = useMemo(() => {
    if (currentUser.role === UserRole.ADMIN) {
      return orders;
    }
    const assignedCustomerIds = customers
      .filter(c => c.assignedSalespersonId === currentUser.id)
      .map(c => c.id);
    return orders.filter(o => assignedCustomerIds.includes(o.customerId));
  }, [orders, customers, currentUser]);

  const getCustomerName = (customerId: string) => {
    return customers.find(c => c.id === customerId)?.name || 'N/A';
  };
  
  const formatCurrency = (value: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  const handleRowClick = (order: Order) => {
    setSelectedOrder(order);
  };

  const handleCloseModal = () => {
    setSelectedOrder(null);
  };

  return (
    <>
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Danh sách Đơn hàng</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center space-x-2 transition-colors">
              <PlusIcon />
              <span>Tạo đơn</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mã đơn hàng</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tên khách hàng</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sản phẩm</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Thành tiền</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày lắp đặt</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {visibleOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => handleRowClick(order)}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-600">{order.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{getCustomerName(order.customerId)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{PRODUCT_NAMES[order.productId] || order.productId}</div>
                      <div className="text-sm text-gray-500">{order.material}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-800">{formatCurrency(order.totalPrice)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(order.installationDate).toLocaleDateString('vi-VN')}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Hoàn thành
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={!!selectedOrder} onClose={handleCloseModal} title="Chi tiết Đơn hàng">
        {selectedOrder && (
          <dl>
            <DetailItem label="Mã đơn hàng" value={<span className="font-medium text-indigo-600">{selectedOrder.id}</span>} />
            <DetailItem label="Tên khách hàng" value={getCustomerName(selectedOrder.customerId)} />
            <DetailItem label="Địa chỉ giao hàng" value={selectedOrder.shippingAddress} />
            <DetailItem label="Số điện thoại" value={selectedOrder.phoneNumber} />
            <DetailItem label="Miền" value={selectedOrder.region} />
            <DetailItem label="Mã sản phẩm" value={selectedOrder.productId} />
            <DetailItem label="Tên sản phẩm" value={PRODUCT_NAMES[selectedOrder.productId] || 'Không xác định'} />
            <DetailItem label="Số bộ" value={selectedOrder.sets} />
            <DetailItem label="Chất liệu" value={selectedOrder.material} />
            <DetailItem label="Ray" value={selectedOrder.hasRail ? 'Có ray' : 'Không ray'} />
            <DetailItem label="Chiều dài tổng" value={`${selectedOrder.totalLength}m`} />
            <DetailItem label="Thành tiền" value={<span className="font-semibold text-gray-800">{formatCurrency(selectedOrder.totalPrice)}</span>} />
            <DetailItem label="Ngày lắp đặt" value={new Date(selectedOrder.installationDate).toLocaleDateString('vi-VN')} />
          </dl>
        )}
      </Modal>
    </>
  );
};

export default OrderList;