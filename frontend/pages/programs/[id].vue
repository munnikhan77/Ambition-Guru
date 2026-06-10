<template>
  <div class="bg-white min-h-screen overflow-hidden animate-fade-in" v-if="courseData">
    <!-- Section 1: Compact Navy Hero -->
    <CourseHero 
      :titlePrefix="courseData.hero.titlePrefix"
      :titleHighlight="courseData.hero.titleHighlight"
      :titleSuffix="courseData.hero.titleSuffix"
      :description="courseData.hero.description"
      :imageSrc="courseData.hero.imageSrc"
    />

    <!-- Section 2: Overview (Image Left, Copywriting Right) -->
    <CourseWhySectionLeft 
      :title="courseData.overview.title"
      :paragraphs="courseData.overview.paragraphs"
      :image="courseData.overview.image"
    />

    <!-- Section 3: Why Course In Nepal (Copywriting Left, Image Right) -->
    <CourseWhySectionRight 
      :title="courseData.why.title"
      :paragraphs="courseData.why.paragraphs"
      :image="courseData.why.image"
    />

    <!-- Section 4: Tabular Specifications Details -->
    <CourseSpecsSection :program-slug="slug" />
  </div>
  <div v-else class="min-h-screen bg-[#fafbfc] flex items-center justify-center">
    <div class="text-center py-12">
      <div class="w-10 h-10 border-4 border-[#0088ff] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p class="text-gray-400 font-semibold tracking-wide">Loading Course Details...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useHead } from "#imports";
import CourseHero from "~/components/programs/CourseHero.vue";
import CourseWhySectionLeft from "~/components/programs/CourseWhySectionLeft.vue";
import CourseWhySectionRight from "~/components/programs/CourseWhySectionRight.vue";
import CourseSpecsSection from "~/components/programs/CourseSpecsSection.vue";
import lifeImageOne from "~/assets/img/AG.png";
import lifeImageTwo from "~/assets/img/AGimage.png";
import lifeImageThree from "assets/img/image1Ag.jpeg";
import lifeImageFour from "~/assets/img/AG1.png";

const route = useRoute();

// Normalize slug matching for routing robustness
const slug = computed(() => {
  const raw = (route.params.id as string || "bsc-csit").toLowerCase();
  if (raw.includes("csit")) return "bsc-csit";
  if (raw.includes("bca")) return "bca";
  if (raw.includes("bba")) return "bba";
  if (raw.includes("mba")) return "mba";
  return raw;
});

