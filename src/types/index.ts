// 通用返回结构
export interface Result<T> {
    code: number;
    msg: string;
    data: T;
}

// 歌曲实体
export interface Song {
    id: number;
    title: string;
    artist: string;
    duration?: number;
    coverUrl?: string; // 封面图
}

// 播放信息 (后端 /play/{id} 返回的结构)
export interface PlayUrlInfo {
    url: string;      // 真实播放链接
    type: string;     // audio/mpeg
    cover?: string;   // 封面
}

// 分页响应结构
export interface PageResult<T> {
    content: T[];          // 真正的数据列表
    totalElements: number; // 总条数
    totalPages: number;    // 总页数
    size: number;          // 每页大小
    number: number;        // 当前页码
}