// src/pages/ContactPage.jsx
import Input from '../components/Input';
import Button from '../components/Button';
import Textarea from '../components/Textarea';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  // We will add form state handling later if needed
  const handleSubmit = (event) => {
    event.preventDefault();
    // In a real app, you'd handle form submission here
    alert('Thank you for your message!');
  };

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* SEO Tags */}
      <title>Contact Us | SuPrazo Technologies</title>
      <meta name="description" content="Get in touch with SuPrazo Technologies to discuss your project or ask any questions." />

      {/* ===== Page Header Section ===== */}
      <section className="bg-slate-50 dark:bg-slate-900 py-20 text-center">
        <div className="container mx-auto px-4" data-aos="fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">Get In Touch</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            We're here to help and answer any question you might have. We look forward to hearing from you.
          </p>
        </div>
      </section>

      {/* ===== Contact Form & Info Section ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div 
              className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700"
              data-aos="fade-right"
            >
              <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Full Name</label>
                  <Input type="text" id="name" name="name" placeholder="John Doe" required />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Email Address</label>
                  <Input type="email" id="email" name="email" placeholder="you@example.com" required />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Message</label>
                  <Textarea id="message" name="message" rows="5" placeholder="Your message..." required />
                </div>
                <div>
                  <Button type="submit" variant="primary" className="w-full">Send Message</Button>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div data-aos="fade-left" data-aos-delay="100">
              <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Contact Information</h2>
              <div className="space-y-6 text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-4">
                  <Mail size={24} className="text-indigo-500" />
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Email</h3>
                    <a href="mailto:info@suprazotech.in" className="hover:text-indigo-600">info@suprazotech.in</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone size={24} className="text-indigo-500" />
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Phone</h3>
                    <p>+91 123 456 7890</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin size={24} className="text-indigo-500" />
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Office</h3>
                    <p>123 Tech Park, Mangalore, India</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                 <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
                   <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.775837691368!2d74.8398126148215!3d12.922095890888065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35a4c3726a8f1%3A0x2842ea861a7a149c!2sCanara%20Engineering%20College!5e0!3m2!1sen!2sin!4v1620912959092!5m2!1sen!2sin" 
                    width="100%" 
                    height="300" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy"
                    ></iframe>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}