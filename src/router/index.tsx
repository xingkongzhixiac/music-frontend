import React from 'react';
import { CloudUploadOutlined, CustomerServiceOutlined, WalletOutlined } from '@ant-design/icons';
import DiscoverPage from '../pages/Discover';
import UploadPage from '../pages/Upload';
import LedgerPage from '../pages/Ledger';

export interface RouteConfig {
  path: string;
  element: React.ReactNode;
  label: string;
  icon?: React.ReactNode;
  showInMenu: boolean;
}

export const routes: RouteConfig[] = [
  {
    path: '/',
    element: <DiscoverPage />,
    label: '发现音乐',
    icon: <CustomerServiceOutlined />,
    showInMenu: true,
  },
  {
    path: '/upload',
    element: <UploadPage />,
    label: '上传音乐',
    icon: <CloudUploadOutlined />,
    showInMenu: true,
  },
  {
    path: '/ledger',
    element: <LedgerPage />,
    label: '记账本',
    // 👇 确保这里用到了 WalletOutlined
    icon: <WalletOutlined />, 
    showInMenu: true,
  },
];