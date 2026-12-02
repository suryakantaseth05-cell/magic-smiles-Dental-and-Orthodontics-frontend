import { useEffect, useRef, useState } from 'react';
import { funZone, photos } from '../data.js';
import Photo from './Photo.jsx';

function Chevron({ dir }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === 'prev' ? <path d="M15 5l-7 7 7 7" /> : <path d="M9 5l7 7-7 7" />}
    </svg>
  );
}

export default function FunZone() {
  const mainTrackRef = useRef(null);
  const subTrackRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const totalMain = photos.funZoneUploaded.length;

  const goToSlide = (index) => {
    const el = mainTrackRef.current;
    if (!el) return;
    const clamped = ((index % totalMain) + totalMain) % totalMain;
    const slideEl = el.children[clamped];
    if (!slideEl) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({
      left: slideEl.offsetLeft - el.offsetLeft,
      behavior: reduce ? 'auto' : 'smooth',
    });
    setActiveSlide(clamped);
  };

  const handleTrackScroll = () => {
    const el = mainTrackRef.current;
    if (!el || !el.children.length) return;
    const scrollCenter = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDiff = Infinity;
    Array.from(el.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft - el.offsetLeft + child.offsetWidth / 2;
      const diff = Math.abs(scrollCenter - childCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setActiveSlide(closest);
  };

  const scrollSubTrack = (dir) => {
    const el = subTrackRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % totalMain);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + totalMain) % totalMain);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, totalMain]);

  return (
    <section id="fun-zone" className="section funzone anchor">
      <div className="wrap">
        <div className="funzone__head">
          <h2 className="h2">{funZone.title}</h2>

          <div className="funzone__controls">
            <span className="funzone__counter" aria-live="polite">
              {activeSlide + 1} / {totalMain}
            </span>
            <div className="funzone__buttons">
              <button
                type="button"
                className="round-btn"
                onClick={() => goToSlide(activeSlide - 1)}
                aria-label="Previous slide"
              >
                <Chevron dir="prev" />
              </button>
              <button
                type="button"
                className="round-btn"
                onClick={() => goToSlide(activeSlide + 1)}
                aria-label="Next slide"
              >
                <Chevron dir="next" />
              </button>
            </div>
          </div>
        </div>

        {/* Large uncropped sliding gallery for the 9 Fun Zone story cards */}
        <div
          className="funzone__slider"
          ref={mainTrackRef}
          onScroll={handleTrackScroll}
          tabIndex={0}
          role="region"
          aria-label="Fun Zone sliding gallery"
        >
          {photos.funZoneUploaded.map((src, i) => (
            <figure className="funzone__slide" key={i}>
              <button
                type="button"
                className="funzone__zoom-btn"
                onClick={() => setLightboxIdx(i)}
                aria-label={`View full size photo ${i + 1} of ${totalMain}`}
              >
                <img
                  className="funzone__img-full"
                  src={src}
                  alt={`The Fun Zone for Little Smiles, slide ${i + 1} of ${totalMain}`}
                  loading={i < 2 ? 'eager' : 'lazy'}
                />
              </button>
            </figure>
          ))}
        </div>

        {/* Slide indicator dots */}
        <div className="funzone__dots" role="tablist" aria-label="Choose Fun Zone slide">
          {photos.funZoneUploaded.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={activeSlide === i}
              aria-label={`Go to slide ${i + 1}`}
              className={`funzone__dot ${activeSlide === i ? 'is-active' : ''}`}
              onClick={() => goToSlide(i)}
            />
          ))}
        </div>

        {/* Previously added Fun Zone photos placed right below in a sliding strip (uncropped) */}
        {photos.funZonePrevious.length > 0 && (
          <div className="funzone__subwrap">
            <div className="funzone__subcontrols">
              <button
                type="button"
                className="round-btn round-btn--sm"
                onClick={() => scrollSubTrack(-1)}
                aria-label="Previous gallery photos"
              >
                <Chevron dir="prev" />
              </button>
              <button
                type="button"
                className="round-btn round-btn--sm"
                onClick={() => scrollSubTrack(1)}
                aria-label="Next gallery photos"
              >
                <Chevron dir="next" />
              </button>
            </div>

            <div
              className="funzone__subslider"
              ref={subTrackRef}
              tabIndex={0}
              role="region"
              aria-label="Additional Fun Zone sliding gallery"
            >
              {photos.funZonePrevious.map((src, i) => (
                <figure className="funzone__subslide" key={i}>
                  <Photo
                    className="funzone__img-full"
                    src={src}
                    alt={`The Fun Zone for Little Smiles, additional photo ${i + 1} of ${photos.funZonePrevious.length}`}
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full-screen Lightbox for crisp reading */}
      {lightboxIdx !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Full size Fun Zone photo"
          onClick={() => setLightboxIdx(null)}
        >
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close full size view"
            >
              ✕
            </button>

            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={() => setLightboxIdx((i) => (i - 1 + totalMain) % totalMain)}
              aria-label="Previous photo"
            >
              <Chevron dir="prev" />
            </button>

            <img
              className="lightbox__img"
              src={photos.funZoneUploaded[lightboxIdx]}
              alt={`The Fun Zone for Little Smiles, full size ${lightboxIdx + 1} of ${totalMain}`}
            />

            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={() => setLightboxIdx((i) => (i + 1) % totalMain)}
              aria-label="Next photo"
            >
              <Chevron dir="next" />
            </button>

            <div className="lightbox__caption">
              {lightboxIdx + 1} / {totalMain}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
