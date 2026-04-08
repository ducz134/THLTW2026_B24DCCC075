import React, { useState } from 'react';
import { 
  Layout, Menu, Card, Row, Col, Select, Input, Rate, Button, 
  Table, Progress, Alert, Tag, Space, Typography 
} from 'antd';
import { 
  HomeOutlined, CalendarOutlined, PieChartOutlined, 
  SettingOutlined, PlusOutlined, DeleteOutlined 
} from '@ant-design/icons';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend
} from 'recharts';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;

// --- Interfaces & Mock Data ---
interface Destination {
  id: string;
  name: string;
  type: 'beach' | 'mountain' | 'city';
  price: number;
  rating: number;
  image: string;
  description: string;
  costs: { food: number; stay: number; transport: number };
}

const MOCK_DESTINATIONS: Destination[] = [
  { id: '1', name: 'Đà Nẵng', type: 'beach', price: 2000000, rating: 4.5, image: 'https://via.placeholder.com/300x200', description: 'Thành phố đáng sống', costs: { food: 500, stay: 1000, transport: 500 } },
  { id: '2', name: 'Sapa', type: 'mountain', price: 1500000, rating: 4.8, image: 'https://via.placeholder.com/300x200', description: 'Xứ sở sương mù', costs: { food: 400, stay: 800, transport: 300 } },
  { id: '3', name: 'Hà Nội', type: 'city', price: 1800000, rating: 4.2, image: 'https://via.placeholder.com/300x200', description: 'Thủ đô ngàn năm văn hiến', costs: { food: 600, stay: 900, transport: 300 } },
];

// --- Components ---

const TravelApp: React.FC = () => {
  const [currentTab, setCurrentTab] = useState('1');
  const [destinations] = useState<Destination[]>(MOCK_DESTINATIONS);
  const [itinerary, setItinerary] = useState<{ day: number; spots: Destination[] }[]>([{ day: 1, spots: [] }]);
  const [budgetLimit] = useState(5000000);

  // 1. Trang Chủ - Khám phá
  const HomeView = () => (
    <div style={{ padding: '20px' }}>
      <Space style={{ marginBottom: 20, flexWrap: 'wrap' }}>
        <Select defaultValue="all" style={{ width: 150 }}>
          <Option value="all">Tất cả loại hình</Option>
          <Option value="beach">Biển</Option>
          <Option value="mountain">Núi</Option>
          <Option value="city">Thành phố</Option>
        </Select>
        <Input.Search placeholder="Tìm địa điểm..." style={{ width: 250 }} />
      </Space>
      
      <Row gutter={[16, 16]}>
        {destinations.map(item => (
          <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
            <Card
              hoverable
              cover={<img alt={item.name} src={item.image} />}
              actions={[<Button type="primary" onClick={() => addToItinerary(item)}>Thêm vào lịch</Button>]}
            >
              <Card.Meta title={item.name} description={item.description} />
              <div style={{ marginTop: 10 }}>
                <Rate disabled defaultValue={item.rating} allowHalf style={{ fontSize: 14 }} />
                <div style={{ fontWeight: 'bold', color: '#f5222d' }}>{item.price.toLocaleString()} VNĐ</div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );

  // 2. Tạo lịch trình
  const addToItinerary = (dest: Destination) => {
    const newItinerary = [...itinerary];
    newItinerary[0].spots.push(dest);
    setItinerary(newItinerary);
    setCurrentTab('2');
  };

  const ItineraryView = () => {
    const totalCost = itinerary.reduce((sum, day) => sum + day.spots.reduce((s, d) => s + d.price, 0), 0);
    
    return (
      <div style={{ padding: '20px' }}>
        <Title level={4}>Kế hoạch của bạn</Title>
        {itinerary.map(day => (
          <Card title={`Ngày ${day.day}`} key={day.day} style={{ marginBottom: 16 }}>
            {day.spots.map((spot, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, padding: '8px', background: '#f5f5f5', borderRadius: 4 }}>
                <Text>{spot.name}</Text>
                <Button type="text" danger icon={<DeleteOutlined />} />
              </div>
            ))}
            <Button type="dashed" block icon={<PlusOutlined />}>Thêm điểm đến từ danh sách</Button>
          </Card>
        ))}
        <Alert message={`Tổng dự kiến: ${totalCost.toLocaleString()} VNĐ`} type="info" showIcon />
      </div>
    );
  };

  // 3. Quản lý ngân sách
  const BudgetView = () => {
    const data = [
      { name: 'Ăn uống', value: 4000 },
      { name: 'Di chuyển', value: 3000 },
      { name: 'Lưu trú', value: 5000 },
    ];
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

    return (
      <div style={{ padding: '20px' }}>
        <Row gutter={24}>
          <Col xs={24} md={12}>
            <Card title="Phân bổ ngân sách">
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {data.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card title="Tình trạng chi tiêu">
              <Text>Hạn mức: {budgetLimit.toLocaleString()} VNĐ</Text>
              <Progress percent={85} status="active" strokeColor="#f5222d" style={{ marginTop: 20 }} />
              <Alert 
                style={{ marginTop: 20 }}
                message="Cảnh báo: Bạn sắp vượt hạn mức chi tiêu cho phép!" 
                type="warning" 
                showIcon 
              />
            </Card>
          </Col>
        </Row>
      </div>
    );
  };

  // 4. Admin
  const AdminView = () => {
    const columns = [
      { title: 'Địa điểm', dataIndex: 'name', key: 'name' },
      { title: 'Loại', dataIndex: 'type', key: 'type', render: (t: string) => <Tag color="blue">{t.toUpperCase()}</Tag> },
      { title: 'Giá', dataIndex: 'price', key: 'price', render: (p: number) => p.toLocaleString() },
      { title: 'Đánh giá', dataIndex: 'rating', key: 'rating' },
      { title: 'Hành động', key: 'action', render: () => <Space><Button size="small">Sửa</Button><Button size="small" danger>Xóa</Button></Space> }
    ];

    return (
      <div style={{ padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <Title level={4}>Quản trị hệ thống</Title>
          <Button type="primary" icon={<PlusOutlined />}>Thêm địa điểm</Button>
        </div>
        <Table dataSource={destinations} columns={columns} rowKey="id" scroll={{ x: 600 }} />
      </div>
    );
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#fff', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#1890ff' }}>TRAVEL PLANNER</div>
        <Menu 
          mode="horizontal" 
          selectedKeys={[currentTab]} 
          onClick={(e) => setCurrentTab(e.key)}
          style={{ borderBottom: 'none', flex: 1, justifyContent: 'flex-end' }}
          items={[
            { key: '1', icon: <HomeOutlined />, label: 'Khám phá' },
            { key: '2', icon: <CalendarOutlined />, label: 'Lịch trình' },
            { key: '3', icon: <PieChartOutlined />, label: 'Ngân sách' },
            { key: '4', icon: <SettingOutlined />, label: 'Admin' },
          ]}
        />
      </Header>

      <Content style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        {currentTab === '1' && <HomeView />}
        {currentTab === '2' && <ItineraryView />}
        {currentTab === '3' && <BudgetView />}
        {currentTab === '4' && <AdminView />}
      </Content>

      <Footer style={{ textAlign: 'center' }}>Travel Planner ©2026 - Responsive Web App</Footer>
    </Layout>
  );
};

export default TravelApp;