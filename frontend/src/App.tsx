import {
  CloudUploadOutlined,
  FileProtectOutlined,
  LoginOutlined,
  LogoutOutlined,
  PlusOutlined,
  ReloadOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  App as AntApp,
  Button,
  Col,
  Form,
  Input,
  Layout,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tabs,
  Tag,
  Upload,
} from 'antd';
import type { UploadFile } from 'antd';
import { useState } from 'react';
import { api } from './api/client';
import type { AuthUser, DocumentType, LogisticsDocument, Shipment } from './types';

const documentTypes: DocumentType[] = [
  'INVOICE',
  'PACKING_LIST',
  'BILL_OF_LADING',
  'CERTIFICATE_OF_ORIGIN',
];

export default function App() {
  const { message } = AntApp.useApp();
  const queryClient = useQueryClient();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [selectedShipmentId, setSelectedShipmentId] = useState<string>('');
  const [documentType, setDocumentType] = useState<DocumentType>('INVOICE');
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const shipmentsQuery = useQuery({
    queryKey: ['shipments'],
    queryFn: async () => (await api.get<Shipment[]>('/shipments')).data,
    enabled: Boolean(user),
  });

  const registerMutation = useMutation({
    mutationFn: async (values: Record<string, string>) =>
      (await api.post('/auth/register', { ...values, role: 'EXPORTER' })).data,
    onSuccess: (data) => {
      localStorage.setItem('accessToken', data.accessToken);
      setUser(data.user);
      message.success('Registered and logged in');
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (values: Record<string, string>) => (await api.post('/auth/login', values)).data,
    onSuccess: (data) => {
      localStorage.setItem('accessToken', data.accessToken);
      setUser(data.user);
      message.success('Logged in');
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
    },
  });

  const createShipmentMutation = useMutation({
    mutationFn: async (values: Omit<Shipment, 'id' | 'createdAt' | 'documents'>) =>
      (await api.post('/shipments', values)).data,
    onSuccess: () => {
      message.success('Shipment created');
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
    },
  });

  const uploadMutation = useMutation({
    mutationFn: async () => {
      const file = fileList[0]?.originFileObj;
      if (!selectedShipmentId || !file) {
        throw new Error('Select shipment and file first');
      }

      const formData = new FormData();
      formData.append('documentType', documentType);
      formData.append('file', file);
      return (await api.post(`/shipments/${selectedShipmentId}/documents`, formData)).data;
    },
    onSuccess: () => {
      message.success('Document uploaded and hashed');
      setFileList([]);
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
    },
    onError: (error: Error) => message.error(error.message),
  });

  const documents = shipmentsQuery.data?.flatMap((shipment) =>
    shipment.documents.map((document) => ({
      ...document,
      shipmentCode: shipment.shipmentCode,
    })),
  );

  return (
    <AntApp>
      <Layout className="app-shell">
        <Layout.Header className="topbar">
          <Space size={12}>
            <SafetyCertificateOutlined className="brand-icon" />
            <span className="brand">Logistics AI Blockchain</span>
          </Space>
          {user ? (
            <Space>
              <Tag color="cyan">{user.role}</Tag>
              <span>{user.fullName}</span>
              <Button icon={<LogoutOutlined />} onClick={() => logout(setUser)}>
                Logout
              </Button>
            </Space>
          ) : null}
        </Layout.Header>

        <Layout.Content className="content">
          {!user ? (
            <Row gutter={24} className="auth-grid">
              <Col xs={24} md={12}>
                <section className="panel">
                  <h2>Login</h2>
                  <Form layout="vertical" onFinish={(values) => loginMutation.mutate(values)}>
                    <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email' }]}>
                      <Input />
                    </Form.Item>
                    <Form.Item label="Password" name="password" rules={[{ required: true, min: 6 }]}>
                      <Input.Password />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" icon={<LoginOutlined />} loading={loginMutation.isPending}>
                      Login
                    </Button>
                  </Form>
                </section>
              </Col>
              <Col xs={24} md={12}>
                <section className="panel">
                  <h2>Register</h2>
                  <Form layout="vertical" onFinish={(values) => registerMutation.mutate(values)}>
                    <Form.Item label="Full name" name="fullName" rules={[{ required: true }]}>
                      <Input />
                    </Form.Item>
                    <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email' }]}>
                      <Input />
                    </Form.Item>
                    <Form.Item label="Password" name="password" rules={[{ required: true, min: 6 }]}>
                      <Input.Password />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" icon={<PlusOutlined />} loading={registerMutation.isPending}>
                      Create account
                    </Button>
                  </Form>
                </section>
              </Col>
            </Row>
          ) : (
            <Space direction="vertical" size={20} className="workspace">
              <Row gutter={16}>
                <Col xs={12} md={6}>
                  <Statistic title="Shipments" value={shipmentsQuery.data?.length ?? 0} />
                </Col>
                <Col xs={12} md={6}>
                  <Statistic title="Documents" value={documents?.length ?? 0} />
                </Col>
                <Col xs={12} md={6}>
                  <Statistic title="Hashed" value={documents?.filter((item) => item.fileHash).length ?? 0} />
                </Col>
                <Col xs={12} md={6}>
                  <Statistic title="Algorithm" value="SHA-256" />
                </Col>
              </Row>

              <Tabs
                items={[
                  {
                    key: 'shipments',
                    label: 'Shipments',
                    children: (
                      <section className="panel">
                        <Space className="section-actions">
                          <h2>Shipment management</h2>
                          <Button icon={<ReloadOutlined />} onClick={() => shipmentsQuery.refetch()}>
                            Refresh
                          </Button>
                        </Space>
                        <Form
                          layout="vertical"
                          className="compact-form"
                          onFinish={(values) => createShipmentMutation.mutate({ ...values, status: 'PROCESSING' })}
                        >
                          <Row gutter={12}>
                            <Col xs={24} md={6}>
                              <Form.Item label="Code" name="shipmentCode" rules={[{ required: true }]}>
                                <Input placeholder="SH-2026-001" />
                              </Form.Item>
                            </Col>
                            <Col xs={24} md={6}>
                              <Form.Item label="Exporter" name="exporter" rules={[{ required: true }]}>
                                <Input />
                              </Form.Item>
                            </Col>
                            <Col xs={24} md={6}>
                              <Form.Item label="Importer" name="importer" rules={[{ required: true }]}>
                                <Input />
                              </Form.Item>
                            </Col>
                            <Col xs={12} md={3}>
                              <Form.Item label="Origin" name="origin" rules={[{ required: true }]}>
                                <Input />
                              </Form.Item>
                            </Col>
                            <Col xs={12} md={3}>
                              <Form.Item label="Destination" name="destination" rules={[{ required: true }]}>
                                <Input />
                              </Form.Item>
                            </Col>
                          </Row>
                          <Button type="primary" htmlType="submit" icon={<PlusOutlined />} loading={createShipmentMutation.isPending}>
                            Create shipment
                          </Button>
                        </Form>

                        <Table
                          rowKey="id"
                          loading={shipmentsQuery.isLoading}
                          dataSource={shipmentsQuery.data}
                          pagination={{ pageSize: 6 }}
                          columns={[
                            { title: 'Code', dataIndex: 'shipmentCode' },
                            { title: 'Exporter', dataIndex: 'exporter' },
                            { title: 'Importer', dataIndex: 'importer' },
                            { title: 'Route', render: (_, row) => `${row.origin} -> ${row.destination}` },
                            { title: 'Status', dataIndex: 'status', render: (value) => <Tag>{value}</Tag> },
                            { title: 'Documents', render: (_, row) => row.documents.length },
                          ]}
                        />
                      </section>
                    ),
                  },
                  {
                    key: 'documents',
                    label: 'Documents',
                    children: (
                      <section className="panel">
                        <h2>Upload and hash documents</h2>
                        <Space wrap className="upload-row">
                          <Select
                            className="shipment-select"
                            placeholder="Select shipment"
                            value={selectedShipmentId || undefined}
                            onChange={setSelectedShipmentId}
                            options={shipmentsQuery.data?.map((shipment) => ({
                              value: shipment.id,
                              label: shipment.shipmentCode,
                            }))}
                          />
                          <Select
                            value={documentType}
                            onChange={setDocumentType}
                            options={documentTypes.map((value) => ({ value, label: value }))}
                          />
                          <Upload
                            beforeUpload={() => false}
                            maxCount={1}
                            fileList={fileList}
                            onChange={({ fileList: nextFileList }) => setFileList(nextFileList)}
                          >
                            <Button icon={<FileProtectOutlined />}>Choose file</Button>
                          </Upload>
                          <Button type="primary" icon={<CloudUploadOutlined />} loading={uploadMutation.isPending} onClick={() => uploadMutation.mutate()}>
                            Upload
                          </Button>
                        </Space>

                        <Table
                          rowKey="id"
                          dataSource={documents}
                          pagination={{ pageSize: 6 }}
                          columns={[
                            { title: 'Shipment', dataIndex: 'shipmentCode' },
                            { title: 'Type', dataIndex: 'documentType' },
                            { title: 'File', dataIndex: 'fileName' },
                            { title: 'Hash', dataIndex: 'fileHash', render: (value) => <code>{String(value).slice(0, 18)}...</code> },
                            { title: 'Algorithm', dataIndex: 'hashAlgorithm' },
                          ]}
                        />
                      </section>
                    ),
                  },
                ]}
              />
            </Space>
          )}
        </Layout.Content>
      </Layout>
    </AntApp>
  );
}

function logout(setUser: (value: AuthUser | null) => void) {
  localStorage.removeItem('accessToken');
  setUser(null);
}

