import React, { useEffect, useRef, useState } from "react";
import { useSong } from "../hooks/useSong";
import "./playerTwo.scss";

const PlayerTwo = () => {
  const { song, loding } = useSong();

  console.log(song);

  /**
   * A direct reference to the <audio> element in the DOM — like grabbing it with document.getElementById but the React way.
   */
  const audioRef = useRef(null);
  const [currentSong, setCurrentSong] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false); // ← track play/pause

  /**
   * When user clicks a song in the playlist, switch to that song and reset the progress bar back to 0.
   */
  function handleCurrent(index) {
    console.log(index);
    setCurrentSong(index);
    setCurrentTime(0);
    setIsPlaying(true);
    // wait for src to update then play
    setTimeout(() => audioRef.current?.play(), 100);
  }

  /**
   * Fires every ~250ms while the song plays. Reads the current time from the audio element and updates the progress bar.
   */
  function handleTimeUpdate() {
    setCurrentTime(audioRef.current.currentTime);
  }

  function handlePlayPause() {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  }

  function handleNext() {
    const nextIndex = (currentSong + 1) % song.length; // loops back to 0
    handleCurrent(nextIndex);
  }

  function handlePrev() {
    const prevIndex = (currentSong - 1 + song.length) % song.length; // loops to last
    handleCurrent(prevIndex);
  }

  function handleSkipForward() {
    audioRef.current.currentTime = Math.min(currentTime + 10, duration); // +10s
  }
  function handleSkipBackward() {
    audioRef.current.currentTime = Math.max(currentTime - 10, 0); // -10s
  }

  /**
   * Fires once when the song first loads. Gets the total song length and saves it so the progress bar knows its max value.
   */
  function handleLoadedMetadata() {
    setDuration(audioRef.current.duration);
  }

  /**
   * When user drags the progress bar, jump the song to that position. e.target.value is where the user dragged to.
   */
  function handleSeek(e) {
    audioRef.current.currentTime = e.target.value;
    setCurrentTime(e.target.value);
  }

  /**
   * Converts raw seconds into readable time. Example: 90 → 1:30. padStart(2, "0") makes sure seconds always show 2 digits — so 5 becomes 05.
   */
  function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  function handleEnded() {
    handleNext();
  }

  if (loding) {
    return (
      <main>
        <h1>Loding...</h1>
      </main>
    );
  }

  if (!song || song.length < 0) {
    return (
      <main>
        <h1>No songs</h1>
      </main>
    );
  }

  //   console.log(audioRef.current);

  return (
    <div className="card_wraper ">
      <div className="playlist">
        <div className="playlist_header">
          <h1>Playlist</h1>
          <h2>mood</h2>
        </div>
        {song || song.length < 0 ? (
          song.map((son, index) => (
            <div
              className={`playlist_card_wraper ${index === currentSong ? "active" : ""}`}
              onClick={() => handleCurrent(index)}
            >
              <img src={son.posterUrl} alt="" />
              <div>
                <h1>{son.title}</h1>
                <p>{son.mood}</p>
              </div>
            </div>
          ))
        ) : (
          <h1>Loding...</h1>
        )}
      </div>
      <div className="song_card ">
        {song || song.length > 0 ? (
          <div className="song">
            <h1>Player</h1>
            <div className="song_poster">
              <img src={song[currentSong]?.posterUrl} alt="" />
            </div>
            <div className="song_text">
              <audio
                ref={audioRef}
                src={song[currentSong]?.url}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                // autoPlay
              />
              <h1>{song[currentSong]?.title}</h1>
              <p>{song[currentSong]?.mood}</p>
            </div>
            <div className="song_progges_bar">
              <span>{formatTime(currentTime)}</span>
              <input
                type="range"
                min={0}
                max={duration}
                value={currentTime}
                onChange={handleSeek}
              />
              <span>{formatTime(duration)}</span>
            </div>
            <div className="song_controls">
              <button onClick={handleSkipBackward}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ transform: "rotate(180deg)" }}
                >
                  <path fill="none" d="M0 0h24v24H0z"></path>
                  <path d="M2 12C2 6.47715 6.47715 2 12 2 15.0159 2 17.72 3.33509 19.5534 5.44648L22 3V9H16L18.1351 6.86543C16.6676 5.11383 14.4639 4 12 4 7.58172 4 4 7.58172 4 12 4 16.4183 7.58172 20 12 20 16.4183 20 20 16.4183 20 12H22C22 17.5228 17.5228 22 12 22 6.47715 22 2 17.5228 2 12ZM14.5 10V8.5H9.5V12.75H12.625C12.9702 12.75 13.25 13.0298 13.25 13.375 13.25 13.7202 12.9702 14 12.625 14H9.5V15.5H12.625C13.7986 15.5 14.75 14.5486 14.75 13.375 14.75 12.2014 13.7986 11.25 12.625 11.25H11V10H14.5Z"></path>
                </svg>
              </button>
              <button onClick={handlePrev}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path fill="none" d="M0 0h24v24H0z"></path>
                  <path d="M7 6C7.55228 6 8 6.44772 8 7V17C8 17.5523 7.55228 18 7 18C6.44772 18 6 17.5523 6 17V7C6 6.44772 6.44772 6 7 6ZM9.07869 12.4085C9.03208 12.3756 8.99144 12.3349 8.95854 12.2883C8.7993 12.0627 8.85309 11.7508 9.07869 11.5915L16.2117 6.55648C16.296 6.49693 16.3967 6.46496 16.5 6.46496C16.7761 6.46496 17 6.68882 17 6.96496V17.035C17 17.1383 16.968 17.239 16.9085 17.3234C16.7492 17.549 16.4373 17.6028 16.2117 17.4435L9.07869 12.4085Z"></path>
                </svg>
              </button>
              <button onClick={handlePlayPause} className="song_play_pause_btn">
                {isPlaying ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path fill="none" d="M0 0h24v24H0z"></path>
                    <path d="M6 5H8V19H6V5ZM16 5H18V19H16V5Z"></path>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path fill="none" d="M0 0h24v24H0z"></path>
                    <path d="M6 20.1957V3.80421C6 3.01878 6.86395 2.53993 7.53 2.95621L20.6432 11.152C21.2699 11.5436 21.2699 12.4563 20.6432 12.848L7.53 21.0437C6.86395 21.46 6 20.9812 6 20.1957Z"></path>
                  </svg>
                )}
              </button>
              <button onClick={handleNext}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path fill="none" d="M0 0h24v24H0z"></path>
                  <path d="M7.78834 17.4435C7.70398 17.5031 7.60326 17.535 7.5 17.535C7.22386 17.535 7 17.3112 7 17.035V6.96496C7 6.8617 7.03197 6.76098 7.09152 6.67662C7.25076 6.45102 7.56274 6.39723 7.78834 6.55648L14.9213 11.5915C14.9679 11.6244 15.0086 11.665 15.0415 11.7117C15.2007 11.9373 15.1469 12.2492 14.9213 12.4085L7.78834 17.4435ZM16 7C16 6.44772 16.4477 6 17 6C17.5523 6 18 6.44772 18 7V17C18 17.5523 17.5523 18 17 18C16.4477 18 16 17.5523 16 17V7Z"></path>
                </svg>
              </button>
              <button onClick={handleSkipForward}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path fill="none" d="M0 0h24v24H0z"></path>
                  <path d="M12 2C6.47715 2 2 6.47715 2 12 2 17.5228 6.47715 22 12 22 17.5228 22 22 17.5228 22 12H20C20 16.4183 16.4183 20 12 20 7.58172 20 4 16.4183 4 12 4 7.58172 7.58172 4 12 4 14.7498 4 17.1755 5.38734 18.6155 7.50024L16 7.5V9.5H22V3.5H20L20.0001 5.99918C18.1757 3.57075 15.2713 2 12 2ZM9.5 8.5H14.5V10H11V11.25H12.625C13.7986 11.25 14.75 12.2014 14.75 13.375 14.75 14.5486 13.7986 15.5 12.625 15.5H9.5V14H12.625C12.9702 14 13.25 13.7202 13.25 13.375 13.25 13.0298 12.9702 12.75 12.625 12.75H9.5V8.5Z"></path>
                </svg>
              </button>
            </div>
          </div>
        ) : (
          <h1>Loding...</h1>
        )}
      </div>
    </div>
  );
};

export default PlayerTwo;
