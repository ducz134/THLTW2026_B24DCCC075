import React, { useState } from 'react';
import { Table, Button, Space, Popconfirm, Tag, Input, Select, Modal, Form } from 'antd';
import { Post } from './types';

const { Option } = Select;
const ManagePosts: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [form] = Form.useForm();
  
  // Mock Data
  const [posts, setPosts] = useState<Post[]>([]); 

  const handleDelete = (id: string | number) => {
    // Logic xoá bài viết
    setPosts(posts.filter(post => post.id !== id));
    console.log("Đã xoá bài viết:", id);
  };

  const handleEdit = (record: Post) => {
    setEditingPost(record);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const columns = [
    { title: 'Tiêu đề', dataIndex: 'title', key: 'title' },
    { 
      title: 'Trạng thái', 
      dataIndex: 'status', 
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'Published' ? 'green' : 'orange'}>{status}</Tag>
      )
    },
    { 
      title: 'Thẻ (Tags)', 
      key: 'tags', 
      dataIndex: 'tags',
      render: (tags: any[]) => tags.map(t => <Tag key={t.id}>{t.name}</Tag>)
    },
    { title: 'Lượt xem', dataIndex: 'viewCount', key: 'viewCount' },
    { title: 'Ngày tạo', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: Post) => (
        <Space size="middle">
          <Button type="link" onClick={() => handleEdit(record)}>Sửa</Button>
          <Popconfirm 
            title="Bạn có chắc chắn muốn xoá bài viết này?" 
            onConfirm={() => handleDelete(record.id)}
            okText="Xoá" 
            cancelText="Huỷ"
          >
            <Button type="link" danger>Xoá</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h2>Quản lý bài viết</h2>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search placeholder="Tìm theo tiêu đề" />
        <Select placeholder="Lọc theo trạng thái" style={{ width: 150 }}>
          <Option value="Draft">Nháp</Option>
          <Option value="Published">Đã đăng</Option>
        </Select>
        <Button type="primary" onClick={() => { setEditingPost(null); form.resetFields(); setIsModalVisible(true); }}>
          Thêm bài viết mới
        </Button>
      </Space>

      <Table columns={columns} dataSource={posts} rowKey="id" />

      <Modal
        title={editingPost ? "Sửa bài viết" : "Thêm bài viết mới"}
        visible={isModalVisible}
        onOk={() => form.submit()}
        onCancel={() => setIsModalVisible(false)}
        width={800}
      >
        <Form form={form} layout="vertical" onFinish={(values) => console.log(values)}>
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="slug" label="Slug" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="thumbnail" label="Ảnh đại diện (URL)"><Input /></Form.Item>
          <Form.Item name="status" label="Trạng thái" initialValue="Draft">
            <Select>
              <Option value="Draft">Nháp</Option>
              <Option value="Published">Đã đăng</Option>
            </Select>
          </Form.Item>
          <Form.Item name="content" label="Nội dung (Markdown)" rules={[{ required: true }]}>
            <Input.TextArea rows={10} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
export default ManagePosts;