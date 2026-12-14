import { useState } from "react";
import "./ProjectGallery.css";

function youtubeId(link) {
  const match = link.match(
    /^https?:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})(?:[?&#/]|$)/i
  );
  return match && match[1];
}

export default function ProjectGallery({ title, items }) {
  const [index, setIndex] = useState(0);
  const slides = items.map(item => {
    if (item.type === "image") {
      return { src: "ProjectPageImage/" + item.cont, label: item.alt || title };
    }
    const id = item.type === "youtube" && youtubeId(item.cont);
    if (!id) return null;
    return {
      id,
      src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      label: item.alt || title + " demo",
    };
  }).filter(Boolean);
  const current = slides[index];
  if (!current) return null;

  function move(step) {
    setIndex(previous => (previous + step + slides.length) % slides.length);
  }

  function handleKey(event) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <section className="projectGallery" aria-label={title + " gallery"} onKeyDown={handleKey}>
      <div className="galleryViewer">
        {current.id ? (
          <iframe
            key={current.id}
            title={current.label}
            src={`https://www.youtube-nocookie.com/embed/${current.id}`}
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <a href={current.src} target="_blank" rel="noreferrer" title="Open full-size image">
            <img src={current.src} alt={current.label} />
          </a>
        )}
      </div>
      <div className="galleryCaption" aria-live="polite" aria-atomic="true">
        <span>{current.label}</span>
        <span>{index + 1} / {slides.length}</span>
      </div>
      {slides.length > 1 && (
        <div className="galleryControls">
          <button type="button" aria-label="Previous slide" onClick={() => move(-1)}>‹</button>
          <div className="galleryThumbnails">
            {slides.map((slide, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show ${i + 1}, ${slide.label}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                <img src={slide.src} alt="" />
                {slide.id && <span aria-hidden="true">▶</span>}
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next slide" onClick={() => move(1)}>›</button>
        </div>
      )}
    </section>
  );
}
