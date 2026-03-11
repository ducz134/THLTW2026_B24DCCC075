import React, { useState } from 'react';
import { Button, Card, Table, Tag, Typography, Statistic, Row, Col } from 'antd';
import { TrophyOutlined, HistoryOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

// 1. Định nghĩa kiểu dữ liệu
type Choice = 'Kéo' | 'Búa' | 'Bao';

interface GameHistory {
  key: number;
  userChoice: Choice;
  computerChoice: Choice;
  result: 'Thắng' | 'Thua' | 'Hòa';
  time: string;
}

const OanTuTi: React.FC = () => {
  // 2. State quản lý trò chơi
  const [history, setHistory] = useState<GameHistory[]>([]);
  const [currentResult, setCurrentResult] = useState<GameHistory | null>(null);

  const choices: Choice[] = ['Kéo', 'Búa', 'Bao'];

  const playGame = (userChoice: Choice) => {
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result: 'Thắng' | 'Thua' | 'Hòa';

    if (userChoice === computerChoice) {
      result = 'Hòa';
    } else if (
      (userChoice === 'Kéo' && computerChoice === 'Bao') ||
      (userChoice === 'Búa' && computerChoice === 'Kéo') ||
      (userChoice === 'Bao' && computerChoice === 'Búa')
    ) {
      result = 'Thắng';
    } else {
      result = 'Thua';
    }

    const newRound: GameHistory = {
      key: Date.now(),
      userChoice,
      computerChoice,
      result,
      time: new Date().toLocaleTimeString(),
    };

    setCurrentResult(newRound);
    setHistory([newRound, ...history]);
  };

  // 3. Cấu hình bảng lịch sử (Dùng Ant Design cho chuyên nghiệp)
  const columns = [
    { title: 'Thời gian', dataIndex: 'time', key: 'time' },
    { title: 'Bạn chọn', dataIndex: 'userChoice', key: 'userChoice', render: (text: string) => <strong>{text}</strong> },
    { title: 'Máy chọn', dataIndex: 'computerChoice', key: 'computerChoice' },
    {
      title: 'Kết quả',
      dataIndex: 'result',
      key: 'result',
      render: (result: string) => {
        let color = result === 'Thắng' ? 'green' : result === 'Thua' ? 'red' : 'gray';
        return <Tag color={color}>{result.toUpperCase()}</Tag>;
      },
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <Card bordered={false} style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <Title level={2} style={{ textAlign: 'center' }}>
          <TrophyOutlined /> Trò chơi Oẳn Tù Tì
        </Title>
        <Text type="secondary" style={{ display: 'block', textAlign: 'center', marginBottom: '20px' }}>
          Chọn một trong ba để đấu với máy tính
        </Text>

        {/* Khu vực nút bấm */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '30px' }}>
          {choices.map((item) => (
            <Button 
              key={item} 
              type="primary" 
              size="large" 
              onClick={() => playGame(item)}
              style={{ minWidth: '100px', height: '50px', fontSize: '18px' }}
            >
              {item}
            </Button>
          ))}
        </div>

        {/* Hiển thị kết quả ván hiện tại */}
        {currentResult && (
          <Row gutter={16} justify="center" style={{ marginBottom: '30px', background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
            <Col span={8}>
              <Statistic title="Bạn chọn" value={currentResult.userChoice} />
            </Col>
            <Col span={8}>
              <Statistic title="Máy chọn" value={currentResult.computerChoice} />
            </Col>
            <Col span={8}>
              <Statistic 
                title="Kết quả" 
                value={currentResult.result} 
                valueStyle={{ color: currentResult.result === 'Thắng' ? '#3f8600' : currentResult.result === 'Thua' ? '#cf1322' : '#666' }} 
              />
            </Col>
          </Row>
        )}

        {/* Bảng lịch sử */}
        <Title level={4}>
          <HistoryOutlined /> Lịch sử đấu
        </Title>
        <Table 
          dataSource={history} 
          columns={columns} 
          pagination={{ pageSize: 5 }} 
          size="middle"
        />
      </Card>
    </div>
  );
};

export default OanTuTi;