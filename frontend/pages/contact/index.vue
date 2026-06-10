<template>
  <div class="bg-white min-h-screen overflow-hidden">
    <!-- Component 1: Contact Hero Section -->
    <ContactHero />

    <!-- Component 2: Contact Info Cards -->
    <ContactCards />

    <!-- Component 3: Contact Details & Inquiry Form -->
    <ContactFormSection />

    <!-- Component 4: Full-Bleed Interactive Map -->
    <ContactMap />
  </div>
</template>

<script setup lang="ts">
import ContactHero from "~/components/contact/ContactHero.vue";
import ContactCards from "~/components/contact/ContactCards.vue";
import ContactFormSection from "~/components/contact/ContactFormSection.vue";
import ContactMap from "~/components/contact/ContactMap.vue";

useHead({
  title: "Contact Us | Ambition Guru College",
  meta: [
    {
      name: "description",
      content: "Have questions? Contact the Ambition Guru College team today. Reach us by phone, email, or visit our Putalisadak campus in Kathmandu."
    }
  ]
});
</script>
