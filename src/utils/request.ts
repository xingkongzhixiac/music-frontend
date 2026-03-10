import axios from 'axios';
import { message } from 'antd';

const request = axios.create({
    baseURL: '/api', // 走 Vite 代理
    timeout: 600000,
});

// 响应拦截器
request.interceptors.response.use(
    (response) => {
        const res = response.data;
        if (res.code === 200) {
            return res.data; // 直接返回 data 部分
        } else {
            message.error(res.msg || '请求失败');
            return Promise.reject(new Error(res.msg));
        }
    },
    (error) => {
        message.error('网络异常');
        return Promise.reject(error);
    }
);

export default request;