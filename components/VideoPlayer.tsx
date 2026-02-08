import React, { useRef, useState, useEffect } from 'react';

interface VideoPlayerProps {
  isMuted: boolean;
  onVideoClick: () => void;
  disableInteraction: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  isMuted, 
  onVideoClick,
  disableInteraction
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [pausedAtMidpoint, setPausedAtMidpoint] = useState(false);
  const [midpointHandled, setMidpointHandled] = useState(false);
  
  // --- ASSET CONFIGURATION ---
  const VIDEO_URL = "assets/background.mp4"; 
  const MIDPOINT_TIME = 4.2; // Seconds to pause at

  // Attempt auto-play on mount (1 second delay per original request intent)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (videoRef.current && !hasStarted) {
        videoRef.current.play()
          .then(() => setHasStarted(true))
          .catch(err => console.log("Auto-play blocked, waiting for interaction:", err));
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [hasStarted]);

  const handleStart = () => {
    if (videoRef.current && !hasStarted) {
      videoRef.current.play().then(() => {
        setHasStarted(true);
      }).catch(err => {
        console.error("Playback failed:", err);
      });
    }
  };

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disableInteraction) return;

    if (!hasStarted) {
      // Allow clicking anywhere to start if auto-play was blocked
      handleStart();
    } else if (pausedAtMidpoint) {
      // Calculate click position relative to the container
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const width = rect.width;
      const height = rect.height;

      // Define Hit Box: Bottom Middle Third
      // Width: Middle 33% (between 1/3 and 2/3)
      // Height: Bottom 33% (between 2/3 and 1)
      const isHorizontalMiddle = x > (width / 3) && x < (width * 2 / 3);
      const isVerticalBottom = y > (height * 2 / 3);

      if (isHorizontalMiddle && isVerticalBottom) {
        if (videoRef.current) {
          videoRef.current.play();
          setPausedAtMidpoint(false);
        }
      } else {
        // Optional: Visual feedback or log that click was outside target area
        console.log("Click ignored: Click bottom-middle to resume.");
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && !midpointHandled) {
      if (videoRef.current.currentTime >= MIDPOINT_TIME) {
        videoRef.current.pause();
        setPausedAtMidpoint(true);
        setMidpointHandled(true);
      }
    }
  };

  const handleEnded = () => {
    // Automatically trigger the next stage when video finishes
    if (!disableInteraction) {
      onVideoClick();
    }
  };

  // Determine cursor style based on state
  // Only show pointer if we haven't started (to start) or if we are paused (to resume)
  // Note: We keep the cursor visible on the whole container during pause, 
  // but logic strictly enforces WHERE they must click.
  const cursorClass = (!hasStarted || pausedAtMidpoint) ? 'cursor-pointer' : '';

  return (
    <div 
      className={`relative w-full h-full flex items-center justify-center bg-black ${cursorClass}`}
      onClick={handleContainerClick}
    >
      <video
        ref={videoRef}
        src={VIDEO_URL}
        className="w-full h-full object-cover"
        muted={isMuted} 
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      {/* Optional Debug: Visualize the hit box area when paused 
      {pausedAtMidpoint && (
        <div className="absolute bottom-0 left-1/3 w-1/3 h-1/3 border-2 border-white/20 bg-white/5 pointer-events-none animate-pulse"></div>
      )}
      */}
    </div>
  );
};