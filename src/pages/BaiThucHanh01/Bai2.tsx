import React, { useState, useEffect } from 'react';
import { Card, Table, Form, Input, Select, Button, Progress, Space, message, Popconfirm, Tag } from 'antd';

interface Subject {
  id: string;
  name: string;
  goal: number; // Mục tiêu %
  progress: number; // Tiến độ hiện tại %
}

const StudyProgress: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [form] = Form.useForm();

  // Load dữ liệu từ LocalStorage khi mở trang
  useEffect(() => {
    const savedData = localStorage.getItem('study_progress');
    if (savedData) setSubjects(JSON.parse(savedData));
  }, []);

  // Lưu dữ liệu vào LocalStorage mỗi khi subjects thay đổi
  useEffect(() => {
    localStorage.setItem('study_progress', JSON.stringify(subjects));
  }, [subjects]);

  const onFinish = (values: any) => {
    const newSubject: Subject = {
      id: Date.now().toString(),
      name: values.name,
      goal: Number(values.goal),
      progress: Number(values.progress),
    };
    setSubjects([...subjects, newSubject]);
    form.resetFields();
    message.success('Đã thêm môn học mới!');
  };

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
    message.info('Đã xóa môn học.');
  };

  const columns = [
    { title: 'Môn học', dataIndex: 'name', key: 'name' },
    { 
      title: 'Mục tiêu', 
      dataIndex: 'goal', 
      key: 'goal', 
      render: (goal: number) => <Tag color="blue">{goal}%</Tag> 
    },
    {
      title: 'Tiến độ',
      key: 'progress',
      render: (_: any, record: Subject) => (
        <Progress 
          percent={record.progress} 
          status={record.progress >= record.goal ? "success" : "active"}
          strokeColor={record.progress >= record.goal ? '#52c41a' : '#1890ff'}
        />
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: Subject) => (
        <Popconfirm title="Xóa môn này?" onConfirm={() => deleteSubject(record.id)}>
          <Button type="link" danger>Xóa</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <Card title="Quản lý tiến độ học tập (Bài 2)" style={{ marginBottom: 20 }}>
        <Form form={form} layout="inline" onFinish={onFinish}>
          <Form.Item name="name" rules={[{ required: true, message: 'Nhập tên môn!' }]}>
            <Select placeholder="Chọn môn học" style={{ width: 150 }}>
              <Select.Option value="Toán">Toán</Select.Option>
              <Select.Option value="Văn">Văn</Select.Option>
              <Select.Option value="Anh">Anh</Select.Option>
              <Select.Option value="Khoa học">Khoa học</Select.Option>
              <Select.Option value="Công nghệ">Công nghệ</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="goal" rules={[{ required: true }]}>
            <Input type="number" placeholder="Mục tiêu (%)" style={{ width: 120 }} />
          </Form.Item>
          <Form.Item name="progress" rules={[{ required: true }]}>
            <Input type="number" placeholder="Hiện tại (%)" style={{ width: 120 }} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">Thêm</Button>
          </Form.Item>
        </Form>
      </Card>

      <Table dataSource={subjects} columns={columns} rowKey="id" />
    </div>
  );
};

export default StudyProgress;

