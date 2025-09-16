// src/pages/ProductsPage.jsx
import Button from '../components/Button';
import product1 from '../assets/images/product1.jpg'; // Import the new product images
import product2 from '../assets/images/product2.jpg';

export default function ProductsPage() {
  // Data for our products
  const products = [
    {
      name: "CampusEye.ai",
      description: "An AI-powered campus management and surveillance system designed to enhance security and streamline operations.",
      imageUrl: product1,
      features: ["Real-time Monitoring", "Automated Alerts", "Student Management"],
    },
    {
      name: "Sign Language App",
      description: "A revolutionary mobile application that bridges communication gaps by translating sign language in real-time.",
      imageUrl: product2,
      features: ["AI-Powered Translation", "Two-Way Communication", "Educational Modules"],
    },
    // Add more products here in the future
  ];

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* SEO Tags */}
      <title>Our Products | SuPrazo Technologies</title>
      <meta name="description" content="Explore SuPrazo Technologies' cutting-edge AI products like CampusEye.ai and the Sign Language Translation App." />

      {/* ===== Page Header Section ===== */}
      <section className="bg-slate-50 dark:bg-slate-900 py-20 text-center">
        <div className="container mx-auto px-4" data-aos="fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">Our AI Products</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Innovative solutions designed to tackle real-world challenges with the power of artificial intelligence.
          </p>
        </div>
      </section>

      {/* ===== Products Grid Section ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {products.map((product, index) => (
              <div 
                key={index} 
                className="bg-slate-50 dark:bg-slate-800/50 rounded-xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700 flex flex-col"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <img src={product.imageUrl} alt={product.name} className="w-full h-64 object-cover" />
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">{product.name}</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4 flex-grow">{product.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2 text-slate-800 dark:text-slate-200">Key Features:</h4>
                    <ul className="space-y-2">
                      {product.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center text-slate-600 dark:text-slate-400">
                          <svg className="w-4 h-4 mr-2 text-indigo-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mt-auto">
                    <Button to="#" variant="outline">Learn More</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}