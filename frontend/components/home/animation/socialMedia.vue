<template>
  <div
    class="gap-0 relative stacking-cards-container"
    style="
      background: linear-gradient(
        8.8deg,
        #fbfcfe -5.41%,
        #fbfcfe -0.47%,
        rgba(253, 242, 251, 0.5) 52.08%,
        rgba(254, 248, 243, 0.5) 64.74%,
        rgba(222, 234, 251, 0.5) 93.93%
      );
    "
  >
    <ul id="stacking-cards" class="stacking-cards-list">
      <li class="stacking-card">
        <div class="card-content">
          <ImageWithContent
            title="Post To All Your "
            highlight="Social Media"
            titleSuffix="In One Go"
            description="Connect all your social media accounts and manage posts, and sell from one clean interface."
            Class="grid grid-cols-1 lg:grid-cols-2 items-center pt-20 pb-15 !font-bold gap-20"
            size="m"
            type="image"
            titleClass=""
            imageClass=" mx-auto"
            :imageSrc="socialMedia"
            imageAlt="Sociair Call Page Module"
          />
        </div>
      </li>

      <li class="stacking-card">
        <div class="card-content">
          <ImageWithContent
            title="All Your"
            highlight="Customer"
            titleSuffix="Messages In One Place"
            description="Handle all your Facebook, Instagram, WhatsApp, and TikTok customers from one place without missing a single message."
            Class="grid grid-cols-1 lg:grid-cols-2 items-center pt-20 pb-15 !font-bold gap-20"
            size="m"
            type="image"
            titleClass=""
            imageClass=" mx-auto"
            :imageSrc="customer"
            imageAlt="Sociair Call Page Module"
          />
        </div>
      </li>

      <li class="stacking-card">
        <div class="card-content">
          <ImageWithContent
            title="Still Tracking"
            highlight="Payments"
            titleSuffix="And"
            highlightSuffix="Deliveries"
            titleSuffix2="Manually?"
            description="Track your delivery and payment status from Sociair with a single click, no need for third party apps for delivery and payment."
            Class="grid grid-cols-1 lg:grid-cols-2 items-center pt-20 pb-15 !font-bold gap-20"
            size="m"
            type="image"
            titleClass=""
            imageClass=" mx-auto"
            :imageSrc="payment"
            imageAlt="Sociair Call Page Module"
          />
        </div>
      </li>

      <li class="stacking-card">
        <div class="card-content">
          <ImageWithContent
            title="Build Your"
            highlight="Dream Website"
            titleSuffix="In Minutes"
            description="The website builder lets you easily create and customize professional websites to showcase your brand and capture leads, all in one place."
            Class="grid grid-cols-1 lg:grid-cols-2 items-center pt-20 pb-15 !font-bold gap-20"
            size="m"
            type="image"
            titleClass=""
            imageClass=" mx-auto"
            :imageSrc="dreamWebsite"
            imageAlt="Sociair Call Page Module"
          />
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import socialMedia from "assets/svgs/socialMedia.svg";
import customer from "assets/svgs/customer.svg";
import payment from "assets/svgs/payment.svg";
import dreamWebsite from "assets/svgs/dreamWebsite.svg";
// import ClientsCarousel from "../ClientsCarousel.vue";
</script>

<style lang="scss" scoped>
:root {
  --card-height: 80vh;
  --card-margin: 2rem;
  --card-top-offset: 2rem;
  --numcards: 4;
  --header-height: 80px; /* Set this to your actual header height */
}

// .stacking-cards-container {
//   padding-bottom: 8vh;
// }

.stacking-cards-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: repeat(var(--numcards), var(--card-height));
  gap: var(--card-margin);
  padding-bottom: calc(var(--numcards) * var(--card-top-offset));
  margin-bottom: var(--card-margin);
}

#card-1 {
  --index: 1;
}

#card-2 {
  --index: 2;
}

#card-3 {
  --index: 3;
}

#card-4 {
  --index: 4;
}

.stacking-card {
  position: sticky;
  top: var(
    --header-height,
    80px
  ); /* Adjust this value to match your header height */
  padding-top: calc(var(--index) * var(--card-top-offset));
}

.card-content {
  height: 100%;
  background: linear-gradient(
        8.8deg,
        #fbfcfe -5.41%,
        #fbfcfe -0.47%,
        rgba(253, 242, 251, 0.5) 52.08%,
        rgba(254, 248, 243, 0.5) 64.74%,
        rgba(222, 234, 251, 0.5) 93.93%
      );
  backdrop-filter: blur(15px);
  /* border-radius: 1.8rem; */
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.25);
  /* box-shadow: 0 8px 20px rgba(0, 0, 0, 0.07); */
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* .card-content:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.12);
} */

/* Scroll-driven animation for modern browsers */
@supports (animation-timeline: scroll()) {
  @scroll-timeline cards-scroll {
    source: auto;
    axis: block;
  }

  .stacking-card {
    --index0: calc(var(--index) - 1);
    --reverse-index: calc(var(--numcards) - var(--index0));
    --reverse-index0: calc(var(--reverse-index) - 1);
  }

  .card-content {
    transform-origin: 50% 0%;
    will-change: transform;
    animation: card-scale linear forwards;
    animation-timeline: scroll(root);
    animation-range: calc(var(--index0) * 25vh) calc((var(--index0) + 1) * 25vh);
  }

  @keyframes card-scale {
    0% {
      transform: scale(1) translateY(0);
    }
    100% {
      transform: scale(calc(0.95 - (0.05 * var(--reverse-index0))))
        translateY(calc(-10px * var(--reverse-index0)));
    }
  }
}

/* Fallback for browsers without scroll-timeline support */
@supports not (animation-timeline: scroll()) {
  .stacking-card {
    transition: transform 0.3s ease;
  }

  .stacking-card:not(:first-child) {
    margin-top: -10vh;
  }

  .stacking-card:nth-child(2) .card-content {
    transform: scale(0.98) translateY(-5px);
  }

  .stacking-card:nth-child(3) .card-content {
    transform: scale(0.96) translateY(-10px);
  }

  .stacking-card:nth-child(4) .card-content {
    transform: scale(0.94) translateY(-15px);
  }
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  :root {
    --card-height: 90vh;
    --card-top-offset: 1.5rem;
  }
}

@media (max-width: 768px) {
  :root {
    --card-height: 100vh;
    --card-top-offset: 1rem;
    --card-margin: 1rem;
  }

  .card-content {
    border-radius: 1rem;
  }
}


@media (max-width: 768px) {
  .stacking-cards-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem; /* normal spacing instead of stacking */
    grid-template-rows: unset; /* remove forced stacking heights */
    padding-bottom: 0;
    margin-bottom: 0;
  }

  .stacking-card {
    position: static !important; /* remove sticky */
    padding-top: 0 !important;
  }

  .card-content {
    transform: none !important; /* remove scale/translate */
    animation: none !important;
    border-radius: 1rem;
  }
}
</style>
