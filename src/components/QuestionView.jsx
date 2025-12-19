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

const QuestionView = () => {
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setLoading(true);
    setTimeout(() => {
      const mockData = generateMockData();
      setQuestions(mockData.questions);
      setFilteredQuestions(mockData.questions.slice(0, pageSize));
      setLoading(false);
    }, 500);
  };

  const handleSearch = () => {
    if (!searchKeyword.trim()) {
      setIsSearching(false);
      setFilteredQuestions(questions.slice(0, pageSize));
      setCurrentPage(1);
      return;
    }

    setIsSearching(true);
    const filtered = questions.filter(question => 
      question.questionText.toLowerCase().includes(searchKeyword.toLowerCase())
    );
    setFilteredQuestions(filtered.slice(0, pageSize));
    setCurrentPage(1);
  };

  const handlePageChange = (page, size) => {
    setCurrentPage(page);
    setPageSize(size);
    const start = (page - 1) * size;
    const end = start + size;
    
    if (isSearching) {
      const filtered = questions.filter(question => 
        question.questionText.toLowerCase().includes(searchKeyword.toLowerCase())
      );
      setFilteredQuestions(filtered.slice(start, end));
    } else {
      setFilteredQuestions(questions.slice(start, end));
    }
  };

  const handleAddQuestion = () => {
    setIsEditing(false);
    setEditingId(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleSubmitQuestion = async (values) => {
    try {
      if (isEditing) {
        // 更新题目
        const updatedQuestions = questions.map(q => 
          q.id === editingId ? {
            ...q,
            questionText: values.question,
            options: [
              `A. ${values.optiona}`,
              `B. ${values.optionb}`,
              `C. ${values.optionc}`,
              `D. ${values.optiond}`
            ],
            answer: values.answer
          } : q
        );
        setQuestions(updatedQuestions);
        message.success('题目更新成功');
      } else {
        // 添加新题目
        const newQuestion = {
          id: questions.length + 1,
          questionText: values.question,
          options: [
            `A. ${values.optiona}`,
            `B. ${values.optionb}`,
            `C. ${values.optionc}`,
            `D. ${values.optiond}`
          ],
          answer: values.answer
        };
        setQuestions([...questions, newQuestion]);
        message.success('题目添加成功');
      }
      setModalVisible(false);
      handlePageChange(currentPage, pageSize);
    } catch (error) {
      message.error(isEditing ? '更新失败' : '添加失败');
    }
  };

  const handleEdit = (record) => {
    setIsEditing(true);
    setEditingId(record.id);
    
    // 解析选项
    let optiona = '', optionb = '', optionc = '', optiond = '';
    
    if (record.options && Array.isArray(record.options)) {
      record.options.forEach(option => {
        const cleanOption = option.trim();
        if (cleanOption.startsWith('A.')) optiona = cleanOption.substring(2).trim();
        if (cleanOption.startsWith('B.')) optionb = cleanOption.substring(2).trim();
        if (cleanOption.startsWith('C.')) optionc = cleanOption.substring(2).trim();
        if (cleanOption.startsWith('D.')) optiond = cleanOption.substring(2).trim();
      });
    }
    
    form.setFieldsValue({
      question: record.questionText,
      optiona: optiona,
      optionb: optionb,
      optionc: optionc,
      optiond: optiond,
      answer: record.answer
    });
    setModalVisible(true);
  };

  const handleDelete = (record) => {
    const newQuestions = questions.filter(q => q.id !== record.id);
    setQuestions(newQuestions);
    message.success('删除成功');
    handlePageChange(currentPage, pageSize);
  };

  const columns = [
    {
      title: '序号',
      dataIndex: 'id',
      key: 'id',
      width: 50
    },
    {
      title: '题目',
      dataIndex: 'questionText',
      key: 'questionText',
      width: 250
    },
    {
      title: '选项',
      dataIndex: 'options',
      key: 'options',
      width: 260,
      render: (options) => (
        <div>
          {options.map((opt, index) => (
            <div key={index}>{opt}</div>
          ))}
        </div>
      )
    },
    {
      title: '答案',
      dataIndex: 'answer',
      key: 'answer',
      width: 180,
      render: (answer) => answer.toUpperCase()
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type="link" onClick={() => handleEdit(record)} className="edit-btn">编辑</Button>
          <Popconfirm
            title="确认删除此题目吗？"
            onConfirm={() => handleDelete(record)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger className="edit-btn">删除</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#f0f2f5', fontSize: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Quiz后台管理</span>
        <Button type="primary" danger size="small" icon={<LogoutOutlined />} onClick={() => {
          localStorage.removeItem('isLoggedIn');
          navigate('/login');
          message.success('已退出登录');
        }}>
          退出
        </Button>
      </Header>
      <Layout>
        <Sider width={200} style={{ background: '#f0f2f5' }}>
          <Menu mode="inline" defaultSelectedKeys={['1-2']} style={{ height: '100%' }}>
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
              <Form.Item label="题目">
                <Input
                  placeholder="请输入题目关键词"
                  value={searchKeyword}
                  onChange={e => setSearchKeyword(e.target.value)}
                  style={{ width: 200 }}
                />
              </Form.Item>
              <Form.Item>
                <Button type="primary" onClick={handleSearch} className="search-btn">查询</Button>
              </Form.Item>
              <Form.Item>
                <Button type="success" onClick={handleAddQuestion} className="add-question-btn">添加题目</Button>
              </Form.Item>
            </Form>

            <Table
              columns={columns}
              dataSource={filteredQuestions}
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
                  questions.filter(q => q.questionText.toLowerCase().includes(searchKeyword.toLowerCase())).length : 
                  questions.length}
                onChange={handlePageChange}
                showSizeChanger
                showTotal={(total, range) => `第 ${range[0]}-${range[1]} 条 / 共 ${total} 条`}
              />
            </div>
          </Card>
        </Content>
      </Layout>

      {/* 添加/编辑题目弹窗 */}
      <Modal
        title={isEditing ? '编辑题目' : '添加新题目'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form form={form} onFinish={handleSubmitQuestion} layout="vertical">
          <Form.Item
            label="题目"
            name="question"
            rules={[
              { required: true, message: '请输入题目' },
              { min: 3, message: '题目至少需要3个字符' }
            ]}
          >
            <Input placeholder="请输入题目" />
          </Form.Item>
          <Form.Item
            label="选项A"
            name="optiona"
            rules={[{ required: true, message: '请输入选项A' }]}
          >
            <Input placeholder="请输入选项A" />
          </Form.Item>
          <Form.Item
            label="选项B"
            name="optionb"
            rules={[{ required: true, message: '请输入选项B' }]}
          >
            <Input placeholder="请输入选项B" />
          </Form.Item>
          <Form.Item
            label="选项C"
            name="optionc"
            rules={[{ required: true, message: '请输入选项C' }]}
          >
            <Input placeholder="请输入选项C" />
          </Form.Item>
          <Form.Item
            label="选项D"
            name="optiond"
            rules={[{ required: true, message: '请输入选项D' }]}
          >
            <Input placeholder="请输入选项D" />
          </Form.Item>
          <Form.Item
            label="答案"
            name="answer"
            rules={[{ required: true, message: '请选择正确答案' }]}
          >
            <Select placeholder="请选择正确答案">
              <Option value="a">A</Option>
              <Option value="b">B</Option>
              <Option value="c">C</Option>
              <Option value="d">D</Option>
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
    </Layout>
  );
};

export default QuestionView;