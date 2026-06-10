<template>
  <LifeAtCollege 
    titlePrefix="Life at" 
    titleHighlight="Ambition Guru College" 
    :imageSets="collegeImageSets" 
  />
</template>

<script setup lang="ts">
import LifeAtCollege from "./LifeAtCollege.vue";
import lifeImageOne from "assets/img/AG.png";
import lifeImageTwo from "assets/img/AGimage.png";
import lifeImageThree from "assets/img/image1Ag.jpeg";
import lifeImageFour from "assets/img/AG1.png";





const collegeImageSets = [
  // Set 1
  [
    {
      url: lifeImageOne,
      alt: "Student working on laptop in classroom"
    },
    {
      url: lifeImageTwo,
      alt: "Two students sitting on lawn studying"
    },
    {
      url: lifeImageThree,
      alt: "Students discussing in library"
    },
    {
      url: lifeImageFour,
      alt: "Student portrait backdrop"
    }
  ],
  // Set 2
  [
    {
      url: lifeImageThree,
      alt: "Students coding in a tech workshop"
    },
    {
      url: lifeImageTwo,
      alt: "Diverse students posing on campus"
    },
    {
      url: lifeImageOne,
      alt: "Team collaboration on project"
    },
    {
      url: lifeImageFour,
      alt: "Student holding graduation cap"
    }
  ],
  // Set 3
  [
    {
      url: lifeImageThree,
      alt: "Students coding in a tech workshop"
    },
    {
      url: lifeImageTwo,
      alt: "Diverse students posing on campus"
    },
    {
      url: lifeImageOne,
      alt: "Team collaboration on project"
    },
    {
      url: lifeImageFour,
      alt: "Student holding graduation cap"
    }
  ]
];
</script>
