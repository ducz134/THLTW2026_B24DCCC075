import React, { useState } from 'react';
import { Table, Button, Space, Popconfirm, Modal, Form, Input } from 'antd';
import { Tag } from './types.ts';

const ManageTags: React.FC = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);

  // Mock data
  const [tags, setTags] = useState<Tag[]>([
    { id: '1', name: 'React', postCount: 5 },
    { id: '2', name: 'TypeScript', postCount: 3 }
  ]);

  const handleAddTag = (values: { name: string }) => {
    const newTag: Tag = { id: Date.now().toString(), name: values.name, postCount: 0 };
    setTags([...tags, newTag]);
    setIsModalVisible(false);
    form.resetFields();
  };

  const handleEditTag = (values: { name: string }) => {
    if (editingTag) {
      setTags(tags.map(tag => tag.id === editingTag.id ? { ...tag, name: values.name } : tag));
      setIsModalVisible(false);
      setEditingTag(null);
      form.resetFields();
    }
  };

  const handleDeleteTag = (id: string) => {
    setTags(tags.filter(tag => tag.id !== id));
  };

  const columns = [
    { title: 'Tên thẻ', dataIndex: 'name', key: 'name' },
    { title: 'Số bài viết đang dùng', dataIndex: 'postCount', key: 'postCount' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: Tag) => (
        <Space size="middle">
          <Button type="link" onClick={() => { form.setFieldsValue(record); setEditingTag(record); setIsModalVisible(true); }}>Sửa</Button>
          <Popconfirm title="Xoá thẻ này?" onConfirm={() => handleDeleteTag(record.id)}>
            <Button type="link" danger>Xoá</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h2>Quản lý thẻ</h2>
      <Button type="primary" onClick={() => { form.resetFields(); setEditingTag(null); setIsModalVisible(true); }} style={{ marginBottom: 16 }}>
        Thêm thẻ mới
      </Button>
      <Table columns={columns} dataSource={tags} rowKey="id" />

      <Modal
        title={editingTag ? "Sửa thẻ" : "Thêm thẻ mới"}
        visible={isModalVisible}
        onOk={() => form.submit()}
        onCancel={() => { setIsModalVisible(false); setEditingTag(null); }}
      >
        <Form form={form} onFinish={editingTag ? handleEditTag : handleAddTag}>
          <Form.Item name="name" label="Tên thẻ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
export default ManageTags;