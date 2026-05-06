import React, { useState, useEffect } from 'react';
import { Layout, Menu, Card, Row, Col, Statistic, Table, Tag, Button, Input, Select, Modal, Form, DatePicker, Space, Popconfirm } from 'antd';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';

const { Header, Content } = Layout;
const { Option } = Select;
const { Search } = Input;

export type TaskStatus = 'Cần làm' | 'Đang làm' | 'Hoàn thành';
export type TaskPriority = 'Cao' | 'Trung bình' | 'Thấp';

export interface Task {
  id: string;
  name: string;
  description: string;
  deadline: string;
  priority: TaskPriority;
  tag: string;
  status: TaskStatus;
}

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  
  // Modal State
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [form] = Form.useForm();

  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'All'>('All');


  useEffect(() => {
    const savedTasks = localStorage.getItem('my_tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('my_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleSaveTask = (values: any) => {
    const newTask: Task = {
      id: editingTask ? editingTask.id : uuidv4(),
      name: values.name,
      description: values.description,
      deadline: values.deadline.format('YYYY-MM-DD'),
      priority: values.priority,
      tag: values.tag,
      status: editingTask ? editingTask.status : 'Cần làm',
    };

    if (editingTask) {
      setTasks(tasks.map((t) => (t.id === editingTask.id ? newTask : t)));
    } else {
      setTasks([...tasks, newTask]);
    }
    setIsModalVisible(false);
    form.resetFields();
    setEditingTask(null);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    form.setFieldsValue({
      ...task,
      deadline: dayjs(task.deadline),
    });
    setIsModalVisible(true);
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const renderDashboard = () => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'Hoàn thành').length;
    const overdue = tasks.filter((t) => 
      t.status !== 'Hoàn thành' && dayjs(t.deadline).isBefore(dayjs(), 'day')
    ).length;

    return (
      <Row gutter={16}>
        <Col span={8}>
          <Card bordered={false}>
            <Statistic title="Tổng số Task" value={total} />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false}>
            <Statistic title="Đã hoàn thành" value={completed} valueStyle={{ color: '#3f8600' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false}>
            <Statistic title="Quá hạn" value={overdue} valueStyle={{ color: '#cf1322' }} />
          </Card>
        </Col>
      </Row>
    );
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { source, destination, draggableId } = result;

    if (source.droppableId !== destination.droppableId) {
      const updatedTasks = tasks.map((task) => {
        if (task.id === draggableId) {
          return { ...task, status: destination.droppableId as TaskStatus };
        }
        return task;
      });
      setTasks(updatedTasks);
    }
  };

  const renderKanbanBoard = () => {
    const columns: TaskStatus[] = ['Cần làm', 'Đang làm', 'Hoàn thành'];

    return (
      <DragDropContext onDragEnd={onDragEnd}>
        <Row gutter={16}>
          {columns.map((colStatus) => {
            const colTasks = tasks.filter((t) => t.status === colStatus);
            return (
              <Col span={8} key={colStatus}>
                <Card title={colStatus} style={{ background: '#f0f2f5', minHeight: '400px' }}>
                  <Droppable droppableId={colStatus}>
                    {(provided) => (
                      <div ref={provided.innerRef} {...provided.droppableProps} style={{ minHeight: '300px' }}>
                        {colTasks.map((task, index) => (
                          <Draggable key={task.id} draggableId={task.id} index={index}>
                            {(provided) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                style={{
                                  userSelect: 'none',
                                  padding: '16px',
                                  margin: '0 0 8px 0',
                                  backgroundColor: 'white',
                                  borderRadius: '4px',
                                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                                  ...provided.draggableProps.style,
                                }}
                              >
                                <h4>{task.name}</h4>
                                <Tag color={task.priority === 'Cao' ? 'red' : task.priority === 'Trung bình' ? 'orange' : 'green'}>
                                  {task.priority}
                                </Tag>
                                <div style={{ marginTop: '8px', fontSize: '12px', color: 'gray' }}>
                                  Deadline: {task.deadline}
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </Card>
              </Col>
            );
          })}
        </Row>
      </DragDropContext>
    );
  };

  const renderTaskList = () => {
    const filteredTasks = tasks.filter((t) => {
      const matchName = t.name.toLowerCase().includes(searchText.toLowerCase());
      const matchStatus = filterStatus === 'All' || t.status === filterStatus;
      return matchName && matchStatus;
    });

    const columns = [
      { title: 'Tên Task', dataIndex: 'name', key: 'name' },
      { title: 'Mô tả', dataIndex: 'description', key: 'description' },
      { 
        title: 'Deadline', 
        dataIndex: 'deadline', 
        key: 'deadline',
        sorter: (a: Task, b: Task) => dayjs(a.deadline).unix() - dayjs(b.deadline).unix()
      },
      { 
        title: 'Mức độ', 
        dataIndex: 'priority', 
        key: 'priority',
        render: (priority: TaskPriority) => (
          <Tag color={priority === 'Cao' ? 'red' : priority === 'Trung bình' ? 'orange' : 'green'}>
            {priority}
          </Tag>
        )
      },
      { title: 'Tag', dataIndex: 'tag', key: 'tag', render: (tag: string) => <Tag color="blue">{tag}</Tag> },
      { title: 'Trạng thái', dataIndex: 'status', key: 'status' },
      {
        title: 'Hành động',
        key: 'action',
        render: (_: any, record: Task) => (
          <Space>
            <Button type="link" onClick={() => openEditModal(record)}>Sửa</Button>
            <Popconfirm title="Xóa task này?" onConfirm={() => deleteTask(record.id)}>
              <Button type="link" danger>Xóa</Button>
            </Popconfirm>
          </Space>
        ),
      },
    ];

    return (
      <Space direction="vertical" style={{ width: '100%' }}>
        <Space>
          <Search placeholder="Tìm theo tên..." onSearch={setSearchText} onChange={(e) => setSearchText(e.target.value)} style={{ width: 250 }} />
          <Select defaultValue="All" style={{ width: 150 }} onChange={setFilterStatus}>
            <Option value="All">Tất cả trạng thái</Option>
            <Option value="Cần làm">Cần làm</Option>
            <Option value="Đang làm">Đang làm</Option>
            <Option value="Hoàn thành">Hoàn thành</Option>
          </Select>
        </Space>
        <Table columns={columns} dataSource={filteredTasks} rowKey="id" />
      </Space>
    );
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#001529' }}>
        <h2 style={{ color: 'white', margin: 0 }}>Quản lý công việc cá nhân</h2>
        <Button type="primary" onClick={() => { setEditingTask(null); form.resetFields(); setIsModalVisible(true); }}>
          + Thêm Task
        </Button>
      </Header>
      
      <Content style={{ padding: '0 50px', marginTop: 24 }}>
        <Menu 
          mode="horizontal" 
          selectedKeys={[currentTab]} 
          onClick={(e) => setCurrentTab(e.key)}
          style={{ marginBottom: 24 }}
        >
          <Menu.Item key="dashboard">Dashboard</Menu.Item>
          <Menu.Item key="kanban">Kanban Board</Menu.Item>
          <Menu.Item key="list">Danh sách Task</Menu.Item>
        </Menu>

        <div style={{ background: '#fff', padding: 24, minHeight: 380 }}>
          {currentTab === 'dashboard' && renderDashboard()}
          {currentTab === 'kanban' && renderKanbanBoard()}
          {currentTab === 'list' && renderTaskList()}
        </div>
      </Content>

      <Modal
        title={editingTask ? "Chỉnh sửa Task" : "Thêm Task mới"}
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSaveTask}>
          <Form.Item name="name" label="Tên task" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="deadline" label="Deadline" rules={[{ required: true, message: 'Vui lòng chọn deadline!' }]}>
            <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
          </Form.Item>
          <Form.Item name="priority" label="Mức độ ưu tiên" rules={[{ required: true }]}>
            <Select>
              <Option value="Cao">Cao</Option>
              <Option value="Trung bình">Trung bình</Option>
              <Option value="Thấp">Thấp</Option>
            </Select>
          </Form.Item>
          <Form.Item name="tag" label="Tag">
            <Input placeholder="Ví dụ: Frontend, Bug, Design..." />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
              Lưu
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default App;