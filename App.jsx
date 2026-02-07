import { useState } from "react";

export default function App() {
  const [showTimings, setShowTimings] = useState(true);

  return (
    <div className="app">
      {/* LEFT: Place Details Panel */}
      <div className="side-panel">
        <h2 className="place-name">Cafe Coffee Day</h2>

        <div className="rating">⭐ 4.2</div>

        <p className="address">MG Road, Bengaluru, Karnataka</p>

        {/* Photo Gallery */}
        <div className="gallery">
          <img src="https://picsum.photos/200/140?1" />
          <img src="https://picsum.photos/200/140?2" />
          <img src="https://picsum.photos/200/140?3" />
        </div>

        {/* Timings */}
        <button
          className="toggle-btn"
          onClick={() => setShowTimings(!showTimings)}
        >
          {showTimings ? "Hide timings" : "Show timings"}
        </button>

        {showTimings && (
          <ul className="timings">
            <li><b>Monday:</b> 9:00 AM – 10:00 PM</li>
            <li><b>Tuesday:</b> 9:00 AM – 10:00 PM</li>
            <li><b>Wednesday:</b> 9:00 AM – 10:00 PM</li>
            <li><b>Thursday:</b> 9:00 AM – 10:00 PM</li>
            <li><b>Friday:</b> 9:00 AM – 11:00 PM</li>
            <li><b>Saturday:</b> 9:00 AM – 11:00 PM</li>
            <li><b>Sunday:</b> 9:00 AM – 10:00 PM</li>
          </ul>
        )}
      </div>

      {/* RIGHT: BIG MAP PANEL */}
      <div className="map-area">
        🗺 Map Area
      </div>
    </div>
  );
}