// src/utils/lrcParser.ts

export interface LyricLine {
  time: number; // 时间戳 (秒)
  text: string; // 歌词文本
}

// 将 [00:12.50]歌词 转换为对象数组
export const parseLrc = (lrcString: string): LyricLine[] => {
  if (!lrcString) return [];

  const lines = lrcString.split('\n');
  const result: LyricLine[] = [];
  
  // 正则匹配时间戳，例如 [00:12.50] 或 [00:12]
  const timeRegex = /\[(\d{2}):(\d{2})(\.\d{2,3})?\]/;

  lines.forEach((line) => {
    const match = timeRegex.exec(line);
    if (match) {
      // 分钟 * 60 + 秒 + 毫秒
      const min = parseInt(match[1]);
      const sec = parseInt(match[2]);
      const ms = match[3] ? parseFloat(match[3]) : 0;
      const time = min * 60 + sec + ms;
      
      const text = line.replace(timeRegex, '').trim();
      
      // 只有当有歌词文本时才保留 (过滤掉空行)
      if (text) {
        result.push({ time, text });
      }
    }
  });

  return result;
};