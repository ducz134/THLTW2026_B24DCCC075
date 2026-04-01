import React, { useState } from 'react';
import { Tabs, Table, Button, Modal, Input, Tag, Space, Card, Row, Col, message } from 'antd';
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type Status = 'Approved' | 'Pending' | 'Rejected';

interface Club {
  id: string;
  name: string;
  leader: string;
  isActive: boolean;
  avatar: string;
  foundedDate: string;
  description: string;
}

interface Registration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  clubId: string;
  status: Status;
  note?: string;
  history?: string[];
}

interface ChartDataItem {
  name: string;
  Approved: number;
  Pending: number;
  Rejected: number;
}

interface RowSelectionConfig {
  selectedRowKeys: React.Key[];
  onChange: (keys: React.Key[]) => void;
}

const ClubSystem = () => {
  // --- STATE QUẢN LÝ DỮ LIỆU ---
  const [clubs] = useState<Club[]>([
    { id: '1', name: 'CLB Guitar', leader: 'Nguyễn Văn A', isActive: true, avatar: 'https://via.placeholder.com/50', foundedDate: '2023-01-01', description: 'Yêu âm nhạc' },
    { id: '2', name: 'CLB IT', leader: 'Trần Văn B', isActive: true, avatar: 'https://via.placeholder.com/50', foundedDate: '2022-05-10', description: 'Code dạo' },
  ]);

  const [registrations, setRegistrations] = useState<Registration[]>([
    { id: 'r1', fullName: 'Lê Văn C', email: 'c@gmail.com', phone: '0912', clubId: '1', status: 'Pending' },
    { id: 'r2', fullName: 'Phạm Thị D', email: 'd@gmail.com', phone: '0988', clubId: '2', status: 'Pending' },
  ]);

  const [selectedRows, setSelectedRows] = useState<React.Key[]>([]);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  // --- LOGIC XỬ LÝ DUYỆT ĐƠN ---
  const handleBulkAction = (newStatus: Status) => {
    if (newStatus === 'Rejected' && !rejectReason) {
      setIsRejectModalOpen(true);
      return;
    }

    const now = new Date().toLocaleString();
    const updated = registrations.map(reg => {
      if (selectedRows.includes(reg.id)) {
        const historyEntry = `Admin đã ${newStatus === 'Approved' ? 'Duyệt' : 'Từ chối'} vào lúc ${now} ${rejectReason ? 'với lý do: ' + rejectReason : ''}`;
        return { 
          ...reg, 
          status: newStatus, 
          note: rejectReason || reg.note,
          history: [...(reg.history || []), historyEntry]
        };
      }
      return reg;
    });

    setRegistrations(updated);
    setSelectedRows([]);
    setRejectReason('');
    setIsRejectModalOpen(false);
    message.success(`Đã cập nhật ${selectedRows.length} đơn đăng ký!`);
  };

  // --- COMPONENT CON: THỐNG KÊ ---
  const StatisticsTab = () => {
    const chartData = clubs.map(club => ({
      name: club.name,
      Approved: registrations.filter(r => r.clubId === club.id && r.status === 'Approved').length,
      Pending: registrations.filter(r => r.clubId === club.id && r.status === 'Pending').length,
      Rejected: registrations.filter(r => r.clubId === club.id && r.status === 'Rejected').length,
    }));

    return (
      <div style={{ height: 400, marginTop: 20 }}>
        <h3>Biểu đồ thống kê đăng ký theo CLB</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Approved" fill="#52c41a" name="Đã duyệt" />
            <Bar dataKey="Pending" fill="#faad14" name="Chờ duyệt" />
            <Bar dataKey="Rejected" fill="#f5222d" name="Từ chối" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };

  return (
    <Card title="Hệ thống Quản lý Câu lạc bộ PTIT" style={{ margin: 20 }}>
      <Tabs defaultActiveKey="2">
        {/* TAB 1: DANH SÁCH CLB */}
        <Tabs.TabPane tab="1. Danh sách Câu lạc bộ" key="1">
          <Table 
            dataSource={clubs} 
            rowKey="id"
            columns={[
              { title: 'Ảnh', dataIndex: 'avatar', render: (url) => <img src={url} alt="avatar" /> },
              { title: 'Tên CLB', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
              { title: 'Chủ nhiệm', dataIndex: 'leader' },
              { title: 'Trạng thái', dataIndex: 'isActive', render: (val) => val ? <Tag color="green">Hoạt động</Tag> : <Tag>Khóa</Tag> },
              { title: 'Thao tác', render: () => <Button type="link">Chỉnh sửa / Xem TV</Button> }
            ]} 
          />
        </Tabs.TabPane>

        {/* TAB 2: QUẢN LÝ ĐƠN ĐĂNG KÝ (TRỌNG TÂM) */}
        <Tabs.TabPane tab="2. Quản lý Đơn đăng ký" key="2">
          <Space style={{ marginBottom: 16 }}>
            <Button 
              type="primary" 
              disabled={selectedRows.length === 0} 
              onClick={() => handleBulkAction('Approved')}
            >
              Duyệt đơn đã chọn
            </Button>
            <Button 
              danger 
              disabled={selectedRows.length === 0} 
              onClick={() => setIsRejectModalOpen(true)}
            >
              Từ chối đơn đã chọn
            </Button>
          </Space>

          <Table 
            rowSelection={{ selectedRowKeys: selectedRows, onChange: (keys) => setSelectedRows(keys) }}
            dataSource={registrations}
            rowKey="id"
            columns={[
              { title: 'Họ tên', dataIndex: 'fullName' },
              { title: 'Câu lạc bộ', dataIndex: 'clubId', render: (id) => clubs.find(c => c.id === id)?.name },
              { title: 'Trạng thái', dataIndex: 'status', render: (s) => (
                <Tag color={s === 'Approved' ? 'green' : s === 'Rejected' ? 'red' : 'gold'}>{s}</Tag>
              )},
              { title: 'Lịch sử', dataIndex: 'history', render: (h) => h?.map((item: string, i: number) => <div key={i} style={{fontSize: '10px'}}>{item}</div>) }
            ]}
          />
        </Tabs.TabPane>

        {/* TAB 4: BÁO CÁO THỐNG KÊ */}
        <Tabs.TabPane tab="4. Báo cáo và Thống kê" key="4">
          <Row gutter={16}>
            <Col span={8}><Card><p>Tổng CLB</p><h2>{clubs.length}</h2></Card></Col>
            <Col span={8}><Card><p>Đơn chờ duyệt</p><h2 style={{color: '#faad14'}}>{registrations.filter(r => r.status === 'Pending').length}</h2></Card></Col>
            <Col span={8}><Card><p>Đơn đã duyệt</p><h2 style={{color: '#52c41a'}}>{registrations.filter(r => r.status === 'Approved').length}</h2></Card></Col>
          </Row>
          <StatisticsTab />
        </Tabs.TabPane>
      </Tabs>

      {/* Modal từ chối bắt buộc nhập lý do */}
      <Modal 
        title="Lý do từ chối" 
        visible={isRejectModalOpen} 
        onOk={() => {
          if(!rejectReason) {
            message.error("Vui lòng nhập lý do!");
            return;
          }
          handleBulkAction('Rejected');
        }}
        onCancel={() => setIsRejectModalOpen(false)}
      >
        <Input.TextArea 
          rows={4} 
          placeholder="Nhập lý do từ chối (bắt buộc)..." 
          value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)}
        />
      </Modal>
    </Card>
  );
};

export default ClubSystem;