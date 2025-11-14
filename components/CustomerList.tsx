import React, { useContext, useMemo, useState } from 'react';
import { AppContext } from '../App';
import { Customer, UserRole } from '../types';
import { PlusIcon } from './common/Icons';
import Modal from './common/Modal';

const DetailItem = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-2 border-b border-gray-100">
        <dt className="text-sm font-medium text-gray-500">{label}</dt>
        <dd className="text-sm text-gray-900 sm:col-span-2 mt-1 sm:mt-0">{value}</dd>
    </div>
);

const CustomerList: React.FC = () => {
  const context = useContext(AppContext);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  if (!context) {
    return <p>Đang tải dữ liệu khách hàng...</p>;
  }

  const { customers, currentUser, users } = context;

  const visibleCustomers = useMemo(() => {
    if (currentUser.role === UserRole.ADMIN) {
      return customers;
    }
    return customers.filter(c => c.assignedSalespersonId === currentUser.id);
  }, [customers, currentUser]);
  
  const getSalespersonName = (id: number) => {
    return users.find(u => u.id === id)?.name || 'N/A';
  }

  const handleRowClick = (customer: Customer) => {
    setSelectedCustomer(customer);
  };

  const handleCloseModal = () => {
    setSelectedCustomer(null);
  };

  return (
    <>
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
         <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Danh sách Khách hàng</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center space-x-2 transition-colors">
              <PlusIcon />
              <span>Thêm mới</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tên khách hàng</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Số điện thoại</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kinh doanh phụ trách</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tiềm năng</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Chất lượng Data</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày liên hệ</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {visibleCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => handleRowClick(customer)}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                    <div className="text-sm text-gray-500">{customer.address}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{customer.phoneNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getSalespersonName(customer.assignedSalespersonId)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      customer.potential === 'Cao' ? 'bg-green-100 text-green-800' :
                      customer.potential === 'Trung bình' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {customer.potential}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`font-medium ${customer.dataQuality === 'Chất lượng' ? 'text-green-600' : 'text-red-600'}`}>
                      {customer.dataQuality}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(customer.contactDate).toLocaleDateString('vi-VN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <Modal isOpen={!!selectedCustomer} onClose={handleCloseModal} title="Chi tiết Khách hàng">
        {selectedCustomer && (
          <dl>
            <DetailItem label="Tên khách hàng" value={selectedCustomer.name} />
            <DetailItem label="Địa chỉ" value={selectedCustomer.address} />
            <DetailItem label="Số điện thoại" value={selectedCustomer.phoneNumber} />
            <DetailItem label="Nhu cầu" value={selectedCustomer.needs} />
            <DetailItem label="Nguồn" value={selectedCustomer.source} />
            <DetailItem label="Kinh doanh phụ trách" value={getSalespersonName(selectedCustomer.assignedSalespersonId)} />
            <DetailItem label="Phân loại khách hàng" value={selectedCustomer.classification} />
            <DetailItem label="Thông tin thu được" value={selectedCustomer.infoGathered} />
            <DetailItem label="Đánh giá chất lượng data" value={
                <span className={`font-medium ${selectedCustomer.dataQuality === 'Chất lượng' ? 'text-green-600' : 'text-red-600'}`}>
                    {selectedCustomer.dataQuality}
                </span>
            } />
            <DetailItem label="Đề xuất phương án" value={selectedCustomer.proposedSolution} />
            <DetailItem label="Đánh giá tiềm năng" value={
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    selectedCustomer.potential === 'Cao' ? 'bg-green-100 text-green-800' :
                    selectedCustomer.potential === 'Trung bình' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                }`}>
                    {selectedCustomer.potential}
                </span>
            } />
            <DetailItem label="Ngày liên hệ" value={new Date(selectedCustomer.contactDate).toLocaleDateString('vi-VN')} />
          </dl>
        )}
      </Modal>
    </>
  );
};

export default CustomerList;