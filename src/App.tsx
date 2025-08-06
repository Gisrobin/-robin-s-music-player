import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Shuffle, Repeat, Music } from 'lucide-react';

interface Song {
  id: number;
  title: string;
  artist: string;
  genre: string;
  duration: number;
  url: string;
  cover?: string;
}

// Sample playlist data - users can replace these URLs with their own audio files
const samplePlaylist: Song[] = [
  {
    id: 1,
    title: "Ambient Dreams",
    artist: "Digital Harmony",
    genre: "Ambient",
    duration: 180,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Neon Nights",
    artist: "Synthwave Studio",
    genre: "Electronic",
    duration: 225,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Ocean Waves",
    artist: "Nature Sounds",
    genre: "Ambient",
    duration: 200,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Urban Pulse",
    artist: "City Beats",
    genre: "Hip Hop",
    duration: 195,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    cover: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 5,
    title: "Mountain Echo",
    artist: "Acoustic Journey",
    genre: "Folk",
    duration: 240,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    cover: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 6,
    title: "Electric Storm",
    artist: "Thunder Collective",
    genre: "Rock",
    duration: 210,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    cover: "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 7,
    title: "Midnight Jazz",
    artist: "Smooth Operators",
    genre: "Jazz",
    duration: 185,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    cover: "https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 8,
    title: "Classical Dawn",
    artist: "Symphony Orchestra",
    genre: "Classical",
    duration: 280,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    cover: "https://images.pexels.com/photos/1246437/pexels-photo-1246437.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 9,
    title: "Reggae Sunshine",
    artist: "Island Vibes",
    genre: "Reggae",
    duration: 205,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    cover: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 10,
    title: "Country Roads",
    artist: "Hometown Heroes",
    genre: "Country",
    duration: 220,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    cover: "https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 11,
    title: "Pop Dreams",
    artist: "Radio Stars",
    genre: "Pop",
    duration: 195,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
    cover: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 12,
    title: "Blues Highway",
    artist: "Delta Kings",
    genre: "Blues",
    duration: 235,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    cover: "https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 13,
    title: "Techno Pulse",
    artist: "Digital Beats",
    genre: "Techno",
    duration: 215,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
    cover: "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 14,
    title: "Acoustic Sunset",
    artist: "Gentle Strings",
    genre: "Acoustic",
    duration: 190,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
    cover: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 15,
    title: "Funk Groove",
    artist: "Rhythm Masters",
    genre: "Funk",
    duration: 205,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
    cover: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 16,
    title: "Indie Dreams",
    artist: "Alternative Collective",
    genre: "Indie",
    duration: 225,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
    cover: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 17,
    title: "Latin Fire",
    artist: "Salsa Kings",
    genre: "Latin",
    duration: 240,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3",
    cover: "https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 18,
    title: "R&B Smooth",
    artist: "Soul Voices",
    genre: "R&B",
    duration: 210,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3",
    cover: "https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 19,
    title: "Metal Storm",
    artist: "Thunder Legion",
    genre: "Metal",
    duration: 195,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3",
    cover: "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 20,
    title: "World Fusion",
    artist: "Global Harmony",
    genre: "World",
    duration: 230,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-20.mp3",
    cover: "https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 21,
    title: "Disco Fever",
    artist: "Retro Nights",
    genre: "Disco",
    duration: 220,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-21.mp3",
    cover: "https://images.pexels.com/photos/1246437/pexels-photo-1246437.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 22,
    title: "Trap Beats",
    artist: "Urban Flow",
    genre: "Trap",
    duration: 185,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-22.mp3",
    cover: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 23,
    title: "Chillwave Vibes",
    artist: "Dreamy Synths",
    genre: "Chillwave",
    duration: 255,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-23.mp3",
    cover: "https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg?w=300&h=300&fit=crop"
  },
  {
    id: 24,
    title: "Gospel Spirit",
    artist: "Heavenly Choir",
    genre: "Gospel",
    duration: 200,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-24.mp3",
    cover: "https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?w=300&h=300&fit=crop"
  }
];

