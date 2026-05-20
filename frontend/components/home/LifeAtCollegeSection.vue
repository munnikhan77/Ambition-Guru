<template>
  <LifeAtCollege 
    titlePrefix="Life at" 
    titleHighlight="Ambition Guru College" 
    :imageSets="collegeImageSets" 
  />
</template>

<script setup lang="ts">
import LifeAtCollege from "./LifeAtCollege.vue";

const collegeImageSets = [
  // Set 1
  [
    {
      url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
      alt: "Student working on laptop in classroom"
    },
    {
      url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80",
      alt: "Two students sitting on lawn studying"
    },
    {
      url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
      alt: "Students discussing in library"
    },
    {
      url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80",
      alt: "Student portrait backdrop"
    }
  ],
  // Set 2
  [
    {
      url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
      alt: "Students coding in a tech workshop"
    },
    {
      url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80",
      alt: "Diverse students posing on campus"
    },
    {
      url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80",
      alt: "Team collaboration on project"
    },
    {
      url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80",
      alt: "Student holding graduation cap"
    }
  ],
  // Set 3
  [
    {
      url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
      alt: "Pair programming in classroom"
    },
    {
      url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80",
      alt: "Students attending university lecture"
    },
    {
      url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
      alt: "Female engineering student smiling"
    },
    {
      url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
      alt: "Graduating student looking forward"
    }
  ]
];
</script>
