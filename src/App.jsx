import { useState } from "react";

const shows = [
  {
    id: 1,
    title: "Breaking Bad",
    genre: "Crime · Drama",
    seasons: 5,
    status: "Complete",
    free: true,
    cover: "BB",
    color: "#1a1a2e",
    accent: "#e8b84b",
    description: "A high school chemistry teacher turned methamphetamine manufacturer partners with a former student.",
    booksReady: 5,
    rating: 4.9,
  },
  {
    id: 2,
    title: "Succession",
    genre: "Drama · Satire",
    seasons: 4,
    status: "Complete",
    free: true,
    cover: "SC",
    color: "#1c1c1c",
    accent: "#c9a96e",
    description: "The Roy family fights over control of their global media and entertainment empire.",
    booksReady: 4,
    rating: 4.8,
  },
  {
    id: 3,
    title: "The Wire",
    genre: "Crime · Drama",
    seasons: 5,
    status: "Complete",
    free: false,
    cover: "TW",
    color: "#1a2a1a",
    accent: "#7ab648",
    description: "The Baltimore drug scene through the eyes of law enforcement and those they pursue.",
    booksReady: 5,
    rating: 4.9,
  },
  {
    id: 4,
    title: "Severance",
    genre: "Sci-Fi · Thriller",
    seasons: 2,
    status: "Ongoing",
    free: false,
    cover: "SV",
    color: "#0d1b2a",
    accent: "#4fc3f7",
    description: "Employees undergo a procedure that surgically divides their memories between work and personal life.",
    booksReady: 2,
    rating: 4.7,
  },
  {
    id: 5,
    title: "Chernobyl",
    genre: "Historical · Drama",
    seasons: 1,
    status: "Complete",
    free: true,
    cover: "CH",
    color: "#1a1208",
    accent: "#e8b84b",
    description: "The true story of the nuclear disaster in 1986 and the sacrifice of those who exposed the truth.",
    booksReady: 1,
    rating: 4.9,
  },
  {
    id: 6,
    title: "Shogun",
    genre: "Historical · Epic",
    seasons: 1,
    status: "Ongoing",
    free: false,
    cover: "SH",
    color: "#1a0a0a",
    accent: "#c0392b",
    description: "An English navigator arrives in feudal Japan and becomes embroiled in a struggle for power.",
    booksReady: 1,
    rating: 4.8,
  },
  {
    id: 7,
    title: "Slow Horses",
    genre: "Spy · Thriller",
    seasons: 4,
    status: "Ongoing",
    free: false,
    cover: "SL",
    color: "#111827",
    accent: "#9ca3af",
    description: "A team of British intelligence officers navigate the espionage world's unglamorous bottom rung.",
    booksReady: 3,
    rating: 4.7,
  },
  {
    id: 8,
    title: "The Bear",
    genre: "Drama · Comedy",
    seasons: 3,
    status: "Ongoing",
    free: false,
    cover: "TB",
    color: "#1a0f0a",
    accent: "#d97706",
    description: "A young chef from the fine-dining world returns home to run his family's sandwich shop.",
    booksReady: 2,
    rating: 4.6,
  },
];

const genres = ["All", "Crime", "Drama", "Sci-Fi", "Historical", "Thriller", "Spy", "Comedy"];

const StarRating = ({ rating }) => (
  <span style={{ fontSize: 12, color: "#c9a96e", letterSpacing: 1 }}>
    {"★".repeat(Math.floor(rating))}
    <span style={{ color: "#444", opacity: 0.5 }}>{"★".repeat(5 - Math.floor(rating))}</span>
    <span style={{ marginLeft: 5, color: "#888", fontSize: 11 }}>{rating}</span>
  </span>
);

