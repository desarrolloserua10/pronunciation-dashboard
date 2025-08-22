import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, 
  IconButton, 
  Slider, 
  Typography, 
  Paper,
  Stack
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import ReplayIcon from '@mui/icons-material/Replay';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeDownIcon from '@mui/icons-material/VolumeDown';
import SpeedIcon from '@mui/icons-material/Speed';

const AudioPlayer = ({ audioSrc, title }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [playbackRate, setPlaybackRate] = useState(1);
  
  const audioRef = useRef(null);

  useEffect(() => {
    // Initialize audio element
    if (audioSrc) {
      const audio = audioRef.current;
      
      const setAudioData = () => {
        setDuration(audio.duration);
      };
      
      const setAudioTime = () => {
        setCurrentTime(audio.currentTime);
      };
      
      // Events
      audio.addEventListener('loadeddata', setAudioData);
      audio.addEventListener('timeupdate', setAudioTime);
      audio.addEventListener('ended', () => setIsPlaying(false));
      
      // Set volume
      audio.volume = volume;
      
      // Cleanup
      return () => {
        audio.removeEventListener('loadeddata', setAudioData);
        audio.removeEventListener('timeupdate', setAudioTime);
        audio.removeEventListener('ended', () => setIsPlaying(false));
      };
    }
  }, [audioSrc, volume]);

  // Convert time to format
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    if (!audioSrc) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const replay = () => {
    if (!audioSrc) return;
    
    audioRef.current.currentTime = 0;
    if (!isPlaying) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTimeChange = (_, value) => {
    if (!audioSrc) return;
    
    audioRef.current.currentTime = value;
    setCurrentTime(value);
  };

  const handleVolumeChange = (_, value) => {
    if (!audioSrc) return;
    
    setVolume(value);
    audioRef.current.volume = value;
  };

  const handlePlaybackRateChange = () => {
    if (!audioSrc) return;
    
    // Cycle through common playback rates: 0.5, 0.75, 1, 1.25, 1.5
    const rates = [0.5, 0.75, 1, 1.25, 1.5];
    const currentIndex = rates.indexOf(playbackRate);
    const nextIndex = (currentIndex + 1) % rates.length;
    
    setPlaybackRate(rates[nextIndex]);
    audioRef.current.playbackRate = rates[nextIndex];
  };

  // Skip back 5 seconds
  const skipBackward = () => {
    if (!audioSrc) return;
    
    audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5);
  };

  // Skip forward 5 seconds
  const skipForward = () => {
    if (!audioSrc) return;
    
    audioRef.current.currentTime = Math.min(
      duration, 
      audioRef.current.currentTime + 5
    );
  };

  return (
    <Paper className="audio-player-container">
      {/* Hidden audio element */}
      <audio ref={audioRef} src={audioSrc} />
      
      {title && (
        <Typography variant="subtitle1" gutterBottom>
          {title}
        </Typography>
      )}
      
      {/* Time slider */}
      <Slider
        value={currentTime}
        max={duration}
        onChange={handleTimeChange}
        aria-label="audio time"
        disabled={!audioSrc}
        sx={{ mb: 1 }}
      />
      
      {/* Time display */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="caption">{formatTime(currentTime)}</Typography>
        <Typography variant="caption">{formatTime(duration)}</Typography>
      </Box>
      
      {/* Controls */}
      <Stack 
        direction="row" 
        spacing={1} 
        alignItems="center" 
        justifyContent="center"
        sx={{ mb: 2 }}
      >
        <IconButton onClick={skipBackward} disabled={!audioSrc}>
          <SkipPreviousIcon />
        </IconButton>
        
        <IconButton onClick={togglePlay} disabled={!audioSrc}>
          {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
        </IconButton>
        
        <IconButton onClick={skipForward} disabled={!audioSrc}>
          <SkipNextIcon />
        </IconButton>
        
        <IconButton onClick={replay} disabled={!audioSrc}>
          <ReplayIcon />
        </IconButton>
      </Stack>
      
      {/* Volume and playback rate */}
      <Stack direction="row" spacing={2} alignItems="center">
        {volume > 0.5 ? <VolumeUpIcon /> : <VolumeDownIcon />}
        <Slider
          value={volume}
          max={1}
          min={0}
          step={0.01}
          onChange={handleVolumeChange}
          aria-label="Volume"
          sx={{ width: 100 }}
        />
        
        <Box sx={{ display: 'flex', alignItems: 'center', ml: 2 }}>
          <IconButton onClick={handlePlaybackRateChange} disabled={!audioSrc}>
            <SpeedIcon />
          </IconButton>
          <Typography variant="body2">{playbackRate}x</Typography>
        </Box>
      </Stack>
      
      {!audioSrc && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, textAlign: 'center' }}>
          No audio file loaded. Add files through the settings.
        </Typography>
      )}
    </Paper>
  );
};

export default AudioPlayer;
