// src/components/sections/Socials/Socials.jsx

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  Film,
  Layers,
  Image as ImageIcon,
  Play,
  Grid3x3,
  PlaySquare,
  UserPlus,
  Bell,
  X,
} from "lucide-react";
import { socialProfiles } from "@/data/socialData";
import InstagramPostModal from "./InstagramPostModal";
import styles from "./Socials.module.css";

const getPostTypeMeta = (type) => {
  switch (type) {
    case "reel":
      return { label: "REEL", Icon: Film };
    case "carousel":
      return { label: "CAROUSEL", Icon: Layers };
    default:
      return { label: "PHOTO", Icon: ImageIcon };
  }
};

const Socials = () => {
  const [activePlatform, setActivePlatform] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [failedThumbIds, setFailedThumbIds] = useState({});

  const activeProfile = activePlatform ? socialProfiles[activePlatform] : null;
  const isInstagram = activeProfile?.id === "instagram";

  const handleToggle = (platformId) => {
    setActivePlatform((prev) => (prev === platformId ? null : platformId));
  };

  const handleThumbError = (id) => {
    setFailedThumbIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className={styles.socialsSection} id="socials">
      <div className={styles.socialsContainer}>
        <div className={styles.socialsCard}>
          <h2 className="serif-header serif-glow section-title">Socials</h2>

          {/* 2x1 Side-by-Side Toggle Buttons (Web & Mobile) */}
          <div className={styles.socialGrid}>
            <button
              type="button"
              className={`${styles.socialBtn} ${activePlatform === "instagram" ? styles.socialBtnActive : ""}`}
              onClick={() => handleToggle("instagram")}
              aria-expanded={activePlatform === "instagram"}
              aria-controls="socials-expanded-panel"
              aria-label="Toggle Instagram profile preview for @prof.quetzal"
            >
              <div className={styles.iconBox}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
              <div className={styles.linkInfo}>
                <span className="mono-accent">INSTAGRAM</span>
                <span className={styles.linkText}>@prof.quetzal</span>
              </div>
              <ChevronDown
                size={16}
                className={`${styles.chevron} ${activePlatform === "instagram" ? styles.chevronOpen : ""}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              className={`${styles.socialBtn} ${activePlatform === "youtube" ? styles.socialBtnActive : ""}`}
              onClick={() => handleToggle("youtube")}
              aria-expanded={activePlatform === "youtube"}
              aria-controls="socials-expanded-panel"
              aria-label="Toggle YouTube channel preview for @Dr.Huitzil"
            >
              <div className={styles.iconBox}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </div>
              <div className={styles.linkInfo}>
                <span className="mono-accent">YOUTUBE</span>
                <span className={styles.linkText}>@Dr.Huitzil</span>
              </div>
              <ChevronDown
                size={16}
                className={`${styles.chevron} ${activePlatform === "youtube" ? styles.chevronOpen : ""}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Inline Expandable Profile & 9-Item Grid */}
          <AnimatePresence initial={false}>
            {activeProfile && (
              <motion.div
                id="socials-expanded-panel"
                key={activeProfile.id}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={styles.expandMotionWrapper}
              >
                <div
                  className={`${styles.profilePanel} ${isInstagram ? styles.instagramTheme : styles.youtubeTheme}`}
                >
                  {/* Profile Header */}
                  <div className={styles.profileHeader}>
                    <div className={styles.profileIdentity}>
                      <div
                        className={`${styles.avatarRing} ${isInstagram ? styles.avatarCircle : styles.avatarChannel}`}
                      >
                        <div className={styles.avatarInner}>
                          {activeProfile.avatar ? (
                            <img
                              src={activeProfile.avatar}
                              alt={`${activeProfile.displayName} profile`}
                              className={styles.avatarImg}
                            />
                          ) : (
                            <span className={`serif-header ${styles.monogram}`}>
                              {activeProfile.monogram}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className={styles.profileMeta}>
                        <div className={styles.nameRow}>
                          <h3 className={`serif-header ${styles.displayName}`}>
                            {activeProfile.displayName}
                          </h3>
                          <span className={`mono-accent ${styles.handle}`}>
                            {activeProfile.handle}
                          </span>
                        </div>

                        <div className={styles.statsRow}>
                          {activeProfile.stats?.map((stat) => (
                            <div key={stat.label} className={styles.statItem}>
                              <span className={styles.statValue}>
                                {stat.value}
                              </span>
                              <span
                                className={`mono-accent ${styles.statLabel}`}
                              >
                                {stat.label}
                              </span>
                            </div>
                          ))}
                        </div>

                        <p className={styles.bio}>{activeProfile.bio}</p>
                      </div>
                    </div>

                    <div className={styles.profileActions}>
                      <a
                        href={activeProfile.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.ctaBtn} mono-accent`}
                        aria-label={`${activeProfile.ctaLabel} ${activeProfile.handle} on ${activeProfile.platform}`}
                      >
                        {isInstagram ? (
                          <UserPlus size={15} />
                        ) : (
                          <Bell size={15} />
                        )}
                        <span>{activeProfile.ctaLabel}</span>
                        <ExternalLink size={13} />
                      </a>

                      <button
                        type="button"
                        className={styles.collapseBtn}
                        onClick={() => setActivePlatform(null)}
                        aria-label={`Collapse ${activeProfile.platform} preview`}
                        title="Collapse preview"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Feed Tab Divider Bar */}
                  <div className={styles.feedBar}>
                    <div className={`mono-accent ${styles.feedTab}`}>
                      {isInstagram ? (
                        <Grid3x3 size={14} />
                      ) : (
                        <PlaySquare size={14} />
                      )}
                      <span>
                        {isInstagram ? "POSTS (LATEST 9)" : "VIDEOS (LATEST 9)"}
                      </span>
                    </div>
                    <a
                      href={activeProfile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mono-accent ${styles.viewFullLink}`}
                    >
                      <span>OPEN_{activeProfile.platform.toUpperCase()}</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>

                  {/* 9-Item Content Grid */}
                  <div className={styles.gridContainer}>
                    {isInstagram ? (
                      <div className={styles.instagramGrid}>
                        {activeProfile.items.slice(0, 9).map((post) => {
                          const { label, Icon } = getPostTypeMeta(post.type);
                          const cover = post.media?.[0];
                          const slideCount = post.media?.length || 1;

                          return (
                            <button
                              key={post.id}
                              type="button"
                              className={styles.igMediaTile}
                              onClick={() => setSelectedPost(post)}
                              aria-label={`Open ${post.title} (${label}, ${post.date})`}
                            >
                              {cover?.kind === "video" ? (
                                <video
                                  src={`${cover.src}#t=${cover.previewTime ?? 0.1}`}
                                  preload="metadata"
                                  muted
                                  playsInline
                                  className={styles.igThumbMedia}
                                />
                              ) : (
                                <img
                                  src={cover?.src}
                                  alt={cover?.alt || post.title}
                                  loading="lazy"
                                  className={styles.igThumbMedia}
                                />
                              )}

                              {/* Top-right Instagram format indicator */}
                              <span
                                className={`mono-accent ${styles.igBadgeOverlay}`}
                              >
                                <Icon size={13} />
                                {slideCount > 1 && <span>{slideCount}</span>}
                              </span>

                              {/* Hover/focus metadata overlay */}
                              <div className={styles.igHoverOverlay}>
                                <span
                                  className={`mono-accent ${styles.igOverlayType}`}
                                >
                                  {label}
                                </span>
                                <h4
                                  className={`serif-header ${styles.igOverlayTitle}`}
                                >
                                  {post.title}
                                </h4>
                                <span
                                  className={`mono-accent ${styles.igOverlayDate}`}
                                >
                                  {post.date}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className={styles.youtubeGrid}>
                        {activeProfile.items.slice(0, 9).map((video) => {
                          const hasFailed = Boolean(failedThumbIds[video.id]);
                          const thumbUrl = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;

                          return (
                            <a
                              key={video.id}
                              href={video.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.ytCard}
                              aria-label={`Watch ${video.title} on YouTube`}
                            >
                              <div className={styles.ytThumbWrapper}>
                                {!hasFailed ? (
                                  <img
                                    src={thumbUrl}
                                    alt={video.title}
                                    className={styles.ytThumb}
                                    loading="lazy"
                                    onError={() => handleThumbError(video.id)}
                                  />
                                ) : (
                                  <div className={styles.ytThumbFallback}>
                                    <Play size={24} />
                                  </div>
                                )}
                                <div
                                  className={styles.ytPlayOverlay}
                                  aria-hidden="true"
                                >
                                  <span className={styles.ytPlayCircle}>
                                    <Play size={16} fill="currentColor" />
                                  </span>
                                </div>
                                <span
                                  className={`mono-accent ${styles.ytDuration}`}
                                >
                                  {video.duration}
                                </span>
                              </div>

                              <div className={styles.ytBody}>
                                <h4
                                  className={`serif-header ${styles.ytTitle}`}
                                >
                                  {video.title}
                                </h4>
                                <div className={`mono-accent ${styles.ytMeta}`}>
                                  <span>{video.views}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{video.date}</span>
                                </div>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {selectedPost && (
        <InstagramPostModal
          key={selectedPost.id}
          post={selectedPost}
          profile={socialProfiles.instagram}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </section>
  );
};

export default Socials;
