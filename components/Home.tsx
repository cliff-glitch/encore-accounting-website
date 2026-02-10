
import React from 'react';
import { Page, ServiceId } from '../App';
import { BarChart3, Target, Calendar, ChevronRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: Page) => void;
  onNavigateService: (serviceId: ServiceId) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onNavigateService }) => {
  const services = [
    {
      id: 'data' as ServiceId,
      title: "Make Data Driven Decisions",
      description: "Ever feel like you're flying blind when it comes to your finances? Intuition is great, but solid data is essential for making smart business decisions. We provide insightful financial clarity through easy-to-understand reports and analysis.",
      icon: <BarChart3 className="text-blue-600" size={32} />
    },
    {
      id: 'focus' as ServiceId,
      title: "Focus On What Matters",
      description: "Running a small business is a whirlwind. Between managing clients, operations, and your team, keeping up with the books can easily fall by the wayside. That's where we come in. We take care of everything from bookkeeping to tax preparation.",
      icon: <Target className="text-blue-600" size={32} />
    },
    {
      id: 'plan' as ServiceId,
      title: "Plan For The Future",
      description: "Every entrepreneur dreams of seeing their business thrive. But without a roadmap, achieving those dreams can be challenging. We offer proactive financial guidance and advisory services tailored to your unique business goals.",
      icon: <Calendar className="text-blue-600" size={32} />
    }
  ];

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1920" 
            alt="Business accounting" 
            className="w-full h-full object-cover grayscale-[20%] opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/90 to-blue-800/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <h1 className="text-yellow-400 font-serif text-5xl md:text-7xl mb-6 leading-tight">
              Is Your Business Running You?
            </h1>
            <p className="text-gray-100 text-xl md:text-2xl mb-8 leading-relaxed font-light">
              Feeling overwhelmed by finances shouldn't be the price of success. 
              Stop wasting time and focus on growing your business. 
              <span className="block mt-4 font-bold text-white">Encore Accounting empowers you to take center stage.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => onNavigate(Page.Consultation)}
                className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-md text-lg font-bold hover:bg-yellow-500 transition-all flex items-center justify-center gap-2 group shadow-xl"
              >
                Get Started Today
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => onNavigate(Page.About)}
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-md text-lg font-semibold hover:bg-white/20 transition-all"
              >
                Learn About Us
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-yellow-400/10 rounded-tl-full blur-3xl -z-10"></div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Empowering Your Success</h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col items-start group hover:-translate-y-1 duration-300"
              >
                <div className="bg-blue-50 p-4 rounded-xl mb-6 group-hover:bg-yellow-400/20 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow line-clamp-4">
                  {service.description}
                </p>
                <button 
                  onClick={() => onNavigateService(service.id)}
                  className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:text-blue-800 transition-colors"
                >
                  View Details
                  <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-blue-800/50 backdrop-blur-lg p-10 md:p-16 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to take control of your financial future?</h2>
              <p className="text-blue-100 text-lg">Schedule a free, no-pressure consultation with our expert accounting team.</p>
            </div>
            <button 
              onClick={() => onNavigate(Page.Consultation)}
              className="whitespace-nowrap bg-yellow-400 text-blue-900 px-10 py-5 rounded-xl text-xl font-bold hover:bg-yellow-500 transition-all shadow-2xl hover:scale-105"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-400/10 rounded-full blur-[120px]"></div>
      </section>
    </div>
  );
};

export default Home;
