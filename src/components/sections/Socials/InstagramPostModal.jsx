// src/components/sections/Socials/InstagramPostModal.jsx

import { useState, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Layers,
  Image as ImageIcon,
  Calendar,
  UserPlus,
} from 'lucide-react';
import ModalShell, { ModalCloseButton } from '@/components/ui/ModalShell/ModalShell';
import styles from './InstagramPostModal.module.css';

const getTypeMeta = (type, slideCount) => {
  if (type === 'reel') return { label: 'REEL', Icon: Film };
  if (type === 'carousel') return { label: `CAROUSEL · ${slideCount} SLIDES`, Icon: Layers };
  return { label: 'PHOTO', Icon: ImageIcon };
};

const InstagramPostModal = ({ post, profile, onClose }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = post?.media || [];
  const totalSlides = slides.length;

  const handlePrev = useCallback(() => {
    setSlideIndex((prev) => (prev > 0 ? prev - 1 : totalSlides - 1));
  }, [totalSlides]);

  const handleNext = useCallback(() => {
    setSlideIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : 0));
  }, [totalSlides]);

  useEffect(() => {
    if (totalSlides <= 1) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides, handlePrev, handleNext]);

  if (!post || totalSlides === 0) return null;

  const currentSlide = slides[slideIndex] || slides[0];
  const { label, Icon } = getTypeMeta(post.type, totalSlides);

  return (
    <ModalShell onClose={onClose} ariaLabel={`${post.title} — ${profile.handle}`}>
      <div className={styles.viewerModal}>
        <ModalCloseButton onClose={onClose} />

        <div className={styles.viewerLayout}>
          {/* Left / Top: Full Media Stage */}
          <div className={styles.mediaStage}>
            {currentSlide.kind === 'video' ? (
              <video
                key={currentSlide.src}
                src={currentSlide.src}
                className={styles.stageMedia}
                controls
                autoPlay
                playsInline
                loop
              />
            ) : (
              <img
                key={currentSlide.src}
                src={currentSlide.src}
                alt={currentSlide.alt || post.title}
                className={styles.stageMedia}
              />
            )}

            {totalSlides > 1 && (
              <>
                <button
                  type="button"
                  className={`${styles.navArrow} ${styles.navPrev}`}
                  onClick={handlePrev}
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className={`${styles.navArrow} ${styles.navNext}`}
                  onClick={handleNext}
                  aria-label="Next slide"
                >
                  <ChevronRight size={20} />
                </button>

                <div className={`mono-accent ${styles.slideCounter}`}>
                  {slideIndex + 1} / {totalSlides}
                </div>

                <div className={styles.dotsBar} role="tablist" aria-label="Carousel slides">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={idx === slideIndex}
                      aria-label={`Slide ${idx + 1} of ${totalSlides}`}
                      className={`${styles.dot} ${idx === slideIndex ? styles.dotActive : ''}`}
                      onClick={() => setSlideIndex(idx)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right / Bottom: Post Details Sidebar */}
          <aside className={styles.detailsPane}>
            <div className={styles.authorHeader}>
              {profile.avatar && (
                <img
                  src={profile.avatar}
                  alt={profile.displayName}
                  className={styles.authorAvatar}
                />
              )}
              <div className={styles.authorMeta}>
                <span className={`serif-header ${styles.authorName}`}>{profile.displayName}</span>
                <span className={`mono-accent ${styles.authorHandle}`}>{profile.handle}</span>
              </div>
            </div>

            <div className={styles.postBody}>
              <span className={`mono-accent ${styles.typePill}`}>
                <Icon size={12} />
                <span>{label}</span>
              </span>

              <h3 className={`serif-header ${styles.postTitle}`}>{post.title}</h3>
              <p className={styles.postCategory}>{post.category}</p>

              <div className={`mono-accent ${styles.postDate}`}>
                <Calendar size={13} />
                <span>{post.date}</span>
              </div>
            </div>

            <div className={styles.detailsFooter}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.primaryLink} mono-accent`}
              >
                <span>OPEN_ON_INSTAGRAM</span>
                <ExternalLink size={13} />
              </a>

              <a
                href={profile.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.followLink} mono-accent`}
              >
                <UserPlus size={13} />
                <span>FOLLOW {profile.handle}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </ModalShell>
  );
};

export default InstagramPostModal;
