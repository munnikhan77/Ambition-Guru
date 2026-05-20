<template>
  <CourseSpecs :items="courseSpecs" />
</template>

<script setup lang="ts">
import { computed, h } from "vue";
import CourseSpecs from "./CourseSpecs.vue";

// Define solid svg component wrappers
const BookIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("path", { d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20M4 19.5V3A2.5 2.5 0 0 1 6.5 0.5H20v16.5H6.5a2.5 2.5 0 0 0-2.5 2.5z" })
]);

const AbbrIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("circle", { cx: 12, cy: 12, r: 10 }),
  h("path", { d: "M12 8l4 4-4 4M8 12h8" })
]);

const SchoolIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("path", { d: "M22 10v6M2 10l10-5 10 5-10 5z" }),
  h("path", { d: "M6 12v5c3 3 9 3 12 0v-5" })
]);

const FlagIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" }),
  h("line", { x1: 4, y1: 22, x2: 4, y2: 15 })
]);

const ClockIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("circle", { cx: 12, cy: 12, r: 10 }),
  h("polyline", { points: "12 6 12 12 16 14" })
]);

const MonitorIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("rect", { x: 2, y: 3, width: 20, height: 14, rx: 2, ry: 2 }),
  h("line", { x1: 8, y1: 21, x2: 16, y2: 21 }),
  h("line", { x1: 12, y1: 17, x2: 12, y2: 21 })
]);

const SettingsIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("circle", { cx: 12, cy: 12, r: 3 }),
  h("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" })
]);

const BriefcaseIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("rect", { x: 2, y: 7, width: 20, height: 14, rx: 2, ry: 2 }),
  h("path", { d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" })
]);

const UsersIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
  h("circle", { cx: 9, cy: 7, r: 4 }),
  h("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
  h("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
]);

const BuildingIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("rect", { x: 4, y: 2, width: 16, height: 20, rx: 2, ry: 2 }),
  h("line", { x1: 9, y1: 22, x2: 9, y2: 16 }),
  h("line", { x1: 15, y1: 22, x2: 15, y2: 16 }),
  h("line", { x1: 9, y1: 16, x2: 15, y2: 16 }),
  h("path", { d: "M8 6h8M8 10h8M8 14h8" })
]);

const props = withDefaults(
  defineProps<{
    programSlug?: string;
  }>(),
  {
    programSlug: "bsc-csit"
  }
);

const courseSpecs = computed(() => {
  const slug = props.programSlug.toLowerCase();
  
  if (slug.includes("bca")) {
    return [
      { icon: BookIcon, label: "Course Title", value: "Bachelor of Computer Application" },
      { icon: AbbrIcon, label: "Abbreviation", value: "BCA" },
      { icon: SchoolIcon, label: "University", value: "Tribhuvan University" },
      { icon: FlagIcon, label: "Degree Level", value: "Bachelors" },
      { icon: ClockIcon, label: "Duration", value: "4 years (8 semesters)" },
      { icon: MonitorIcon, label: "Field", value: "Information Technology & Applications" },
      { icon: SettingsIcon, label: "Skills Gained", value: "Software Development, Web Design, System Management, Java Programming" },
      { icon: BriefcaseIcon, label: "Career Opportunities", value: "Software Engineer, Web Developer, System Administrator, Network Engineer" },
      { icon: UsersIcon, label: "Learning Approach", value: "Lectures, Group Discussions, Practical Labs, Major Projects" },
      { icon: BuildingIcon, label: "Industry Demand", value: "IT Services, Web Solutions, Mobile App Development, E-commerce Platforms" }
    ];
  }
  
  if (slug.includes("bba")) {
    return [
      { icon: BookIcon, label: "Course Title", value: "Bachelor of Business Administration" },
      { icon: AbbrIcon, label: "Abbreviation", value: "BBA" },
      { icon: SchoolIcon, label: "University", value: "Tribhuvan University" },
      { icon: FlagIcon, label: "Degree Level", value: "Bachelors" },
      { icon: ClockIcon, label: "Duration", value: "4 years (8 semesters)" },
      { icon: MonitorIcon, label: "Field", value: "Business & Management" },
      { icon: SettingsIcon, label: "Skills Gained", value: "Leadership, Financial Planning, Marketing Strategy, Communication" },
      { icon: BriefcaseIcon, label: "Career Opportunities", value: "Marketing Manager, Human Resource Specialist, Financial Analyst, Consultant" },
      { icon: UsersIcon, label: "Learning Approach", value: "Case Studies, Internships, Business Simulation, Presentation" },
      { icon: BuildingIcon, label: "Industry Demand", value: "Banking, Corporate Management, Startups, Financial Consulting" }
    ];
  }

  if (slug.includes("mba")) {
    return [
      { icon: BookIcon, label: "Course Title", value: "Master of Business Administration" },
      { icon: AbbrIcon, label: "Abbreviation", value: "MBA" },
      { icon: SchoolIcon, label: "University", value: "Tribhuvan University" },
      { icon: FlagIcon, label: "Degree Level", value: "Masters" },
      { icon: ClockIcon, label: "Duration", value: "2 years (4 semesters)" },
      { icon: MonitorIcon, label: "Field", value: "Advanced Business & Management Studies" },
      { icon: SettingsIcon, label: "Skills Gained", value: "Strategic Thinking, Operations Management, Corporate Valuation, Executive Leadership" },
      { icon: BriefcaseIcon, label: "Career Opportunities", value: "Chief Executive Officer, Brand Director, Investment Banker, Managing Partner" },
      { icon: UsersIcon, label: "Learning Approach", value: "Seminars, Dynamic Workshops, Master Theses, Executive Internships" },
      { icon: BuildingIcon, label: "Industry Demand", value: "Venture Capitals, Multinational Corporates, Elite Consulting Firms" }
    ];
  }

  // Default: BSc CSIT
  return [
    { icon: BookIcon, label: "Course Title", value: "Bachelor of Science in Computer Science and Information Technology" },
    { icon: AbbrIcon, label: "Abbreviation", value: "BSc CSIT" },
    { icon: SchoolIcon, label: "University", value: "Rajarshi Janak University" },
    { icon: FlagIcon, label: "Degree Level", value: "Bachelors" },
    { icon: ClockIcon, label: "Duration", value: "4 years (8 semesters)" },
    { icon: MonitorIcon, label: "Field", value: "Computer Science & Information Technology" },
    { icon: SettingsIcon, label: "Skills Gained", value: "Programming, Web Development, Software Engineering, Database Management, Networking, Cybersecurity" },
    { icon: BriefcaseIcon, label: "Career Opportunities", value: "Software Developer, Web Developer, IT Officer, System Analyst, Network Administrator, Cybersecurity Specialist" },
    { icon: UsersIcon, label: "Learning Approach", value: "Lectures, Lab Sessions, Projects, Internships, Research" },
    { icon: BuildingIcon, label: "Industry Demand", value: "Software Engineering, AI & Machine Learning, Data Science, Cloud Computing, Cybersecurity" }
  ];
});
</script>
