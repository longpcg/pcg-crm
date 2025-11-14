import React, { useContext, useState, useCallback } from 'react';
import { AppContext } from '../App';
import { User, UserRole } from '../types';
import { PlusIcon } from './common/Icons';
import Modal from './common/Modal';

const UserManagement: React.FC = () => {
    const context = useContext(AppContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newUserName, setNewUserName] = useState('');
    const [newUserPassword, setNewUserPassword] = useState('');
    const [newUserRole, setNewUserRole] = useState<UserRole>(UserRole.SALES);

    if (!context) {
        return <p>Đang tải dữ liệu người dùng...</p>;
    }

    const { users, addUser, currentUser } = context;

    const handleAddUser = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        if (newUserName.trim() === '' || newUserPassword.trim() === '') {
            alert('Tên người dùng và mật khẩu không được để trống.');
            return;
        }
        addUser({ name: newUserName, role: newUserRole, password: newUserPassword });
        setIsModalOpen(false);
        setNewUserName('');
        setNewUserPassword('');
        setNewUserRole(UserRole.SALES);
    }, [addUser, newUserName, newUserRole, newUserPassword]);

    if (currentUser.role !== UserRole.ADMIN) {
        return (
             <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <h2 className="text-2xl font-bold text-red-600">Truy cập bị từ chối</h2>
                <p className="text-gray-600 mt-2">Bạn không có quyền truy cập vào trang này.</p>
            </div>
        )
    }

    return (
        <>
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Quản lý Người dùng</h2>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center space-x-2 transition-colors"
                    >
                        <PlusIcon />
                        <span>Thêm người dùng</span>
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tên người dùng</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vai trò</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            user.role === UserRole.ADMIN ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Thêm Người dùng mới">
                <form onSubmit={handleAddUser}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="userName" className="block text-sm font-medium text-gray-700">
                                Tên người dùng
                            </label>
                            <input
                                type="text"
                                id="userName"
                                value={newUserName}
                                onChange={(e) => setNewUserName(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="Nhập tên người dùng"
                                required
                            />
                        </div>
                         <div>
                            <label htmlFor="userPassword" className="block text-sm font-medium text-gray-700">
                                Mật khẩu
                            </label>
                            <input
                                type="password"
                                id="userPassword"
                                value={newUserPassword}
                                onChange={(e) => setNewUserPassword(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="Nhập mật khẩu"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="userRole" className="block text-sm font-medium text-gray-700">
                                Vai trò
                            </label>
                            <select
                                id="userRole"
                                value={newUserRole}
                                onChange={(e) => setNewUserRole(e.target.value as UserRole)}
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                            >
                                <option value={UserRole.SALES}>Kinh doanh</option>
                                <option value={UserRole.ADMIN}>Quản trị viên</option>
                            </select>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            Thêm người dùng
                        </button>
                    </div>
                </form>
            </Modal>
        </>
    );
};

export default UserManagement;