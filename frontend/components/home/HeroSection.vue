<template>
  <section class="hero-wrapper">

    <!-- ── Video Background ──────────────────────────────────────── -->
    <div class="hero-bg">
      <video
        ref="videoRef"
        class="hero-video"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
      >
        <source :src="videoSrc" type="video/mp4" />
      </video>

      <!-- Cinematic dark overlay: heavy on left, lighter in center -->
      <div class="hero-overlay" />
    </div>

    <!-- ── Hero Content ───────────────────────────────────────────── -->
    <div class="hero-content">
      <div class="hero-text-block">
        <h1 class="hero-heading">
          Empowering our Students to
          <strong>Learn &amp; Earn</strong>
        </h1>
        <p class="hero-subtext">
          Ambition Guru College fosters innovation, collaboration, and growth, empowering
          students with knowledge and opportunities.
        </p>
        <NuxtLink to="/about" class="hero-btn">Explore More</NuxtLink>
      </div>

      <!-- Double-chevron scroll indicator -->
      <div class="hero-chevron-wrap" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" class="chevron-icon -mt-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </div>

    <!-- ── Program Cards ─────────────────────────────────────────── -->
    <div class="program-cards">
      <NuxtLink
        v-for="program in programs"
        :key="program.title"
        :to="program.to"
        class="program-card"
        :class="program.dark ? 'program-card--dark' : 'program-card--light'"
      >
        <div class="program-card-body">
          <h2 class="program-title">{{ program.title }}</h2>
          <p class="program-sub">{{ program.sub }}</p>
        </div>
        <span class="program-arrow" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </NuxtLink>
    </div>

    <!-- ── Affiliation Bar ───────────────────────────────────────── -->
    <div class="affiliation-bar">
      <p class="affiliation-text">Affiliated to Rajarshi Janak University</p>
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

// Video served directly from /public — avoids bundling a 34MB file
const videoSrc = "/AGVideo.mp4";
const videoRef = ref<HTMLVideoElement | null>(null);

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.play().catch(() => {
      // Autoplay blocked — silently fail
    });
  }
});

const programs = [
  { title: "BSc.CSIT | BCA",  sub: "Information Technology", to: "/programs/it",         dark: false },
  { title: "Management",      sub: "BBAI | MBA",              to: "/programs/management", dark: true  },
];
</script>

<style scoped>
/* ── Wrapper ─────────────────────────────────────────────────────── */
.hero-wrapper {
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100dvh; /* dynamic viewport height — hides mobile browser chrome */
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* ── Video ───────────────────────────────────────────────────────── */
.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
}

/* Cinematic overlay — heavier on left edge, lighter in center */
.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    /* left dark vignette */
    linear-gradient(to right, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.1) 45%, transparent 70%),
    /* top-to-bottom tint */
    linear-gradient(to bottom, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.25) 50%, rgba(0, 0, 0, 0.65) 100%);
}

/* ── Hero Content ────────────────────────────────────────────────── */
.hero-content {
  position: relative;
  z-index: 1;
  flex: 1;                   /* grows to fill all remaining space above bottom bar */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 24px 24px;
  text-align: center;
  gap: 32px;
}

/* ── Text Block ──────────────────────────────────────────────────── */
.hero-text-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 700px;
  width: 100%;
}

.hero-heading {
  font-size: clamp(22px, 3.2vw, 44px);
  font-weight: 400;
  line-height: 1.18;
  color: #ffffff;
  margin: 0;
  letter-spacing: -0.3px;
  white-space: nowrap;   /* force single line on desktop */
}

/* Allow wrapping only on small mobile */
@media (max-width: 600px) {
  .hero-heading {
    white-space: normal;
    font-size: clamp(22px, 6vw, 34px);
  }
}

.hero-heading strong {
  font-weight: 700;
}

.hero-subtext {
  font-size: clamp(13px, 1.6vw, 15px);
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.82);
  margin: 0;
  max-width: 520px;
}

/* Explore More — border/outlined button */
.hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 6px;
  padding: 9px 28px;
  border: 1.5px solid rgba(255, 255, 255, 0.65);
  border-radius: 5px;
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  text-decoration: none;
  background: transparent;
  transition: background 0.2s, border-color 0.2s;
  letter-spacing: 0.15px;
}

.hero-btn:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: #ffffff;
}

/* ── Chevron ─────────────────────────────────────────────────────── */
.hero-chevron-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: bounce 2.2s ease-in-out infinite;
}

.chevron-icon {
  width: 26px;
  height: 26px;
  color: rgba(255, 255, 255, 0.7);
  display: block;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(7px); }
}

/* ── Program Cards ───────────────────────────────────────────────── */
.program-cards {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  flex-shrink: 0;  /* never compress — always full height */
}

@media (max-width: 540px) {
  .program-cards {
    grid-template-columns: 1fr;
  }
}

.program-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 32px;
  text-decoration: none;
  gap: 16px;
  transition: filter 0.2s ease;
}

.program-card:hover {
  filter: brightness(1.07);
}

.program-card--light {
  background-color: #cdd6f0;
  color: #111827;
}

.program-card--dark {
  background-color: #252e4a;
  color: #ffffff;
}

.program-card-body {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.program-title {
  font-size: clamp(18px, 2.5vw, 24px);
  font-weight: 600;
  margin: 0;
  line-height: 1.2;
  color: inherit;
}

.program-sub {
  font-size: 13px;
  margin: 0;
  color: inherit;
  opacity: 0.72;
}

.program-arrow {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  opacity: 0.75;
}

/* ── Affiliation Bar ─────────────────────────────────────────────── */
.affiliation-bar {
  position: relative;
  z-index: 1;
  background-color: #181e2e;
  padding: 13px 24px;
  text-align: center;
  flex-shrink: 0; /* never compress */
}

.affiliation-text {
  margin: 0;
  font-size: 13.5px;
  font-weight: 500;
  color: #ffffff;
  letter-spacing: 0.2px;
}
</style>