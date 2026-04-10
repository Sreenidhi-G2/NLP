import React from "react";

const NOTE_EMOJIS = ["🎵", "🎶", "🎸", "🥁", "🎹", "🎷", "🎺", "🎻"];

const SongCard = ({ song, index }) => {
  const placeholder = NOTE_EMOJIS[index % NOTE_EMOJIS.length];
  const delay = `${index * 0.06}s`;

  return (
    <div className="song-card" style={{ animationDelay: delay }}>
      {song.imageUrl ? (
        <img
          className="song-cover"
          src={song.imageUrl}
          alt={`${song.name} cover`}
          loading="lazy"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />
      ) : null}
      <div
        className="song-cover-placeholder"
        style={{ display: song.imageUrl ? "none" : "flex" }}
      >
        {placeholder}
      </div>

      <div className="song-body">
        <div className="song-name" title={song.name}>
          {song.name}
        </div>
        <div className="song-artist" title={song.artist}>
          {song.artist}
        </div>
        <div className="song-footer">
          <span className="song-album" title={song.album}>
            {song.album}
          </span>
          {song.externalUrl && (
            <a
              className="song-link"
              href={song.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default SongCard;
