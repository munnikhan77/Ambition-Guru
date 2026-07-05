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
import lifeImageFive from "/public/3.png";
import lifeImageSix from "/public/7.png";
import lifeImageSeven from "/public/19.jpg";
import lifeImageEight from "/public/12.jpg";
import lifeImageNine from "/public/22.jpg";
import lifeImageTen from "/public/18.jpg";
import lifeImageEleven from "/public/8.jpg";
import lifeImageTwelve from "/public/5.jpg";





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
      url: lifeImageFive,
      alt: "Students coding in a tech workshop"
    },
    {
      url: lifeImageSix,
      alt: "Diverse students posing on campus"
    },
    {
      url: lifeImageSeven,
      alt: "Team collaboration on project"
    },
    {
      url: lifeImageEight,
      alt: "Student holding graduation cap"
    }
  ],
  // Set 3
  [
    {
      url: lifeImageNine,
      alt: "Students coding in a tech workshop"
    },
    {
      url: lifeImageTen,
      alt: "Diverse students posing on campus"
    },
    {
      url: lifeImageEleven,
      alt: "Team collaboration on project"
    },
    {
      url: lifeImageTwelve,
      alt: "Student holding graduation cap"
    }
  ]
];
</script>