const BookCard = ({ show, onClick }) => (
  <div
    onClick={() => onClick(show)}
    style={{
      background: "#111",
      border: "1px solid #222",
      borderRadius: 12,
      overflow: "hidden",
      cursor: "pointer",
      transition: "transform 0.2s, border-color 0.2s",
      position: "relative",
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.borderColor = show.accent + "88";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.borderColor = "#222";
    }}
  >
    {show.free && (
      <div style={{
        position: "absolute", top: 12, left: 12, zIndex: 2,
        background: "#1a3a1a", color: "#7ab648", fontSize: 10,
        fontFamily: "'DM Mono', monospace", letterSpacing: 1,
        padding: "3px 8px", borderRadius: 4, border: "1px solid #7ab64844",
        textTransform: "uppercase",
      }}>Free</div>
    )}
    <div style={{
      height: 200,
      background: show.color,
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse at 30% 40%, ${show.accent}22 0%, transparent 70%)`,
      }} />
      <div style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: 52, fontWeight: 700,
        color: show.accent, opacity: 0.25, letterSpacing: -2,
        userSelect: "none",
      }}>{show.cover}</div>
      <div style={{
        position: "absolute", bottom: 16, left: 16, right: 16,
      }}>
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 20, fontWeight: 700,
          color: "#fff", lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.8)",
        }}>{show.title}</div>
        <div style={{ color: show.accent, fontSize: 11, marginTop: 3, fontFamily: "'DM Mono', monospace", letterSpacing: 0.5 }}>
          {show.genre}
        </div>
      </div>
    </div>
    <div style={{ padding: "14px 16px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <StarRating rating={show.rating} />
        <span style={{
          fontSize: 10, fontFamily: "'DM Mono', monospace",
          color: show.status === "Complete" ? "#7ab648" : "#c9a96e",
          background: show.status === "Complete" ? "#1a3a1a" : "#2a1f0a",
          padding: "2px 7px", borderRadius: 3,
        }}>{show.status}</span>
      </div>
      <p style={{ color: "#888", fontSize: 12, lineHeight: 1.5, margin: "0 0 12px", fontFamily: "'Lora', Georgia, serif" }}>
        {show.description}
      </p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: "#555", fontSize: 11, fontFamily: "'DM Mono', monospace" }}>
            {show.booksReady}/{show.seasons} {show.booksReady === 1 ? "book" : "books"}
          </span>
          <div style={{ display: "flex", gap: 2 }}>
            {Array.from({ length: show.seasons }).map((_, i) => (
              <div key={i} style={{
                width: 18, height: 3, borderRadius: 2,
                background: i < show.booksReady ? show.accent : "#333",
              }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

const BookDetail = ({ show, onClose }) => (
  <div style={{
    position: "fixed", inset: 0, zIndex: 100,
    background: "rgba(0,0,0,0.85)",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: 24,
  }} onClick={onClose}>
    <div
      onClick={e => e.stopPropagation()}
      style={{
        background: "#111", border: `1px solid ${show.accent}44`,
        borderRadius: 16, width: "100%", maxWidth: 600,
        overflow: "hidden",
      }}
    >
      <div style={{
        height: 180, background: show.color,
        display: "flex", alignItems: "flex-end",
        padding: "24px 28px", position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at 20% 40%, ${show.accent}33 0%, transparent 60%)`,
        }} />
        <div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>
            {show.title}
          </div>
          <div style={{ color: show.accent, fontSize: 12, marginTop: 4, fontFamily: "'DM Mono', monospace" }}>
            {show.genre} · {show.seasons} Season{show.seasons > 1 ? "s" : ""}
          </div>
        </div>
        <button onClick={onClose} style={{
          position: "absolute", top: 16, right: 16,
          background: "rgba(0,0,0,0.5)", border: "1px solid #333",
          borderRadius: 8, color: "#aaa", cursor: "pointer",
          width: 32, height: 32, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center",
        }}>✕</button>
      </div>

      <div style={{ padding: "24px 28px" }}>
        <p style={{ color: "#aaa", fontSize: 14, lineHeight: 1.7, fontFamily: "'Lora', Georgia, serif", margin: "0 0 20px" }}>
          {show.description}
        </p>

        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
          {[
            { label: "Rating", val: `${show.rating} / 5.0` },
            { label: "Books Ready", val: `${show.booksReady} of ${show.seasons}` },
            { label: "Status", val: show.status },
          ].map(({ label, val }) => (
            <div key={label} style={{
              flex: 1, background: "#1a1a1a", border: "1px solid #2a2a2a",
              borderRadius: 8, padding: "12px 14px",
            }}>
              <div style={{ color: "#555", fontSize: 10, fontFamily: "'DM Mono', monospace", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
              <div style={{ color: "#e0e0e0", fontSize: 14, fontWeight: 600 }}>{val}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ color: "#555", fontSize: 11, fontFamily: "'DM Mono', monospace", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Books in this series</div>
          {Array.from({ length: show.booksReady }).map((_, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "10px 14px", marginBottom: 6,
              background: "#1a1a1a", border: "1px solid #222",
              borderRadius: 8,
            }}>
              <div>
                <span style={{ fontFamily: "'Playfair Display', serif", color: "#e0e0e0", fontSize: 14 }}>
                  Volume {i + 1}
                </span>
                <span style={{ color: "#555", fontSize: 12, marginLeft: 8, fontFamily: "'DM Mono', monospace" }}>
                  Season {i + 1}
                </span>
              </div>
              <button style={{
                background: show.accent + "22",
                border: `1px solid ${show.accent}55`,
                color: show.accent, borderRadius: 6,
                padding: "5px 14px", fontSize: 12,
                cursor: "pointer", fontFamily: "'DM Mono', monospace",
              }}>Read</button>
            </div>
          ))}
          {show.booksReady < show.seasons && (
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "10px 14px",
              background: "#111", border: "1px solid #1a1a1a",
              borderRadius: 8, opacity: 0.5,
            }}>
              <span style={{ fontFamily: "'DM Mono', monospace", color: "#555", fontSize: 13 }}>
                Volume {show.booksReady + 1} — Generating...
              </span>
              <span style={{ fontSize: 11, color: "#555", fontFamily: "'DM Mono', monospace" }}>In Queue</span>
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button style={{
            flex: 1, padding: "12px 0",
            background: show.accent,
            border: "none", borderRadius: 8,
            color: "#000", fontWeight: 700, fontSize: 14,
            cursor: "pointer", fontFamily: "'DM Mono', monospace",
          }}>
            {show.free ? "Read Free" : "Unlock Series"}
          </button>
          <button style={{
            padding: "12px 20px",
            background: "transparent",
            border: "1px solid #333", borderRadius: 8,
            color: "#888", fontSize: 13,
            cursor: "pointer", fontFamily: "'DM Mono', monospace",
          }}>
            ↓ Export
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default function Episodia() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [filter, setFilter] = useState("All"); // All, Free, Subscribed

  const filtered = shows.filter(s => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genre === "All" || s.genre.includes(genre);
    const matchFilter = filter === "All" || (filter === "Free" && s.free);
    return matchSearch && matchGenre && matchFilter;
  });

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#e0e0e0",
      fontFamily: "'Lora', Georgia, serif",
    }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Lora:ital,wght@0,400;0,500;1,400&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; } 
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        input::placeholder { color: #444; }
      `}</style>

      {/* Nav */}
      <nav style={{
        borderBottom: "1px solid #1a1a1a",
        padding: "0 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64, position: "sticky", top: 0, zIndex: 50,
        background: "#0a0a0aee", backdropFilter: "blur(12px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 900, letterSpacing: -0.5 }}>
            <span style={{ color: "#e0e0e0" }}>Epis</span><span style={{ color: "#c9a96e" }}>odia</span>
          </div>
          {["Library", "My Books", "Reading", "New"].map((item, i) => (
            <span key={item} style={{
              fontSize: 13, fontFamily: "'DM Mono', monospace",
              color: i === 0 ? "#e0e0e0" : "#555",
              cursor: "pointer", letterSpacing: 0.3,
              borderBottom: i === 0 ? "1px solid #c9a96e" : "none",
              paddingBottom: i === 0 ? 2 : 0,
            }}>{item}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{
            background: "#1a1a1a", border: "1px solid #2a2a2a",
            borderRadius: 8, padding: "6px 14px",
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ color: "#444", fontSize: 14 }}>⌕</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search titles..."
              style={{
                background: "none", border: "none", outline: "none",
                color: "#e0e0e0", fontSize: 13, width: 160,
                fontFamily: "'DM Mono', monospace",
              }}
            />
          </div>
          <div style={{
            width: 32, height: 32, borderRadius: "50%",
            background: "#1e1e1e", border: "1px solid #2a2a2a",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
          }}>
            <span style={{ fontSize: 14, color: "#888" }}>A</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div style={{
        padding: "60px 40px 40px",
        borderBottom: "1px solid #1a1a1a",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -60, right: -60,
          width: 400, height: 400,
          background: "radial-gradient(circle, #c9a96e08 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: 520 }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 11,
            color: "#c9a96e", letterSpacing: 2, textTransform: "uppercase",
            marginBottom: 12,
          }}>The Literary Archive</div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 42, fontWeight: 900, margin: "0 0 14px",
            color: "#f0f0f0", lineHeight: 1.1, letterSpacing: -1,
          }}>
            Your shows,<br />
            <span style={{ color: "#c9a96e", fontStyle: "italic" }}>as novels.</span>
          </h1>
          <p style={{ color: "#666", fontSize: 15, lineHeight: 1.7, margin: "0 0 24px", maxWidth: 420 }}>
            AI-written novelizations of curated TV series. Seasons become books. Episodes become parts. Every scene, a chapter.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{
              background: "#c9a96e", border: "none", borderRadius: 8,
              color: "#0a0a0a", fontWeight: 700, fontSize: 13,
              padding: "10px 22px", cursor: "pointer",
              fontFamily: "'DM Mono', monospace", letterSpacing: 0.5,
            }}>Browse Library</button>
            <button style={{
              background: "transparent", border: "1px solid #2a2a2a",
              borderRadius: 8, color: "#888", fontSize: 13,
              padding: "10px 22px", cursor: "pointer",
              fontFamily: "'DM Mono', monospace",
            }}>How it works</button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{
        padding: "20px 40px",
        borderBottom: "1px solid #1a1a1a",
        display: "flex", alignItems: "center", gap: 24,
        flexWrap: "wrap",
      }}>
        <div style={{ display: "flex", gap: 6 }}>
          {["All", "Free", "Subscribed"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              background: filter === f ? "#1e1e1e" : "transparent",
              border: filter === f ? "1px solid #333" : "1px solid transparent",
              borderRadius: 6, color: filter === f ? "#e0e0e0" : "#555",
              padding: "5px 14px", cursor: "pointer", fontSize: 12,
              fontFamily: "'DM Mono', monospace",
            }}>{f}</button>
          ))}
        </div>
        <div style={{ width: 1, height: 20, background: "#2a2a2a" }} />
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {genres.map(g => (
            <button key={g} onClick={() => setGenre(g)} style={{
              background: genre === g ? "#c9a96e22" : "transparent",
              border: genre === g ? "1px solid #c9a96e55" : "1px solid transparent",
              borderRadius: 6,
              color: genre === g ? "#c9a96e" : "#555",
              padding: "5px 12px", cursor: "pointer", fontSize: 12,
              fontFamily: "'DM Mono', monospace",
            }}>{g}</button>
          ))}
        </div>
        <div style={{ marginLeft: "auto", color: "#444", fontSize: 12, fontFamily: "'DM Mono', monospace" }}>
          {filtered.length} titles
        </div>
      </div>

      {/* Grid */}
      <div style={{ padding: "32px 40px 60px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#444", fontFamily: "'DM Mono', monospace", fontSize: 13 }}>
            No titles match your filters.
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 20,
          }}>
            {filtered.map(show => (
              <BookCard key={show.id} show={show} onClick={setSelected} />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid #1a1a1a",
        padding: "24px 40px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#333" }}>
          Epis<span style={{ color: "#c9a96e" }}>odia</span>
        </div>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#333" }}>
          AI-written · Human-refined · © 2026
        </div>
      </div>

      {/* Detail Modal */}
      {selected && <BookDetail show={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
