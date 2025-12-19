import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Layout,
  Menu,
  Button,
  Form,
  Input,
  Table,
  Select,
  Modal,
  message,
  Pagination,
  Space,
  Popconfirm,
  Card
} from 'antd';
import {
  UserOutlined,
  QuestionCircleOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import { generateMockData } from '../utils/mockData';

const { Header, Sider, Content } = Layout;
const { Option } = Select;

const UserView = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [currentUser, setCurrentUser] = useState(null);
  const [resetting, setResetting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setLoading(true);
    setTimeout(() => {
      const mockData = generateMockData();
      setUsers(mockData.users);
      setFilteredUsers(mockData.users.slice(0, pageSize));
      setLoading(false);
    }, 500);
  };

  const handleSearch = () => {
    if (!searchKeyword.trim()) {
      setIsSearching(false);
      setFilteredUsers(users.slice(0, pageSize));
      setCurrentPage(1);
      return;
    }

    setIsSearching(true);
    const filtered = users.filter(user => 
      user.userName.toLowerCase().includes(searchKeyword.toLowerCase())
    );
    setFilteredUsers(filtered.slice(0, pageSize));
    setCurrentPage(1);
  };

  const handlePageChange = (page, size) => {
    setCurrentPage(page);
    setPageSize(size);
    const start = (page - 1) * size;
    const end = start + size;
    
    if (isSearching) {
      const filtered = users.filter(user => 
        user.userName.toLowerCase().includes(searchKeyword.toLowerCase())
      );
      setFilteredUsers(filtered.slice(start, end));
    } else {
      setFilteredUsers(users.slice(start, end));
    }
  };

  const handleAddUser = () => {
    form.resetFields();
    setModalVisible(true);
  };

  const handleSubmitUser = async (values) => {
    try {
      const newUser = {
        id: users.length + 1,
        userName: values.username,
        userRole: parseInt(values.userrole),
        updateTime: new Date().toLocaleString()
      };
      
      setUsers([...users, newUser]);
      message.success('用户添加成功');
      setModalVisible(false);
      handlePageChange(currentPage, pageSize);
    } catch (error) {
      message.error('添加失败');
    }
  };

  const handleEdit = (record) => {
    setCurrentUser(record);
    editForm.setFieldsValue({
      id: record.id,
      username: record.userName,
      userRole: record.userRole
    });
    setEditModalVisible(true);
  };

  const handleDelete = (record) => {
    const newUsers = users.filter(user => user.id !== record.id);
    setUsers(newUsers);
    message.success('删除成功');
    handlePageChange(currentPage, pageSize);
  };

  const handleResetPassword = () => {
    setResetting(true);
    setTimeout(() => {
      message.success('密码已重置为123456');
      setResetting(false);
      setEditModalVisible(false);
    }, 1000);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
    message.success('已退出登录');
  };

  const columns = [
    {
      title: '序号id',
      dataIndex: 'id',
      key: 'id',
      width: 100
    },
    {
      title: '添加日期',
      dataIndex: 'updateTime',
      key: 'updateTime',
      width: 200
    },
    {
      title: '用户名',
      dataIndex: 'userName',
      key: 'userName',
      width: 150
    },
    {
      title: '用户角色',
      dataIndex: 'userRole',
      key: 'userRole',
      width: 100,
      render: (role) => role === 1 ? '管理员' : '普通用户'
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type="link" onClick={() => handleEdit(record)}className="edit-btn">编辑</Button>
          <Popconfirm
            title="确认删除此用户吗？"
            onConfirm={() => handleDelete(record)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger className="delete-btn">删除</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#f0f2f5', fontSize: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Quiz后台管理</span>
        <Button type="primary" danger size="small" icon={<LogoutOutlined />} onClick={handleLogout}>
          退出
        </Button>
      </Header>
      <Layout>
        <Sider width={200} style={{ background: '#f0f2f5' }}>
          <Menu mode="inline" defaultSelectedKeys={['1-1']} style={{ height: '100%' }}>
            <Menu.SubMenu key="1" title="管理选项">
              <Menu.Item key="1-1" icon={<UserOutlined />}>
                <Link to="/user">用户管理</Link>
              </Menu.Item>
              <Menu.Item key="1-2" icon={<QuestionCircleOutlined />}>
                <Link to="/question">题目管理</Link>
              </Menu.Item>
            </Menu.SubMenu>
          </Menu>
        </Sider>
        <Content style={{ padding: '20px' }}>
          <Card>
            <Form layout="inline" style={{ marginBottom: 20 }}>
              <Form.Item label="用户名">
                <Input
                  placeholder="请输入用户名"
                  value={searchKeyword}
                  onChange={e => setSearchKeyword(e.target.value)}
                  style={{ width: 200 }}
                />
              </Form.Item>
              <Form.Item>
                <Button type="primary" onClick={handleSearch}className="search-btn">查询</Button>
              </Form.Item>
              <Form.Item>
                <Button type="success" onClick={handleAddUser}className="add-user-btn">添加用户</Button>
              </Form.Item>
            </Form>

            <Table
              columns={columns}
              dataSource={filteredUsers}
              rowKey="id"
              loading={loading}
              pagination={false}
              style={{ width: '80%' }}
            />

            <div style={{ marginTop: 20, textAlign: 'center' }}>
              <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={isSearching ? 
                  users.filter(u => u.userName.toLowerCase().includes(searchKeyword.toLowerCase())).length : 
                  users.length}
                onChange={handlePageChange}
                showSizeChanger
                showTotal={(total, range) => `第 ${range[0]}-${range[1]} 条 / 共 ${total} 条`}
              />
            </div>
          </Card>
        </Content>
      </Layout>

      {/* 添加用户弹窗 */}
      <Modal
        title="添加新用户"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form form={form} onFinish={handleSubmitUser} layout="vertical">
          <Form.Item
            label="用户名"
            name="username"
            rules={[
              { required: true, message: '请输入用户名' },
              { min: 3, message: '用户名至少3个字符' },
              { max: 20, message: '用户名最多20个字符' }
            ]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item
            label="密码"
            name="password"
            rules={[
              { required: true, message: '请输入密码' },
              { min: 6, message: '密码至少6位' }
            ]}
          >
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          <Form.Item
            label="确认密码"
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              { required: true, message: '请确认密码' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password placeholder="请再次输入密码" />
          </Form.Item>
          <Form.Item
            label="用户角色"
            name="userrole"
            rules={[{ required: true, message: '请选择用户角色' }]}
          >
            <Select placeholder="请选择用户角色">
              <Option value="0">普通用户</Option>
              <Option value="1">管理员</Option>
            </Select>
          </Form.Item>
          <Form.Item style={{ textAlign: 'right' }}>
            <Button onClick={() => setModalVisible(false)} style={{ marginRight: 10 }}>
              取消
            </Button>
            <Button type="primary" htmlType="submit">
              确定
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* 编辑用户弹窗 */}
      <Modal
        title="编辑用户"
        open={editModalVisible}
        onCancel={() => setEditModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setEditModalVisible(false)}>
            关闭
          </Button>
        ]}
      >
        <Form form={editForm} layout="vertical">
          <Form.Item label="用户ID" name="id">
            <Input disabled />
          </Form.Item>
          <Form.Item label="用户名" name="username">
            <Input disabled />
          </Form.Item>
          <Form.Item label="用户角色">
            <Input 
              value={currentUser?.userRole === 1 ? '管理员' : '普通用户'} 
              disabled 
            />
          </Form.Item>
          {currentUser?.userRole === 0 ? (
            <Form.Item label="重置密码">
              <Button 
                type="warning" 
                onClick={handleResetPassword}
                loading={resetting}
              >
                重置密码为123456
              </Button>
              <div style={{ color: '#f56c6c', fontSize: '12px', marginTop: '5px' }}>
                注意：此操作会将用户密码重置为"123456"
              </div>
            </Form.Item>
          ) : (
            <Form.Item label="提示">
              <div style={{ color: '#909399', fontSize: '12px' }}>
                管理员密码无法通过此界面重置
              </div>
            </Form.Item>
          )}
        </Form>
      </Modal>
    </Layout>
  );
};

export default UserView;