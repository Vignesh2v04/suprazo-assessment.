// src/pages/HomePage.jsx
import Button from '../components/Button';
import { BrainCircuit, Smartphone, Code } from 'lucide-react';

export default function HomePage() {
  // Data for our features section
  const features = [
    {
      icon: <BrainCircuit size={40} className="text-indigo-600" />,
      title: "AI-Driven Products",
      description: "Explore our cutting-edge AI solutions that solve real-world problems and drive innovation.",
    },
    {
      icon: <Smartphone size={40} className="text-indigo-600" />,
      title: "Custom Development",
      description: "We build scalable and high-performance web and mobile applications tailored to your business needs.",
    },
    {
      icon: <Code size={40} className="text-indigo-600" />,
      title: "Internship Opportunities",
      description: "Join our team to gain hands-on experience and learn from industry experts in a dynamic environment.",
    },
  ];

  return (
    <div>
      {/* SEO Tags - The React 18+ Way (replaces react-helmet) */}
      <title>SuPrazo Technologies - Engineering the Future with AI</title>
      <meta name="description" content="SuPrazo Technologies builds cutting-edge AI-driven products and services to help businesses scale with technology." />

      {/* ===== Hero Section ===== */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-white dark:from-slate-900 dark:to-slate-800 py-20" >
        <div className="container mx-auto text-center px-4">
          <h1 data-aos="fade-down" className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Engineering the Future <br/> with <span className="text-indigo-600">Artificial Intelligence</span>
          </h1>
          <p data-aos="fade-up" data-aos-delay="200" className="mt-6 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
            We build cutting-edge, AI-driven products and services that are not just innovative, but are crafted to help businesses scale with technology.
          </p>
          <div data-aos="fade-up" data-aos-delay="400" className="mt-10 flex justify-center gap-4">
            <Button to="/products" variant="primary">Explore Our Solutions</Button>
            <Button to="/contact" variant="outline">Work With Us</Button>
          </div>
        </div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">What We Offer</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Innovative solutions tailored for growth and efficiency.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700" data-aos="fade-up" data-aos-delay={index * 100} >
                <div className="mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* ===== Call-to-Action Section ===== */}
      <section className="bg-indigo-600 text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2  data-aos="zoom-in" className="text-3xl font-bold">Ready to Innovate?</h2>
          <p className="mt-4 max-w-xl mx-auto">
            Let's collaborate to build something amazing. Reach out to us and let's start the conversation about your next big project.
          </p>
          <div className="mt-8">
            <Button to="/contact" variant="secondary">Get In Touch</Button>
          </div>
        </div>
      </section>
    </div>
  );
}