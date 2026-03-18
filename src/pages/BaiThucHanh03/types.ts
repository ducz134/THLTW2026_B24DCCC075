export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number;
}

export interface Staff {
  id: string;
  name: string;
  dailyLimit: number;
  schedule: string;
}

export interface Appointment {
  id: string;
  customerName: string;
  staffId: string;
  serviceId: string;
  date: string;
  time: string;
  status: 'Chờ duyệt' | 'Xác nhận' | 'Hoàn thành' | 'Hủy';
}