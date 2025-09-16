// src/pages/AboutPage.jsx
import { Linkedin, Github } from 'lucide-react';

// 1. Import your new local images
import team1 from '../assets/images/team1.jpg';
import team2 from '../assets/images/team2.jpg';
import team3 from '../assets/images/team3.jpg';
import team4 from '../assets/images/team4.jpg';
import missionImage from '../assets/images/mission.jpg';

export default function AboutPage() {
  // 2. Update the array to use the imported images
  const teamMembers = [
    { name: "Johnsy Doe", role: "CEO & AI Specialist", imageUrl: team1 },
    { name: "Jane Smith", role: "Lead Software Engineer", imageUrl: team2 },
    { name: "Peter Jones", role: "UX/UI Design Lead", imageUrl: team3 },
    { name: "Emily White", role: "Project Manager", imageUrl: team4 },
  ];

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* SEO Tags */}
      <title>About Us | SuPrazo Technologies</title>
      <meta name="description" content="Learn about the mission, team, and internship opportunities at SuPrazo Technologies." />

      {/* ===== Page Header Section ===== */}
      <section className="bg-slate-50 dark:bg-slate-900 py-20 text-center">
        <div className="container mx-auto px-4" data-aos="fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">About SuPrazo</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            We are a passionate team of innovators dedicated to helping businesses scale with technology.
          </p>
        </div>
      </section>

      {/* ===== Our Mission Section ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Our Mission & Vision</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Our mission is to build cutting-edge, AI-driven solutions that are not just innovative, but are practically implemented to solve real-world problems. We strive to be a leading force in technological advancement, making powerful tools accessible to businesses of all sizes.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Our vision is a future where technology and human creativity collaborate seamlessly to foster growth, efficiency, and positive change.
              </p>
            </div>
            <div data-aos="fade-left">
              {/* 3. Use the imported mission image */}
              <img src={missionImage} alt="Team collaborating" className="rounded-lg shadow-xl" />
            </div>
          </div>
        </div>
      </section>
      
      {/* ===== Team Section ===== */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white" data-aos="fade-up">Meet Our Team</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400" data-aos="fade-up" data-aos-delay="100">The minds behind our innovation.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* The image `src` now correctly uses the imported variable */}
                <img src={member.imageUrl} alt={member.name} className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-indigo-200" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{member.name}</h3>
                <p className="text-indigo-500 dark:text-indigo-400 mb-3">{member.role}</p>
                <div className="flex justify-center gap-4 text-slate-500">
                    <a href="#" className="hover:text-indigo-600"><Linkedin size={20} /></a>
                    <a href="#" className="hover:text-indigo-600"><Github size={20} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}