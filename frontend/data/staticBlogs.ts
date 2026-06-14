import eventOneImage from "~/assets/img/event1.png";
import eventTwoImage from "~/assets/img/event2.png";
import eventThreeImage from "~/assets/img/event3.png";

export interface StaticBlogPost {
  id: number;
  imageSrc: string;
  title: string;
  excerpt: string;
  date: string;
  shares: string;
  detail: string;
  slug: string;
  tags: string[];
}

export const staticBlogs: StaticBlogPost[] = [
  {
    id: 1001,
    imageSrc: eventTwoImage,
    title: "A Recap of the Ambition Guru College Futsal Final",
    excerpt:
      "The court was a blur of movement, the sidelines were a roar of sound, and the atmosphere was nothing short of electric.",
    date: "Apr 12, 2026, 4:13 PM",
    shares: "5 min read",
    detail: `
      <p>The Ambition Guru College Inter-College Futsal Final brought together energy, discipline, and teamwork in one unforgettable evening. Students, faculty members, and supporters filled the venue with excitement from the first whistle to the final celebration.</p>
      <p>Both teams played with confidence and commitment, turning every minute into a display of strategy, speed, and sportsmanship. The final was more than a competition. It reflected the college spirit of leadership, resilience, and healthy collaboration.</p>
      <h2>More Than Just a Match</h2>
      <p>The event created a space where students could connect beyond the classroom. From cheering sections to volunteer coordination, the final showcased how extracurricular activities help students develop confidence, communication, and community.</p>
      <p>Ambition Guru College continues to encourage events like this because they help students grow as individuals while building strong bonds across programs and batches.</p>
    `,
    slug: "agc-futsal-final",
    tags: ["Sports", "College Event"],
  },
  {
    id: 1002,
    imageSrc: eventThreeImage,
    title:
      "Ambition Guru College Celebrates Two University Toppers in BCA and B.Sc. CSIT Programs",
    excerpt:
      "Ambition Guru College proudly celebrates a remarkable academic milestone as two students emerged as University Toppers.",
    date: "Feb 10, 2026, 10:02 AM",
    shares: "4 min read",
    detail: `
      <p>Ambition Guru College proudly celebrates the outstanding achievement of two students who secured top university positions in the BCA and B.Sc. CSIT programs. Their results reflect not only personal dedication but also the academic environment the college continues to build.</p>
      <p>This milestone stands as a strong example of what focused mentorship, disciplined study habits, and practical academic guidance can achieve. Faculty members and mentors worked closely with students throughout their journey to support both conceptual clarity and exam preparation.</p>
      <h2>A Culture of Academic Excellence</h2>
      <p>The success of these toppers strengthens the college vision of creating capable graduates who are ready to lead in both academic and professional spaces. Their achievement inspires current and future students to aim higher and remain consistent in their efforts.</p>
      <p>Ambition Guru College remains committed to delivering quality education, strong mentorship, and an environment where excellence is both encouraged and recognized.</p>
    `,
    slug: "university-toppers",
    tags: ["Achievement", "Education"],
  },
  {
    id: 1003,
    imageSrc: eventOneImage,
    title: "2 Year MBA Program in Kathmandu | Ambition Guru College",
    excerpt:
      "Looking for a top MBA college in Kathmandu to advance your career?",
    date: "Feb 10, 2026, 11:06 AM",
    shares: "6 min read",
    detail: `
      <p>The 2 Year MBA Program at Ambition Guru College is designed for students and professionals who want to build strong management foundations while staying connected to real industry practices. The program focuses on leadership, strategic thinking, communication, and decision-making.</p>
      <p>Students gain opportunities to learn through case studies, classroom discussions, presentations, and practical exposure that connect academic knowledge with workplace expectations. The goal is to prepare graduates who can adapt confidently across business environments.</p>
      <h2>Career-Oriented Learning</h2>
      <p>From marketing and finance to entrepreneurship and operations, the curriculum helps students explore multiple management pathways. Combined with mentorship and career guidance, the MBA experience at AGC supports both academic growth and long-term employability.</p>
      <p>For learners seeking a management degree in Kathmandu that values both theory and application, Ambition Guru College offers a balanced and future-ready pathway.</p>
    `,
    slug: "mba-program-kathmandu",
    tags: ["MBA", "Programs"],
  },
  {
    id: 1004,
    imageSrc: eventOneImage,
    title: "Why Students Choose AGC Every Year",
    excerpt:
      "Thousands of students trust AGC for quality education and career opportunities.",
    date: "Jan 05, 2026, 2:30 PM",
    shares: "3 min read",
    detail: `
      <p>Students choose Ambition Guru College for more than just a degree. They choose a learning environment that values growth, mentorship, and practical direction. Every year, AGC continues to attract students who want quality education paired with meaningful career support.</p>
      <p>Strong faculty guidance, student-centered programs, and an active academic culture make the campus experience both disciplined and engaging. The college works to ensure that students are not only prepared for exams, but also ready for professional life.</p>
      <p>That consistent balance between learning, support, and opportunity is what keeps AGC a trusted choice year after year.</p>
    `,
    slug: "why-students-choose-agc",
    tags: ["College"],
  },
  {
    id: 1005,
    imageSrc: eventTwoImage,
    title: "Inside the Annual Tech Fest 2026",
    excerpt:
      "Students showcased innovative projects and creative solutions during the event.",
    date: "Mar 18, 2026, 1:10 PM",
    shares: "5 min read",
    detail: `
      <p>The Annual Tech Fest 2026 at Ambition Guru College highlighted the creativity, technical curiosity, and collaborative energy of students across programs. The event brought together project showcases, demonstrations, and idea-sharing sessions in a lively campus atmosphere.</p>
      <p>Participants presented solutions that reflected practical thinking and emerging technology interests. Visitors had the chance to explore how students approached problem-solving through software, design, and teamwork.</p>
      <h2>Innovation Through Participation</h2>
      <p>Events like Tech Fest encourage students to go beyond classroom assignments and present their work with confidence. They also create a platform for peer learning, constructive feedback, and public presentation skills.</p>
      <p>AGC remains committed to creating such experiences where learning becomes visible, interactive, and inspiring.</p>
    `,
    slug: "annual-tech-fest",
    tags: ["Tech", "Event"],
  },
    {
    id: 1006,
    imageSrc: eventThreeImage,
    title: "AGC's Commitment to Holistic Student Development",
    excerpt:
      "AGC focuses on nurturing well-rounded individuals through academics and extracurriculars.",
    date: "Apr 01, 2026, 9:00 AM",
    shares: "4 min read",
    detail: `
      <p>At Ambition Guru College, we believe that education is not just about academics. Our commitment to holistic student development means that we focus on nurturing well-rounded individuals who are prepared for both professional success and personal growth.</p>
      <p>Through a combination of rigorous academic programs, mentorship, and a wide range of extracurricular activities, we create an environment where students can explore their interests, develop new skills, and build meaningful connections.</p>
      <h2>Beyond the Classroom</h2>
      <p>From sports and cultural events to leadership opportunities and community service, AGC encourages students to engage in activities that foster teamwork, creativity, and social responsibility. We believe that these experiences are essential for developing the confidence and resilience needed to navigate the complexities of the modern world.</p>
      <p>Our holistic approach to education ensures that our graduates are not only academically proficient but also equipped with the skills and mindset to thrive in their careers and contribute positively to society.</p>
    `,
    slug: "holistic-student-development",
    tags: ["Education", "Development"],
    },
    {
    id: 1007,
    imageSrc: eventOneImage,
    title: "The Role of Mentorship at AGC",
    excerpt:
      "Mentorship is a cornerstone of the AGC experience, guiding students towards success.",
    date: "May 15, 2026, 11:30 AM",
    shares: "3 min read",
    detail: `
      <p>Mentorship plays a crucial role in the Ambition Guru College experience. We believe that personalized guidance and support are essential for helping students navigate their academic and career journeys successfully.</p>
      <p>Our mentorship program connects students with experienced faculty members and industry professionals who provide insights, advice, and encouragement. This one-on-one support helps students set goals, overcome challenges, and make informed decisions about their futures.</p>
      <h2>Building Strong Connections</h2>
      <p>Through mentorship, students at AGC have the opportunity to build strong connections with mentors who understand their aspirations and can offer valuable perspectives. This relationship fosters a sense of belonging and confidence, empowering students to take ownership of their learning and career paths.</p>
      <p>At AGC, we are committed to ensuring that every student has access to mentorship that can help them unlock their full potential and achieve their goals.</p>
    `,
    slug: "mentorship-at-agc",
    tags: ["Mentorship", "Education"],
    },
    {
    id: 1008,
    imageSrc: eventTwoImage,
    title: "AGC's Approach to Career Readiness",
    excerpt:
      "AGC prepares students for the workforce with practical skills and industry connections.",
    date: "June 10, 2026, 2:00 PM",
    shares: "4 min read",
    detail: `
      <p>At Ambition Guru College, we understand that career readiness is a critical aspect of our students' success. Our approach to career preparation focuses on equipping students with practical skills, industry knowledge, and valuable connections that can help them thrive in the workforce.</p>
      <p>Through internships, workshops, and networking events, we provide students with opportunities to gain real-world experience and build relationships with professionals in their fields of interest. Our career services team works closely with students to help them develop resumes, practice interview skills, and explore various career paths.</p>
      <h2>Preparing for the Future</h2>
        <p>Our commitment to career readiness ensures that our graduates are not only academically prepared but also equipped with the tools and confidence they need to succeed in their chosen careers. At AGC, we strive to create a supportive environment where students can explore their passions and prepare for a successful future.</p>   
    `,
    slug: "career-readiness-at-agc",
    tags: ["Career", "Education"],
    }
];
