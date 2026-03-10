import React, { useState, useEffect } from 'react';
import { Button, List, Card, Pagination, Spin, message, Popconfirm, Tooltip } from 'antd';
import { usePlayerStore } from '../../store/usePlayerStore';
import { musicApi } from '../../api/music';
import type { Song } from '../../types';
import { PlayCircleOutlined, ReloadOutlined, DeleteOutlined } from '@ant-design/icons';
import styles from './index.module.css';

const DiscoverPage: React.FC = () => {
  const { playSong } = usePlayerStore();

  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  
  // 分页状态
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8; 

  // 获取数据
  const fetchData = async (page: number = 1) => {
    setLoading(true);
    try {
      const res = await musicApi.getList(page, pageSize);
      setSongs(res.content); 
      setTotal(res.totalElements); 
      setCurrentPage(page);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // 初始加载
  useEffect(() => {
    fetchData(1);
  }, []);

  // 翻页处理
  const handlePageChange = (page: number) => {
    fetchData(page);
  };

  // 👇 新增：处理删除逻辑
  const handleDelete = async (id: number) => {
    try {
      await musicApi.delete(id);
      message.success('删除成功');
        
      if (songs.length === 1 && currentPage > 1) {
            fetchData(currentPage - 1);
      } else {
            fetchData(currentPage);
      }
      // 删除后重新加载当前页
    } catch (error) {
      console.error("删除失败", error);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 className={styles.header}>发现音乐</h2>
        
        <Button 
          icon={<ReloadOutlined />} 
          loading={loading} 
          onClick={() => fetchData(currentPage)}
        >
          刷新列表
        </Button>
      </div>

      <Spin spinning={loading}>
        <List
          grid={{ gutter: 16, column: 4 }}
          dataSource={songs}
          locale={{ emptyText: '暂无音乐，快去上传一首吧！' }}
          renderItem={(item) => (
            <List.Item>
              <Card 
                hoverable
                cover={
                  <div style={{ height: 150, overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#f0f2f5' }}>
                     {/* 如果没有封面，显示一个占位图 */}
                     <img 
                        alt="cover" 
                        src={item.coverUrl || 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png'} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                  </div>
                }
                // 👇 核心修改：使用 actions 属性放置按钮，布局更规范
                actions={[
                  <Tooltip title="播放">
                    <PlayCircleOutlined 
                      key="play" 
                      style={{ fontSize: 22, color: '#1890ff' }} 
                      onClick={() => playSong(item)} 
                    />
                  </Tooltip>,
                  
                  <Tooltip title="删除">
                    <Popconfirm
                      title="确认删除"
                      description="确定要删除这首歌曲吗？"
                      onConfirm={() => handleDelete(item.id)}
                      okText="删除"
                      cancelText="取消"
                      okButtonProps={{ danger: true }}
                    >
                      <DeleteOutlined key="delete" style={{ fontSize: 18, color: '#ff4d4f' }} />
                    </Popconfirm>
                  </Tooltip>
                ]}
              >
                <Card.Meta 
                  title={item.title} 
                  description={item.artist} 
                  style={{ textAlign: 'center' }}
                />
              </Card>
            </List.Item>
          )}
        />
      </Spin>

      <div style={{ marginTop: 20, textAlign: 'center' }}>
        <Pagination 
          current={currentPage} 
          total={total} 
          pageSize={pageSize}
          onChange={handlePageChange} 
          showSizeChanger={false} 
          hideOnSinglePage={true} // 如果只有一页，自动隐藏分页条
        />
      </div>
    </div>
  );
};

export default DiscoverPage;