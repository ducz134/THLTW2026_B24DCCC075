import React, { useState } from 'react';

interface Staff {
  id: string;
  name: string;
  dailyLimit: number;
  schedule: string;
}

interface Service {
  id: string;
  name: string;
  price: number;
  duration: number;
}

const StaffServiceManager: React.FC = () => {
  const [staffs, setStaffs] = useState<Staff[]>([]);
  const [services] = useState<Service[]>([]);

  // Hàm thêm nhân viên mẫu
  const addStaff = () => {
    const newStaff: Staff = {
      id: Date.now().toString(),
      name: "Nhân viên mới",
      dailyLimit: 5,
      schedule: "09:00 - 17:00"
    };
    setStaffs([...staffs, newStaff]);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-indigo-700">1. Quản lý Nhân viên & Dịch vụ</h2>
      
      {/* Quản lý Nhân viên */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Danh sách nhân viên</h3>
          <button onClick={addStaff} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm">+ Thêm nhân viên</button>
        </div>
        <div className="grid gap-4">
          {staffs.map(s => (
            <div key={s.id} className="border p-4 rounded-lg flex justify-between items-center hover:bg-gray-50">
              <div>
                <p className="font-medium">{s.name}</p>
                <p className="text-sm text-gray-500">Lịch: {s.schedule} | Giới hạn: {s.dailyLimit} khách/ngày</p>
              </div>
              <button className="text-red-500 text-sm hover:underline" onClick={() => setStaffs(staffs.filter(item => item.id !== s.id))}>Xóa</button>
            </div>
          ))}
        </div>
      </div>

      {/* Quản lý Dịch vụ */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Danh sách dịch vụ</h3>
        <div className="overflow-hidden border rounded-lg">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3">Tên dịch vụ</th>
                <th className="p-3">Giá (VNĐ)</th>
                <th className="p-3">Thời lượng</th>
              </tr>
            </thead>
            <tbody>
              {services.map(svc => (
                <tr key={svc.id} className="border-t">
                  <td className="p-3">{svc.name}</td>
                  <td className="p-3">{svc.price.toLocaleString()}</td>
                  <td className="p-3">{svc.duration} phút</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StaffServiceManager;