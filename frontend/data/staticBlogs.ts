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
];
