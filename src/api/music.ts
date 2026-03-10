import request from '../utils/request';
// 👇 关键修改：加上 type
import type { PlayUrlInfo, Song, PageResult } from '../types';

export const musicApi = {
    // 上传音乐
    upload: (formData: FormData) => {
        // 👇 这里的 any 如果报错，一会儿改 eslint 配置就能解决
        return request.post<any, Song>('/music/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    },

    // 获取播放链接
    getPlayUrl: (id: number) => {
        return request.get<any, string | PlayUrlInfo>(`/music/play/${id}`);
    },

    getList: (page: number, size: number = 10) => {
        return request.get<any, PageResult<Song>>('/music/list', {
            params: { page, size ,_t:new Date().getTime() },
        });
    },

    delete: (id: number) => {
        return request.delete(`/music/${id}`);
    },

    getLyrics: (id: number) => {
        return request.get<any,string>(`music/lyrics/${id}`)   
    }
};