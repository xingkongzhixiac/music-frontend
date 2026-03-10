import React, { useEffect, useRef, useState } from 'react';
import { usePlayerStore } from '../../store/usePlayerStore';
import { PlayCircleOutlined, PauseCircleOutlined, UpOutlined, DownOutlined } from '@ant-design/icons';
import { Layout, Button, Avatar, Slider, Drawer } from 'antd';
import { musicApi } from '../../api/music';
import { parseLrc, type LyricLine } from '../../utils/lrcParser'; 
import styles from './index.module.css';

const { Footer } = Layout;

const PlayerBar: React.FC = () => {
  const { currentSong, isPlaying, audioUrl, togglePlay, setPause } = usePlayerStore();
  const audioRef = useRef<HTMLAudioElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [openLyrics, setOpenLyrics] = useState(false);
  
  const [lyrics, setLyrics] = useState<LyricLine[]>([]);
  const [activeLineIndex, setActiveLineIndex] = useState(-1);

  // 初始化播放器
  useEffect(() => {
    if (audioRef.current && audioUrl) {
      audioRef.current.src = audioUrl;
      if (isPlaying) {
        audioRef.current.play().catch(() => {});
      }
    }
  }, [audioUrl]);

  // 监听播放/暂停
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  // 获取歌词
  useEffect(() => {
    const fetchLyrics = async (id: number) => {
      try {
        setLyrics([]); 
        setActiveLineIndex(-1);
        const lrcString = await musicApi.getLyrics(id);
        console.log("歌词数据", lrcString);
        
        // 如果后端返回空，或者是 "[00:00.00]暂无歌词"
        if (!lrcString || lrcString.includes('暂无歌词')) {
            setLyrics([]);
            return;
        }

        const parsedLyrics = parseLrc(lrcString);
        setLyrics(parsedLyrics);
      } catch (error) {
        console.error("加载歌词失败", error);
      }
    };

    if (currentSong && openLyrics) {
      fetchLyrics(currentSong.id);
    }
  }, [currentSong, openLyrics]);

  const handleTimeUpdate = (e: any) => {
    const time = e.target.currentTime;
    setCurrentTime(time);
    setDuration(e.target.duration || 0);

    if (lyrics.length > 0) {
      const index = lyrics.findIndex((line, i) => {
        const nextLine = lyrics[i + 1];
        return time >= line.time && (!nextLine || time < nextLine.time);
      });

      if (index !== -1 && index !== activeLineIndex) {
        setActiveLineIndex(index);
        scrollToActiveLine(index);
      }
    }
  };

  const scrollToActiveLine = (index: number) => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const pTags = container.querySelectorAll('p');
      if (pTags[index]) {
        pTags[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const handleSliderChange = (value: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value;
      setCurrentTime(value);
    }
  };

  const formatTime = (time: number) => {
    if (!time) return '00:00';
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  if (!currentSong) return null;

  return (
    <>
      <Footer className={styles.playerBar}>
        <audio 
          ref={audioRef} 
          onEnded={setPause} 
          onPause={setPause}
          onTimeUpdate={handleTimeUpdate}
        />

        <div className={styles.songInfo} onClick={() => setOpenLyrics(true)}>
          <Avatar 
            shape="square" 
            size={50} 
            src={currentSong.coverUrl || 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png'} 
          />
          <div className={styles.songMeta}>
            <div className={styles.songTitle}>
              {currentSong.title} <UpOutlined style={{ fontSize: 10, color: '#999' }}/>
            </div>
            <div className={styles.songArtist}>{currentSong.artist}</div>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.sliderContainer}>
            <span className={styles.timeText}>{formatTime(currentTime)}</span>
            <Slider 
              min={0} 
              max={duration} 
              value={currentTime} 
              onChange={handleSliderChange}
              tooltip={{ formatter: null }}
              trackStyle={{ backgroundColor: '#1890ff' }}
              handleStyle={{ borderColor: '#1890ff' }}
              style={{ width: '100%', margin: '0 10px' }}
            />
            <span className={styles.timeText}>{formatTime(duration)}</span>
          </div>
          
          <Button 
            type="text" 
            icon={isPlaying ? <PauseCircleOutlined style={{ fontSize: 36, color: '#fff' }} /> : <PlayCircleOutlined style={{ fontSize: 36, color: '#fff' }} />} 
            onClick={togglePlay} 
          />
        </div>
        
        <div className={styles.placeholder}></div>
      </Footer>

      <Drawer
        placement="bottom"
        height="100%"
        open={openLyrics}
        onClose={() => setOpenLyrics(false)}
        styles={{ body: { padding: 0 } }} 
        headerStyle={{ display: 'none' }}
        className="lyrics-drawer"
      >
        <div className={styles.lyricsPage}>
          <Button 
            type="text" 
            icon={<DownOutlined style={{ fontSize: 24, color: '#fff' }} />} 
            style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}
            onClick={() => setOpenLyrics(false)}
          />
          
          {/* 左侧：旋转封面 */}
          <div className={styles.lyricsCover}>
             <div className={`${styles.disc} ${isPlaying ? '' : styles.paused}`}>
                <img 
                    src={currentSong.coverUrl || 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png'} 
                    alt="cover" 
                />
             </div>
          </div>

          {/* 右侧：歌词信息 + 滚动区 */}
          <div className={styles.lyricsContent}>
            <div className={styles.songHeader}>
                <div className={styles.bigTitle}>{currentSong.title}</div>
                <div className={styles.subInfo}>歌手：{currentSong.artist}</div>
            </div>

            <div className={styles.lyricsScrollArea} ref={scrollRef}>
                {lyrics.length > 0 ? (
                lyrics.map((line, index) => (
                    <p 
                        key={index} 
                        className={`${styles.lyricLine} ${index === activeLineIndex ? styles.activeLine : ''}`}
                    >
                        {line.text}
                    </p>
                ))
                ) : (
                <div style={{ marginTop: '20%' }}>
                    <p className={styles.lyricLine}>暂无歌词</p>
                    <p className={styles.lyricLine} style={{ fontSize: 14 }}>请在数据库中补充数据，或上传带歌词的文件</p>
                </div>
                )}
            </div>
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default PlayerBar;