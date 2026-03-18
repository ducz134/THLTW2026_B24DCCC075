import React, { useState } from 'react';

// Định nghĩa kiểu dữ liệu ngay trong file để tránh lỗi import
interface Staff {
  id: string;
  name: string;
}

interface Service {
  id: string;
  name: string;
}

interface Appointment {
  id: string;
  customerName: string;
  staffId: string;
  serviceId: string;
  date: string;
  time: string;
  status: 'Chờ duyệt' | 'Xác nhận' | 'Hoàn thành' | 'Hủy';
}

const Bai2: React.FC = () => {
  // Dữ liệu mẫu khởi tạo trực tiếp trong component
  const staffs: Staff[] = [
    { id: '1', name: 'Nguyễn Văn An' },
    { id: '2', name: 'Trần Thị Bình' }
  ];

  const services: Service[] = [
    { id: 's1', name: 'Cắt tóc' },
    { id: 's2', name: 'Làm móng' }
  ];

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [form, setForm] = useState({ customerName: '', staffId: '', serviceId: '', date: '', time: '' });

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.staffId || !form.serviceId) return alert("Vui lòng chọn nhân viên và dịch vụ!");

    // Kiểm tra trùng lịch
    const isConflict = appointments.some(app => 
      app.staffId === form.staffId && app.date === form.date && app.time === form.time && app.status !== 'Hủy'
    );

    if (isConflict) return alert("❌ Nhân viên này đã có lịch vào giờ này!");

    const newApp: Appointment = {
      ...form,
      id: Date.now().toString(),
      status: 'Chờ duyệt'
    };
    setAppointments([...appointments, newApp]);
    setForm({ customerName: '', staffId: '', serviceId: '', date: '', time: '' }); // Reset form
    alert("✅ Đặt lịch thành công!");
  };

  const updateStatus = (id: string, newStatus: Appointment['status']) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status: newStatus } : a));
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-emerald-700">Bài 2: Quản lý Lịch hẹn</h2>

      {/* Form đặt lịch */}
      <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 p-4 bg-emerald-50 rounded-lg">
        <input 
          placeholder="Tên khách hàng" 
          className="p-2 border rounded" 
          value={form.customerName}
          required 
          onChange={e => setForm({...form, customerName: e.target.value})} 
        />
        <select 
          className="p-2 border rounded" 
          value={form.staffId}
          required 
          onChange={e => setForm({...form, staffId: e.target.value})}
        >
          <option value="">-- Chọn nhân viên --</option>
          {staffs.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select 
          className="p-2 border rounded" 
          value={form.serviceId}
          required 
          onChange={e => setForm({...form, serviceId: e.target.value})}
        >
          <option value="">-- Chọn dịch vụ --</option>
          {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <div className="flex gap-2">
          <input type="date" className="p-2 border rounded flex-1" required onChange={e => setForm({...form, date: e.target.value})} />
          <input type="time" className="p-2 border rounded flex-1" required onChange={e => setForm({...form, time: e.target.value})} />
        </div>
        <button type="submit" className="md:col-span-2 bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700 transition">
          Xác nhận Đặt lịch
        </button>
      </form>

      {/* Danh sách lịch hẹn */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 border">Khách hàng</th>
              <th className="p-3 border">Thời gian</th>
              <th className="p-3 border">Trạng thái</th>
              <th className="p-3 border">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 && (
              <tr><td colSpan={4} className="p-4 text-center text-gray-500">Chưa có lịch hẹn nào</td></tr>
            )}
            {appointments.map(app => (
              <tr key={app.id} className="border-b">
                <td className="p-3 font-medium">{app.customerName}</td>
                <td className="p-3 text-sm">{app.time} | {app.date}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    app.status === 'Hoàn thành' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {app.status}
                  </span>
                </td>
                <td className="p-3 space-x-1">
                  <button onClick={() => updateStatus(app.id, 'Hoàn thành')} className="text-xs bg-green-500 text-white px-2 py-1 rounded">Xong</button>
                  <button onClick={() => updateStatus(app.id, 'Hủy')} className="text-xs bg-red-500 text-white px-2 py-1 rounded">Hủy</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Bai2;