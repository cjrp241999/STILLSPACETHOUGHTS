import { useEffect, useState } from "react";
import "./App.css";

type Moment = {
  text: string;
  date: number;
};

export default function App() {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  const [moments, setMoments] = useState<Moment[]>([]);

  // LOAD DATA
  useEffect(() => {
    const storedText = localStorage.getItem("stillspace-text");
    if (storedText) setText(storedText);

    const storedMoments = localStorage.getItem("stillspace-moments");
    if (storedMoments) {
      setMoments(JSON.parse(storedMoments));
    }
  }, []);

  // SAVE MOMENT
  const saveMoment = () => {
    const newMoment: Moment = {
      text,
      date: Date.now(),
    };

    const updated = [newMoment, ...moments];

    setMoments(updated);
    localStorage.setItem("stillspace-moments", JSON.stringify(updated));

    setSaved(true);
    setTimeout(() => setSaved(false), 1000);
  };

  // CLEAR
  const clearMoment = () => {
    setText("");
    localStorage.removeItem("stillspace-text");
  };

  // OPEN MOMENT
  const openMoment = (m: Moment) => {
    setText(m.text);
    localStorage.setItem("stillspace-text", m.text);
  };

  // DELETE MOMENT
  const deleteMoment = (index: number) => {
    const updated = moments.filter((_, i) => i !== index);
    setMoments(updated);
    localStorage.setItem("stillspace-moments", JSON.stringify(updated));
  };

  // FORMAT DATE
  const formatDate = (ts: number) => {
    const d = new Date(ts);
    return `${d.toLocaleDateString()} • ${d.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  };

  return (
    <div className="app">

      {/* glow */}
      <div className="glow glow1" />
      <div className="glow glow2" />

      {/* NAV */}
      <nav className="nav">
        <div className="logo">StillSpace</div>

        <div className="navLinks">
          <a href="#features">Features</a>
          <a href="#write">Write</a>
          <a href="#about">About</a>
        </div>
      </nav>

      {/* HERO (FIXED INTRO) */}
      <section className="section hero">

        <div className="heroInner">

          <h1 className="title reveal delay1">
            A quiet space
          </h1>

          <h1 className="title reveal delay2">
            for your thoughts.
          </h1>

          <p className="subtitle reveal delay3">
            Minimal writing. No noise. Just clarity.
          </p>

          <a href="#write" className="cta reveal delay4">
            Start writing
          </a>

        </div>

      </section>

      {/* FEATURES */}
      <section id="features" className="section features">

        <div className="featureCard">
          <h3>Distraction-free</h3>
          <p>No feeds. No noise. Just thinking space.</p>
        </div>

        <div className="featureCard">
          <h3>Instant clarity</h3>
          <p>Write and slow your mind naturally.</p>
        </div>

        <div className="featureCard">
          <h3>Private by design</h3>
          <p>Your thoughts stay on your device.</p>
        </div>

      </section>

      {/* WRITE */}
      <section id="write" className="section write">

        <div className="glassPanel">

          <div className="panelHeader">
            <h2>Write your thoughts</h2>
            <p>Everything is stored locally on your device.</p>
          </div>

          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              localStorage.setItem("stillspace-text", e.target.value);
            }}
            placeholder="Start typing..."
          />

          <div className="meta">
            <span>{text.length} chars</span>
            <span>•</span>
            <span>{text.split(" ").filter(Boolean).length} words</span>
          </div>

          {saved && <div className="saved">Saved ✓</div>}

          <div className="buttons">
            <button className="primary" onClick={saveMoment}>
              Save moment
            </button>

            <button className="secondary" onClick={clearMoment}>
              Clear
            </button>
          </div>

          {/* MOMENTS */}
          <div className="moments">

            <h3>Saved Moments</h3>

            {moments.length === 0 && (
              <p className="empty">No saved moments yet</p>
            )}

            {moments.map((m, i) => (
              <div key={i} className="momentItem">

                <div onClick={() => openMoment(m)}>
                  <div className="momentText">
                    {m.text.slice(0, 40) || "Untitled moment"}
                  </div>

                  <div className="momentDate">
                    {formatDate(m.date)}
                  </div>
                </div>

                <button onClick={() => deleteMoment(i)}>
                  ×
                </button>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ABOUT */}
      <section id="about" className="section about">
        <h2>Built for calm thinking</h2>
        <p>
          StillSpace helps you slow down and think clearly in a noisy world.
        </p>
      </section>

      <footer className="footer">
        Made with intention. not distraction.
      </footer>

    </div>
  );
}