function App() {
  const [playlist] = useState<Song[]>(samplePlaylist);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState<'off' | 'one' | 'all'>('off');

  const audioRef = useRef<HTMLAudioElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const currentSong = playlist[currentSongIndex];

  // Load saved preferences from localStorage
  useEffect(() => {
    const savedVolume = localStorage.getItem('playrobinVolume');
    const savedShuffle = localStorage.getItem('playrobinShuffle');
    const savedRepeat = localStorage.getItem('playrobinRepeat');

    if (savedVolume) setVolume(parseFloat(savedVolume));
    if (savedShuffle) setIsShuffled(JSON.parse(savedShuffle));
    if (savedRepeat) setRepeatMode(savedRepeat as 'off' | 'one' | 'all');
  }, []);

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem('playrobinVolume', volume.toString());
    localStorage.setItem('playrobinShuffle', JSON.stringify(isShuffled));
    localStorage.setItem('playrobinRepeat', repeatMode);
  }, [volume, isShuffled, repeatMode]);

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else {
        nextSong();
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentSongIndex, repeatMode]);

  // Update audio source when song changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      }
    }
  }, [currentSongIndex]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlayPause();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          seekBackward();
          break;
        case 'ArrowRight':
          e.preventDefault();
          seekForward();
          break;
        case 'ArrowUp':
          e.preventDefault();
          setVolume(Math.min(1, volume + 0.1));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setVolume(Math.max(0, volume - 0.1));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [volume, isPlaying]);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextSong = () => {
    if (isShuffled) {
      const randomIndex = Math.floor(Math.random() * playlist.length);
      setCurrentSongIndex(randomIndex);
    } else if (repeatMode === 'all' && currentSongIndex === playlist.length - 1) {
      setCurrentSongIndex(0);
    } else if (currentSongIndex < playlist.length - 1) {
      setCurrentSongIndex(currentSongIndex + 1);
    }
  };

  const previousSong = () => {
    if (currentSongIndex > 0) {
      setCurrentSongIndex(currentSongIndex - 1);
    } else if (repeatMode === 'all') {
      setCurrentSongIndex(playlist.length - 1);
    }
  };

  const seekForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(duration, currentTime + 10);
    }
  };

  const seekBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, currentTime - 10);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (progressRef.current && audioRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const newTime = (clickX / rect.width) * duration;
      audioRef.current.currentTime = newTime;
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
      audioRef.current!.muted = false;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const selectSong = (index: number) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      <audio ref={audioRef} src={currentSong?.url} preload="metadata" />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Music className="h-8 w-8 mr-3 text-pink-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Robin's Music Player
            </h1>
          </div>
          <p className="text-gray-300">Your personal music companion</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Player */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              {/* Album Art and Info */}
              <div className="flex flex-col md:flex-row items-center mb-8">
                <div className="mb-6 md:mb-0 md:mr-8">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shadow-2xl">
                    <img
                      src={currentSong?.cover || "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?w=400&h=400&fit=crop"}
                      alt={currentSong?.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">{currentSong?.title}</h2>
                  <p className="text-lg text-gray-300 mb-4">{currentSong?.artist}</p>
                  <div className="text-sm text-gray-400">
                    Track {currentSongIndex + 1} of {playlist.length}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div
                  ref={progressRef}
                  className="w-full h-2 bg-gray-600 rounded-full cursor-pointer overflow-hidden"
                  onClick={handleProgressClick}
                >
                  <div
                    className="h-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-100"
                    style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-400 mt-2">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center space-x-4 mb-6">
                <button
                  onClick={() => setIsShuffled(!isShuffled)}
                  className={`p-3 rounded-full transition-all ${
                    isShuffled 
                      ? 'bg-purple-600 text-white shadow-lg' 
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Shuffle className="h-5 w-5" />
                </button>
                
                <button
                  onClick={previousSong}
                  className="p-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all"
                >
                  <SkipBack className="h-6 w-6" />
                </button>
                
                <button
                  onClick={togglePlayPause}
                  className="p-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
                </button>
                
                <button
                  onClick={nextSong}
                  className="p-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all"
                >
                  <SkipForward className="h-6 w-6" />
                </button>
                
                <button
                  onClick={() => setRepeatMode(repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off')}
                  className={`p-3 rounded-full transition-all relative ${
                    repeatMode !== 'off' 
                      ? 'bg-purple-600 text-white shadow-lg' 
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Repeat className="h-5 w-5" />
                  {repeatMode === 'one' && (
                    <span className="absolute -top-1 -right-1 text-xs bg-pink-500 rounded-full w-4 h-4 flex items-center justify-center">
                      1
                    </span>
                  )}
                </button>
              </div>

              {/* Volume Control */}
              <div className="flex items-center justify-center space-x-3">
                <button onClick={toggleMute} className="text-gray-400 hover:text-white transition-colors">
                  {isMuted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-24 h-2 bg-gray-600 rounded-lg appearance-none slider"
                />
                <span className="text-sm text-gray-400 w-8">{Math.round(volume * 100)}%</span>
              </div>
            </div>
          </div>

          {/* Playlist */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-4">Playlist</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {playlist.map((song, index) => (
                  <div
                    key={song.id}
                    onClick={() => selectSong(index)}
                    className={`p-3 rounded-xl cursor-pointer transition-all ${
                      index === currentSongIndex
                        ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30'
                        : 'hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg overflow-hidden">
                        <img
                          src={song.cover || "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?w=100&h=100&fit=crop"}
                          alt={song.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium truncate ${
                          index === currentSongIndex ? 'text-pink-300' : 'text-white'
                        }`}>
                          {song.title}
                        </p>
                        <p className="text-sm text-gray-400 truncate">{song.artist}</p>
                        <p className="text-xs text-purple-300 truncate">{song.genre}</p>
                      </div>
                      <div className="text-xs text-gray-400">
                        {formatTime(song.duration)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
          <h4 className="font-bold mb-2">Keyboard Shortcuts:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-300">
            <span>• Spacebar: Play/Pause</span>
            <span>• ← / →: Seek backward/forward</span>
            <span>• ↑ / ↓: Volume up/down</span>
            <span>• Click songs to play instantly</span>
          </div>
          <p className="text-sm text-gray-400 mt-4">
            <strong>Note:</strong> Replace the sample audio URLs in the code with your own music files to fully enjoy Robin's Music Player!
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;