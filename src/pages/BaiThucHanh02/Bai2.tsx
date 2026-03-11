import React, { useState } from 'react';
import { Tabs, Table, Button, Modal, Form, Input, Select, InputNumber, message, Tag, Card, Empty } from 'antd';
import { PlusOutlined, FileTextOutlined, BookOutlined, QuestionCircleOutlined, SettingOutlined } from '@ant-design/icons';

const { TabPane } = Tabs;

// --- Định nghĩa kiểu dữ liệu ---
interface KnowledgeBlock { id: string; name: string; }
interface Subject { id: string; code: string; name: string; credits: number; }
interface Question {
  id: string;
  code: string;
  subjectId: string;
  content: string;
  difficulty: 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';
  blockId: string;
}
interface Exam {
  id: string;
  name: string;
  subjectId: string;
  questions: Question[];
}

const Bai2: React.FC = () => {
  // --- State quản lý dữ liệu ---
  const [blocks] = useState<KnowledgeBlock[]>([{ id: '1', name: 'Tổng quan' }, { id: '2', name: 'Chuyên sâu' }]);
  const [subjects] = useState<Subject[]>([{ id: 's1', code: 'INT1306', name: 'Lập trình Web', credits: 3 }]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('1');
  const [form] = Form.useForm();

  // --- Logic Thêm dữ liệu (Ví dụ cho Câu hỏi) ---
  const handleAddQuestion = (values: any) => {
    const newQ: Question = { ...values, id: Date.now().toString() };
    setQuestions([...questions, newQ]);
    message.success('Đã thêm câu hỏi vào ngân hàng!');
    setIsModalVisible(false);
    form.resetFields();
  };

  // --- Logic Tạo đề thi tự động ---
  const generateExam = (values: any) => {
    const { subjectId, numEasy, numMedium, numHard } = values;

    // Lọc câu hỏi theo môn và độ khó
    const poolEasy = questions.filter(q => q.subjectId === subjectId && q.difficulty === 'Dễ');
    const poolMed = questions.filter(q => q.subjectId === subjectId && q.difficulty === 'Trung bình');
    const poolHard = questions.filter(q => q.subjectId === subjectId && (q.difficulty === 'Khó' || q.difficulty === 'Rất khó'));

    if (poolEasy.length < numEasy || poolMed.length < numMedium || poolHard.length < numHard) {
      message.error('Không đủ câu hỏi trong ngân hàng để tạo đề theo cấu trúc này!');
      return;
    }

    // Lấy ngẫu nhiên
    const selected = [
      ...poolEasy.sort(() => 0.5 - Math.random()).slice(0, numEasy),
      ...poolMed.sort(() => 0.5 - Math.random()).slice(0, numMedium),
      ...poolHard.sort(() => 0.5 - Math.random()).slice(0, numHard),
    ];

    const newExam: Exam = {
      id: `EX${Date.now()}`,
      name: `Đề thi ${subjects.find(s => s.id === subjectId)?.name} - ${new Date().toLocaleDateString()}`,
      subjectId,
      questions: selected
    };

    setExams([...exams, newExam]);
    message.success('Tạo đề thi thành công!');
    setActiveTab('4'); // Chuyển sang tab Đề thi để xem
    return;
  };

  return (
    <Card title="Hệ thống Quản lý Ngân hàng Câu hỏi & Đề thi">
      <Tabs activeKey={activeTab} onChange={setActiveTab} type="card">
        
        {/* 1. KHỐI KIẾN THỨC */}
        <TabPane tab={<span><SettingOutlined />Khối kiến thức</span>} key="1">
          <Button type="primary" icon={<PlusOutlined />} style={{ marginBottom: 16 }}>Thêm khối</Button>
          <Table dataSource={blocks} columns={[{ title: 'Tên khối', dataIndex: 'name', key: 'name' }]} rowKey="id" />
        </TabPane>

        {/* 2. MÔN HỌC */}
        <TabPane tab={<span><BookOutlined />Môn học</span>} key="2">
          <Button type="primary" icon={<PlusOutlined />} style={{ marginBottom: 16 }}>Thêm môn học</Button>
          <Table dataSource={subjects} columns={[
            { title: 'Mã môn', dataIndex: 'code' },
            { title: 'Tên môn', dataIndex: 'name' },
            { title: 'Số tín chỉ', dataIndex: 'credits' }
          ]} rowKey="id" />
        </TabPane>

        {/* 3. QUẢN LÝ CÂU HỎI */}
        <TabPane tab={<span><QuestionCircleOutlined />Ngân hàng Câu hỏi</span>} key="3">
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)} style={{ marginBottom: 16 }}>
            Soạn câu hỏi mới
          </Button>
          <Table dataSource={questions} rowKey="id" columns={[
            { title: 'Mã', dataIndex: 'code' },
            { title: 'Nội dung', dataIndex: 'content', ellipsis: true },
            { title: 'Môn', dataIndex: 'subjectId', render: (id) => subjects.find(s => s.id === id)?.name },
            { title: 'Độ khó', dataIndex: 'difficulty', render: (tag) => (
              <Tag color={tag === 'Khó' ? 'volcano' : tag === 'Dễ' ? 'green' : 'geekblue'}>{tag}</Tag>
            )}
          ]} />
        </TabPane>

        {/* 4. QUẢN LÝ ĐỀ THI */}
        <TabPane tab={<span><FileTextOutlined />Đề thi</span>} key="4">
          <div style={{ display: 'flex', gap: '20px' }}>
            <Card title="Tạo đề thi mới" style={{ width: 400 }}>
              <Form layout="vertical" onFinish={generateExam}>
                <Form.Item name="subjectId" label="Chọn môn học" required><Select options={subjects.map(s => ({ label: s.name, value: s.id }))} /></Form.Item>
                <Form.Item name="numEasy" label="Số câu Dễ"><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
                <Form.Item name="numMedium" label="Số câu Trung bình"><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
                <Form.Item name="numHard" label="Số câu Khó"><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
                <Button type="primary" htmlType="submit" block>Tạo đề ngẫu nhiên</Button>
              </Form>
            </Card>
            
            <div style={{ flex: 1 }}>
              <h3>Danh sách đề thi đã lưu</h3>
              {exams.length === 0 ? <Empty /> : (
                exams.map(ex => (
                  <Card key={ex.id} size="small" style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>{ex.name}</strong>
                      <Tag color="blue">{ex.questions.length} câu hỏi</Tag>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        </TabPane>
      </Tabs>

      {/* Modal soạn câu hỏi */}
      <Modal title="Thêm câu hỏi tự luận" visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleAddQuestion}>
          <Form.Item name="code" label="Mã câu hỏi"><Input placeholder="VD: CH01" /></Form.Item>
          <Form.Item name="subjectId" label="Môn học"><Select options={subjects.map(s => ({ label: s.name, value: s.id }))} /></Form.Item>
          <Form.Item name="blockId" label="Khối kiến thức"><Select options={blocks.map(b => ({ label: b.name, value: b.id }))} /></Form.Item>
          <Form.Item name="difficulty" label="Độ khó"><Select options={[{value:'Dễ'}, {value:'Trung bình'}, {value:'Khó'}, {value:'Rất khó'}]} /></Form.Item>
          <Form.Item name="content" label="Nội dung câu hỏi"><Input.TextArea rows={4} /></Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default Bai2;