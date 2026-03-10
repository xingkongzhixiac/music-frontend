// src/components/Layout/BasicLayout.tsx
import React from 'react';
import { Layout, Menu, theme } from 'antd';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import PlayerBar from '../PlayerBar'; // 注意路径变化，向上找一级
import styles from './index.module.css'; // 引入刚才移动过来的样式
import { routes } from '../../router';   // 引入路由配置

const { Header, Content, Sider } = Layout;

const BasicLayout: React.FC = () => {
    const location = useLocation();
    const {
        token: { colorBgContainer },
    } = theme.useToken();

    // 动态生成菜单
    const menuItems = routes
        .filter(route => route.showInMenu)
        .map(route => ({
            key: route.path,
            icon: route.icon,
            label: <Link to={route.path}>{route.label}</Link>,
        }));

    return (
        <Layout className={styles.layout}>
            <Sider theme="dark">
                <div className={styles.logo}>My Music</div>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                />
            </Sider>
            <Layout>
                <Header style={{ padding: 0, background: colorBgContainer }} />
                <Content className={styles.content}>
                    <Routes>
                        {routes.map((route) => (
                            <Route
                                key={route.path}
                                path={route.path}
                                element={route.element}
                            />
                        ))}
                    </Routes>
                </Content>
                {/* 全局播放器跟随布局 */}
                <PlayerBar />
            </Layout>
        </Layout>
    );
};

export default BasicLayout;