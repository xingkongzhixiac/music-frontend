import { create } from 'zustand';
import { musicApi } from '../api/music';
// 👇 关键修改：加上 type
import type { Song } from '../types';

interface PlayerState {
    currentSong: Song | null;
    isPlaying: boolean;
    audioUrl: string;

    playSong: (song: Song) => Promise<void>;
    togglePlay: () => void;
    setPause: () => void;
}

// 👇 关键修改：去掉参数里的 get，只保留 set
export const usePlayerStore = create<PlayerState>((set) => ({
    currentSong: null,
    isPlaying: false,
    audioUrl: '',

    playSong: async (song) => {
        try {
            const res = await musicApi.getPlayUrl(song.id);
            // 兼容处理：后端可能直接返回String url，也可能返回对象
            const url = typeof res === 'string' ? res : res.url;

            set({
                currentSong: song,
                audioUrl: url,
                isPlaying: true
            });
        } catch {
            console.error("播放失败");
        }
    },

    togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
    setPause: () => set({ isPlaying: false }),
}));