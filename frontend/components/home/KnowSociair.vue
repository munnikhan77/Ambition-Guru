<template>
  <div>
    <!-- <ImageWithContent
      layout="reverse"
      title="Get To Know"
      highlight="Sociair"
      description=" Sociair is more than just a CRM — it’s a complete business operating
            system. From customer engagement and communication to e-commerce and
            analytics, we bring everything together in one intelligent,
            intuitive platform."
      description2=" Our mission is simple: to empower growing businesses with the tools
            they need to work smarter, move faster, and scale seamlessly."
      type="video"
      imageClass="w-[600px] h-[400px] rounded-[20px] object-cover h-"
      :videoSrc="GetToKnow"
      :playIcon="play_video"
      imageAlt="what we are image"
      buttonLabel="Learn More"
      buttonTo="/"

      textWrapperClass="ml-20 grid grid-cols-1 lg:grid-cols-2"
    /> -->

    <ImageWithContent
      layout="reverse"
      title="Get To Know"
      highlight="Sociair"
      description=" Sociair is more than just a CRM — it’s a complete business operating
            system. From customer engagement and communication to e-commerce and
            analytics, we bring everything together in one intelligent,
            intuitive platform."
      description2=" Our mission is simple: to empower growing businesses with the tools
            they need to work smarter, move faster, and scale seamlessly."
      type="image"
      imageClass="w-full h-auto rounded-[20px] object-cover"
      :imageSrc="GetToKnowImage"
      imageAlt="what we are image"
      buttonLabel="Learn More"
      buttonTo="/about"

      textWrapperClass="ml-20 grid grid-cols-1 lg:grid-cols-2"
    />
  </div>
</template>

<script setup lang="ts">
// import GetToKnow from "/assets/videos/testvideo.mp4"; 
// import play_video from "@/assets/svgs/play_video.svg";
import GetToKnowImage from "/assets/img/get-to-know.jpg"; 

</script>
