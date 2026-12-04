// src/components/sections/Socials/Socials.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Film,
  Layers,
  Image as ImageIcon,
  Play,
  Grid3x3,
  PlaySquare,
  UserPlus,
  Bell,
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
  const [activePlatform, setActivePlatform] = useState("instagram");
  const [selectedPost, setSelectedPost] = useState(null);
  const [failedThumbIds, setFailedThumbIds] = useState({});

  const activeProfile = socialProfiles[activePlatform];
  const isInstagram = activeProfile.id === "instagram";

  const handleThumbError = (id) => {
    setFailedThumbIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className={styles.socialsSection} id="socials" aria-label="Socials">
      <div className={styles.socialsContainer}>
        <div className={styles.socialsCard}>
          {/* Compact Slidable 2-Way Segmented Toggle (No logos, permanently visible panel below) */}
          <div
            className={styles.toggleTrack}
            role="tablist"
            aria-label="Social media platforms"
          >
            <motion.div
              className={`${styles.toggleSlider} ${!isInstagram ? styles.toggleSliderYoutube : ""}`}
              initial={false}
              animate={{ x: isInstagram ? "0%" : "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              aria-hidden="true"
            />

            <button
              type="button"
              role="tab"
              aria-selected={isInstagram}
              aria-controls="socials-panel"
              className={`${styles.toggleOption} ${isInstagram ? styles.toggleOptionActive : ""}`}
              onClick={() => setActivePlatform("instagram")}
            >
              <span className={`mono-accent ${styles.toggleLabel}`}>INSTAGRAM</span>
              <span className={styles.toggleHandle}>@prof.quetzal</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={!isInstagram}
              aria-controls="socials-panel"
              className={`${styles.toggleOption} ${!isInstagram ? styles.toggleOptionActive : ""}`}
              onClick={() => setActivePlatform("youtube")}
            >
              <span className={`mono-accent ${styles.toggleLabel}`}>YOUTUBE</span>
              <span className={styles.toggleHandle}>@Dr.Huitzil</span>
            </button>
          </div>

          {/* Permanently Visible Profile & 9-Item Grid */}
          <motion.div
            id="socials-panel"
            role="tabpanel"
            key={activeProfile.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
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
                        <span className={styles.statValue}>{stat.value}</span>
                        <span className={`mono-accent ${styles.statLabel}`}>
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
                  {isInstagram ? <UserPlus size={15} /> : <Bell size={15} />}
                  <span>{activeProfile.ctaLabel}</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* Feed Tab Divider Bar */}
            <div className={styles.feedBar}>
              <div className={`mono-accent ${styles.feedTab}`}>
                {isInstagram ? <Grid3x3 size={14} /> : <PlaySquare size={14} />}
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
                        <span className={`mono-accent ${styles.igBadgeOverlay}`}>
                          <Icon size={13} />
                          {slideCount > 1 && <span>{slideCount}</span>}
                        </span>

                        {/* Hover/focus metadata overlay */}
                        <div className={styles.igHoverOverlay}>
                          <span className={`mono-accent ${styles.igOverlayType}`}>
                            {label}
                          </span>
                          <h4 className={`serif-header ${styles.igOverlayTitle}`}>
                            {post.title}
                          </h4>
                          <span className={`mono-accent ${styles.igOverlayDate}`}>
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
                          <div className={styles.ytPlayOverlay} aria-hidden="true">
                            <span className={styles.ytPlayCircle}>
                              <Play size={16} fill="currentColor" />
                            </span>
                          </div>
                          <span className={`mono-accent ${styles.ytDuration}`}>
                            {video.duration}
                          </span>
                        </div>

                        <div className={styles.ytBody}>
                          <h4 className={`serif-header ${styles.ytTitle}`}>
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
          </motion.div>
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
