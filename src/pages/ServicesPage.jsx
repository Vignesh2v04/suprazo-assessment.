// src/pages/ServicesPage.jsx
import AccordionItem from '../components/AccordionItem';
import { Smartphone, Code, Cloud, BrainCircuit } from 'lucide-react';

export default function ServicesPage() {
  // Data for our services
  const services = [
    {
      title: "Custom Web & Mobile App Development",
      icon: <Smartphone size={24} />,
      content: "We create bespoke, high-performance web and mobile applications from scratch. Our solutions are scalable, secure, and tailored to meet your specific business objectives using modern technologies like React, Node.js, and Flutter.",
    },
    {
      title: "AI & Machine Learning Solutions",
      icon: <BrainCircuit size={24} />,
      content: "Leverage the power of AI to automate processes, gain insights from data, and create intelligent products. We specialize in developing custom machine learning models for tasks like prediction, classification, and natural language processing.",
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud size={24} />,
      content: "We provide cloud infrastructure setup and management services on platforms like AWS, Azure, and Google Cloud. Our DevOps practices ensure continuous integration, automated deployment, and robust scalability for your applications.",
    },
    {
      title: "UI/UX Design",
      icon: <Code size={24} />,
      content: "Our design process is user-centric, focusing on creating intuitive, engaging, and beautiful interfaces. We conduct user research, create wireframes and prototypes, and deliver pixel-perfect designs that enhance user experience.",
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* SEO Tags */}
      <title>Our Services | SuPrazo Technologies</title>
      <meta name="description" content="Discover the range of services offered by SuPrazo Technologies, from custom web and mobile development to AI and cloud solutions." />

      {/* ===== Page Header Section ===== */}
      <section className="bg-slate-50 dark:bg-slate-900 py-20 text-center">
        <div className="container mx-auto px-4" data-aos="fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">Our Services</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Providing a comprehensive suite of technological services to power your business growth.
          </p>
        </div>
      </section>

      {/* ===== Services Accordion Section ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div data-aos="fade-up">
            {services.map((service, index) => (
              <AccordionItem key={index} title={service.title} icon={service.icon}>
                {service.content}
              </AccordionItem>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}