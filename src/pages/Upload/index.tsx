import React, { useState } from 'react';
import { Upload, Button, message, Form, Input, Card } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { musicApi } from '../../api/music';
import styles from './index.module.css';

const UploadPage: React.FC = () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const normFile = (e: any) => {
        if (Array.isArray(e)) {
            return e;
        }
        return e?.fileList;
    }

    const handleFinish = async (values: any) => {
        const formData = new FormData();
        if(values.title) formData.append('title', values.title);
        if(values.artist) formData.append('artist', values.artist);

        if (values.file && values.file.length > 0) {
            formData.append('file', values.file[0].originFileObj);
        } else {
            message.error("请选择文件");
            return;
        }

        setLoading(true);


        try {
            await musicApi.upload(formData);
            message.success('上传成功！');
            form.resetFields();
        } catch (error) {
            console.error("上传失败", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <Card title="上传新音乐">
                <Form form={form} onFinish={handleFinish} layout="vertical">
                    <Form.Item label="歌名(可选)" name="title" >
                        <Input placeholder="留空则自动从文件读取"/>
                    </Form.Item>
                   
                    <Form.Item label="歌手(可选)" name="artist" >
                        <Input placeholder="留空则自动从文件读取"/>
                    </Form.Item>

                    <Form.Item
                        label="音频文件"
                        name="file"
                        rules={[{ required: true, message: '请上传音频文件' }]}
                        valuePropName="fileList"
                        getValueFromEvent={normFile}
                    >
                        <Upload
                            maxCount={1}
                            beforeUpload={() => false}
                            accept=".mp3,.flac,.wav,.m4a,.ogg"
                        >
                            <Button icon={<UploadOutlined />}>选择音频文件</Button>
                        </Upload>
                    </Form.Item>
                    <Button type="primary" htmlType="submit" block loading={loading}>{ loading ?'上传中...':'提交上传'}</Button>
                </Form>
            </Card>
        </div>
    );
};

export default UploadPage;