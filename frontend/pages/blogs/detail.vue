<template>
  <div class="bg-[#FBFCFE] min-h-screen">
    <!-- Showcase high-fidelity preview using new BlogDetail component -->
    <BlogDetail 
      :blog="previewBlog" 
      :related-blogs="mockRelatedBlogs"
    />
  </div>
</template>

<script setup lang="ts">
import blog3 from "@/assets/img/blogs/blog3.jpg";
import BlogDetail from "~/components/blogs/BlogDetail.vue";

const previewBlog = {
  id: 0,
  imageSrc: blog3,
  heading: "Say Goodbye to Multiple Tools",
  title: "Say Goodbye to Multiple Tools",
  shortDescription: "Switching between CRMs, marketing tools, and helpdesks? See how Sociair replaces them all with a seamless, all-in-one experience.",
  detail: `
    <p>Businesses today rely on a complex ecosystem of tools—CRM platforms, marketing software, support systems, and analytics dashboards. While each serves a purpose, juggling between them becomes chaotic. That's where Sociair steps in.</p>
    
    <h2>The SaaS Fragmentation Crisis</h2>
    <p>In today’s fast-paced digital world, businesses are becoming increasingly reliant on a variety of tools to manage their operations. From CRMs and helpdesk platforms to social media schedulers and marketing automation systems, the average company now juggles between 5 to 10 different SaaS products every single day. While these tools are each powerful in their own right, managing them all simultaneously can quickly become overwhelming.</p>
    
    <blockquote>
      "Multiple logins, data silos, high subscription costs, and disconnected workflows contribute to a chaotic work environment. Team members lose time switching between tabs, manually syncing data, and trying to stay updated."
    </blockquote>
    
    <h2>A Unified Solution</h2>
    <p>That’s exactly the pain point Sociair is designed to eliminate. Sociair is more than just another software product—it is an integrated platform that brings together everything a business needs into one beautifully unified interface. Whether it’s managing customer relationships, publishing content across social media, handling incoming support tickets, or tracking deals in the pipeline, Sociair centralizes all these activities in a single, clean dashboard.</p>
    
    <h2>Simplicity that Powers Complexity</h2>
    <p>At its core, Sociair was built with one key philosophy: simplicity that powers complexity. The platform includes essential modules such as CRM for tracking leads and customer profiles, a powerful ticketing system for support teams, marketing campaign planners, real-time chat and calling features for internal or external communication, and an analytics dashboard that offers comprehensive reports across all active modules. Every screen, interaction, and animation within Sociair has been designed to reduce clutter, save time, and keep your entire team aligned toward common goals.</p>
  `,
  date: "24 January 2024",
  time: "09:45 AM",
  slug: "say-goodbye-to-multiple-tools",
  readTime: "6 min",
  tags: ["SaaS Integration", "Productivity", "Innovation"]
};

const mockRelatedBlogs = [
  {
    id: 1,
    imageSrc: "/news_futsal.png",
    heading: "A Recap of the Ambition Guru College Futsal Final",
    date: "Apr 12, 2026, 4:13 PM",
    readTime: "5 min",
    shortDescription: "The court was a blur of movement, the sidelines were a roar of sound, and the atmosphere was nothing short of electric.",
    detail: "",
    slug: "futsal-final",
    tags: []
  },
  {
    id: 2,
    imageSrc: "/news_toppers.png",
    heading: "Ambition Guru College Celebrates Two University Toppers in BCA and B.Sc. CSIT Programs",
    date: "Feb 10, 2026, 10:02 AM",
    readTime: "4 min",
    shortDescription: "Ambition Guru College proudly celebrates a remarkable academic milestone as two of our students have emerged as University Toppers.",
    detail: "",
    slug: "university-toppers",
    tags: []
  },
  {
    id: 3,
    imageSrc: "/news_mba.png",
    heading: "2 Year MBA Program in Kathmandu l Ambition Guru College",
    date: "Feb 10, 2026, 11:06 AM",
    readTime: "8 min",
    shortDescription: "Looking for a top MBA college in Kathmandu to advance your career? Ambition Guru College offers a 2 Year MBA Program.",
    detail: "",
    slug: "mba-program",
    tags: []
  }
];

useHead({
  title: "Preview: Say Goodbye to Multiple Tools | Ambition Guru College",
  meta: [
    {
      name: "description",
      content: "See how Sociair replaces CRMs, marketing tools, and helpdesks with a seamless, all-in-one unified dashboard experience."
    }
  ]
});
</script>

