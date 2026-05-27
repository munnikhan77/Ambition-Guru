<template>
  <LatestNews 
    titlePrefix="Latest" 
    titleHighlight="News & Events" 
    :newsItems="newsData" 
    :showbutton="true"

  />
</template>

<script setup lang="ts">
import LatestNews from "./LatestNews.vue";
import eventOneImage from "~/assets/img/event1.png";
import eventTwoImage from "~/assets/img/event2.png";
import eventThreeImage from "~/assets/img/event3.png";

const newsData = [
  {
    title: "A Recap of the Ambition Guru College Futsal Final",
    date: "Apr 12, 2026, 4:13 PM",
    shares: "1K shares",
    excerpt: "The court was a blur of movement, the sidelines were a roar of sound, and the atmosphere was nothing short of electric. The Ambition Guru College Inter-College Futsal Final delivered everything we hoped for and then some.",
    image: eventTwoImage
  },
  {
    title: "Ambition Guru College Celebrates Two University Toppers in BCA and B.Sc. CSIT Programs",
    date: "Feb 10, 2026, 10:02 AM",
    shares: "1K shares",
    excerpt: "Ambition Guru College proudly celebrates a remarkable academic milestone as two of our students have emerged as University Toppers in the BCA and B.Sc. CSIT programs. This outstanding achievement reflects the culture of excellence, discipline, and result-driven learning that defines our institution.",
    image: eventThreeImage
  },
  {
    title: "2 Year MBA Program in Kathmandu | Ambition Guru College",
    date: "Feb 10, 2026, 11:06 AM",
    shares: "1K shares",
    excerpt: "Looking for a top MBA college in Kathmandu to advance your career? Ambition Guru College offers a 2 Year MBA Program in Nepal designed to develop industry-ready business leaders with global exposure and practical skills.",
    image: eventOneImage
  },
    {
    title: "2 Year MBA Program in Kathmandu | Ambition Guru College",
    date: "Feb 10, 2026, 11:06 AM",
    shares: "1K shares",
    excerpt: "Looking for a top MBA college in Kathmandu to advance your career? Ambition Guru College offers a 2 Year MBA Program in Nepal designed to develop industry-ready business leaders with global exposure and practical skills.",
    image: eventOneImage
  },
    {
    title: "2 Year MBA Program in Kathmandu | Ambition Guru College",
    date: "Feb 10, 2026, 11:06 AM",
    shares: "1K shares",
    excerpt: "Looking for a top MBA college in Kathmandu to advance your career? Ambition Guru College offers a 2 Year MBA Program in Nepal designed to develop industry-ready business leaders with global exposure and practical skills.",
    image: eventOneImage
  }
];
</script>