// Data store containing exact mockup copywriting and layout images
const coursesMap: Record<string, any> = {
  "bsc-csit": {
    hero: {
      titlePrefix: "BSc Computer Science",
      titleHighlight: "& Information Technology",
      titleSuffix: "",
      description: "Bachelors · 4 Years · Affiliated with Rajarshi Janak University",
      imageSrc: "/BSc Computer Science & Information Technology - Girl Image.png"
    },
    overview: {
      title: "Why B.Sc.CSIT Course in Nepal?",
      paragraphs: [
        "The B.Sc.CSIT program (Bachelor of Science in Computer Science and Information Technology) is an extensive four-year undergraduate course offered by Ambition Guru College, in affiliation with Rajarshi Janak University (RJU), Nepal. Spanning eight semesters, this newly introduced program is meticulously designed to provide students with in-depth knowledge across key IT disciplines, including Networking, Artificial Intelligence, Database Management, Software Development, Programming, and Data Structures & Algorithms.",
        "Though newly launched, Ambition Guru College is committed to fostering a learning environment that balances theoretical education with practical experience, equipping students for the rapidly evolving IT industry. With a team of dedicated educators, the college ensures that students receive personalized attention to help them build a strong foundation for a successful career in technology.",
        "This year marks the exciting debut of Ambition Guru College's B.Sc.CSIT program is designed to deliver exceptional IT education. Although new, the college is dedicated to offering a robust learning experience that merges theory with practical application, preparing graduates for the industry. As Nepal's IT sector expands, Ambition Guru College aims to stand among top institutions by providing innovative education that meets global IT demands, making it an ideal choice for future IT professionals."
      ],
      image: lifeImageOne
    },
    why: {
      title: "Why B.Sc.CSIT Course in Nepal?",
      paragraphs: [
        "The B.Sc.CSIT program in Nepal is designed for students who have completed their +2 levels or A-levels who has a strong background in science and mathematics and who want to pursue a career in the IT field. This four-year program covers key areas such as Networking, Artificial Intelligence, Software Development, Database Management, and Programming, offering a comprehensive foundation in computing and information technology. The curriculum provides a balance of theoretical knowledge and hands-on experience, ensuring students are well-prepared for the rapidly evolving IT Industry.",
        "Graduates of B.Sc.CSIT can pursue various career paths, including software development, network administration, system analysis, and roles in AI research and data science. The growing demand for IT professionals in Nepal and globally offers a wealth of opportunities for skilled graduates. B.Sc.CSIT program is a well-rounded and strategic choice for students seeking a future in IT. It provides the necessary skills and knowledge to excel in diverse roles within the tech industry."
      ],
      image: lifeImageTwo
    }
  },
  "bca": {
    hero: {
      titlePrefix: "Bachelor of",
      titleHighlight: "Computer Applications",
      titleSuffix: "",
      description: "Bachelors · 4 Years · Affiliated with Rajarshi Janak University",
      imageSrc: "/BSc Computer Science & Information Technology - Girl Image.png"
    },
    overview: {
      title: "Why BCA Course in Nepal?",
      paragraphs: [
        "The Bachelor in Computer Application (BCA) is a prestigious four-year undergraduate program offered by Rajarshi Janak University. This degree is tailored for those aspiring to excel in the dynamic field of computer application and information technology.",
        "The BCA program delivers in-depth knowledge and practical skills in computer applications and programming, preparing students for prominent roles in the IT industry. Through rigorous coursework and hands-on projects, including internships, graduates gain the expertise needed to thrive as software developers, programmers, and IT professionals. This program is designed to foster the next generation of technology leaders, ready to tackle the evolving challenges of the digital world."
      ],
      image: lifeImageThree
    },
    why: {
      title: "Why BCA Course in Nepal?",
      paragraphs: [
        "BCA degree in Nepal provides a robust IT foundation and unlocks a wide range of career opportunities in a rapidly growing sector. The booming IT industry creates high demand for professionals in fields like web development, cyber security, and cloud computing, offering promising job prospects and rewarding careers."
      ],
      image: lifeImageFour
    }
  },
  "bba": {
    hero: {
      titlePrefix: "Bachelor of",
      titleHighlight: "Business Administration",
      titleSuffix: "",
      description: "Bachelors · 4 Years · Affiliated with Rajarshi Janak University",
      imageSrc: "/BSc Computer Science & Information Technology - Girl Image.png"
    },
    overview: {
      title: "Why BBA Course in Nepal?",
      paragraphs: [
        "Our BBA program is a comprehensive 4-year, 8-semester course carefully designed to provide students with a solid foundation in core business principles, effective management practices, and innovative entrepreneurial thinking. Throughout the program, students gain a deep understanding of essential subjects such as marketing, finance, human resources, operations, and strategic management, combined with practical skills that enable them to analyze real-world business challenges.",
        "This program prepares graduates not only for entry-level leadership roles across a wide range of industries but also equips them with the knowledge and critical thinking abilities necessary for pursuing advanced academic opportunities, including MBA programs and specialized certifications."
      ],
      image: lifeImageTwo
    },
    why: {
      title: "Why Choose a BBA Course in Nepal?",
      paragraphs: [
        "Nepal is experiencing rapid economic growth and an evolving business landscape, the growth of IT and tech is rapid in every field making it an exciting place to study business administration. Pursuing a BBA in Nepal offers students the unique opportunity to learn business fundamentals while understanding the local market dynamics and cultural context. This localized knowledge is invaluable for those who want to contribute to Nepal's growing industries. The BBA program fulfills the need of integrating global business trends and digital innovation, preparing graduates to compete both locally and internationally. With access to experienced faculty and expanding internship and networking opportunities, studying BBA provides a practical, effective pathway to launching a successful career in business management."
      ],
      image: lifeImageThree
    }
  },
  "mba": {
    hero: {
      titlePrefix: "Master of",
      titleHighlight: "Business Administration",
      titleSuffix: "",
      description: "Masters · 2 Years · Affiliated with Rajarshi Janak University",
      imageSrc: "/BSc Computer Science & Information Technology - Girl Image.png"
    },
    overview: {
      title: "Why MBA Course in Nepal?",
      paragraphs: [
        "Our MBA program is a rigorous 2-year, 4-semester course designed to cultivate strategic thinkers and effective leaders ready to excel in today's fast-paced, tech-driven business environment. The curriculum combines advanced business knowledge with practical skills, focusing on areas such as leadership, innovation, financial management, marketing strategy, and organizational behavior.",
        "Throughout the program, students engage with real-world case studies, collaborative projects, and experiential learning opportunities that enhance critical problem-solving and decision-making abilities. Special emphasis is placed on understanding the impact of emerging technologies, digital transformation, and globalization on modern business practices."
      ],
      image: lifeImageFour
    },
    why: {
      title: "Why Choose an MBA Course in Nepal?",
      paragraphs: [
        "Pursuing an MBA is a powerful step for anyone looking to advance their career and become a confident business leader. An MBA program provides a comprehensive understanding of key business disciplines such as finance, marketing, strategy, and operations, while also developing essential leadership and managerial skills.",
        "In today's competitive and rapidly changing business world, an MBA equips you with the ability to think strategically, solve complex problems, and adapt to evolving market trends. It opens doors to diverse career opportunities across industries, from corporate management to entrepreneurship and as a consultant. Moreover, an MBA expands your professional network by connecting you with experienced faculty, industry experts, and peers from varied backgrounds."
      ],
      image: lifeImageOne
    }
  }
};

const courseData = computed(() => {
  return coursesMap[slug.value] || null;
});

useHead({
  title: computed(() => {
    return courseData.value
      ? `${courseData.value.hero.title} | Ambition Guru College`
      : "Course Details | Ambition Guru College";
  }),
  meta: [
    {
      name: "description",
      content: "Explore premium higher-education course details, career opportunities, and curriculum syllabi at Ambition Guru College."
    }
  ]
});
</script>
