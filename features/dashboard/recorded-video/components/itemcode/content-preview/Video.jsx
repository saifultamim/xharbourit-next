"use client";

import React, { useEffect, useRef, useState } from "react";
import Player from "@vimeo/player";

const VideoContent = ({ videoLink, onWatchPercentUpdate }) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const iframeRef = useRef(null);

  useEffect(() => {
    setDuration(0);
    setCurrentTime(0);

    if (videoLink) {
      let player;

      player = new Player(iframeRef.current);
      player.getDuration().then((duration) => {
        setDuration(duration);
      });

      player.on("timeupdate", ({ seconds }) => {
        setCurrentTime(seconds);
        if (duration > 0) {
          onWatchPercentUpdate((seconds / duration) * 100);
        }
      });
    }
  }, [videoLink, duration, onWatchPercentUpdate]);

  return (
    <div className="w-full h-0 pb-[56.25%] relative">
      {/* Responsive aspect ratio */}
      {videoLink ? (
        <iframe
          id="vimeo"
          className="absolute top-0 left-0 w-full h-full rounded"
          ref={iframeRef}
          src={videoLink}
          title="Vimeo video player"
          allowFullScreen
        ></iframe>
      ) : (
        <div className="text-red-600 text-2xl">Video not found.</div>
      )}
    </div>
  );
};

export default VideoContent;
