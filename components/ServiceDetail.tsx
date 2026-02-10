
import React from 'react';
import { Page, ServiceId } from '../App';
import { ChevronLeft, BarChart3, Target, Calendar, CheckCircle2 } from 'lucide-react';

interface ServiceDetailProps {
  serviceId: ServiceId;
  onNavigate: (page: Page) => void;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ serviceId, onNavigate }) => {
  const contentMap = {
    data: {
      title: "Make Data Driven Decisions",
      icon: <BarChart3 className="text-blue-600" size={48} />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
      description: "Ever feel like you're flying blind when it comes to your finances? Intuition is great, but solid data is essential for making smart business decisions. We provide insightful financial clarity through easy-to-understand reports and analysis.",
      fullContent: "This transparency empowers you to see exactly where your money is going, identify areas for improvement, and make strategic choices with confidence. With clear financial insights at your fingertips, you'll be able to steer your business towards long-term success.",
      bullets: [
        "In-depth expense analysis",
        "Profitability tracking by service/product",
        "Monthly financial performance reviews",
        "Cash flow forecasting and management"
      ]
    },
    focus: {
      title: "Focus On What Matters",
      icon: <Target className="text-blue-600" size={48} />,
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1200",
      description: "Running a small business is a whirlwind. Between managing clients, operations, and your team, keeping up with the books can easily fall by the wayside. That's where we come in.",
      fullContent: "We take care of everything from bookkeeping and accounting to tax preparation and financial reporting, freeing you up to focus on what you do best – growing your business. With our expert services handling the financial nitty-gritty, you'll have peace of mind knowing your finances are accurate and up-to-date.",
      bullets: [
        "Full-cycle bookkeeping services",
        "Accurate tax preparation and planning",
        "Timely financial statement production",
        "Payroll processing and administration"
      ]
    },
    plan: {
      title: "Plan For The Future",
      icon: <Calendar className="text-blue-600" size={48} />,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop",
      description: "Every entrepreneur dreams of seeing their business thrive. But without a roadmap, achieving those dreams can be challenging. We offer proactive financial guidance and advisory services tailored to your unique business goals.",
      fullContent: "Our experts will work with you to develop a financial plan that considers everything from funding needs to future growth strategies. With a clear financial roadmap in place, you'll be well-equipped to navigate the ups and downs of running a business and achieve long-term financial stability.",
      bullets: [
        "Strategic business goal alignment",
        "Expansion and growth planning",
        "Funding and investment guidance",
        "Long-term financial health assessments"
      ]
    }
  };

  const content = contentMap[serviceId];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-24">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => onNavigate(Page.Home)}
            className="flex items-center gap-2 text-blue-600 font-bold mb-8 hover:text-blue-800 transition-colors"
          >
            <ChevronLeft size={20} />
            Back to Home
          </button>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="p-6 bg-white rounded-3xl shadow-sm border border-gray-100">
              {content.icon}
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-blue-900 leading-tight">
                {content.title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="prose prose-lg text-gray-600">
              <p className="text-2xl font-light text-blue-900/80 leading-relaxed italic border-l-4 border-yellow-400 pl-6 py-2">
                {content.description}
              </p>
              <p className="mt-8 text-lg leading-relaxed">
                {content.fullContent}
              </p>
            </div>

            <div className="bg-blue-50 p-10 rounded-3xl border border-blue-100">
              <h3 className="text-xl font-bold text-blue-900 mb-6">Service Highlights</h3>
              <ul className="space-y-4">
                {content.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-yellow-500 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700 font-medium">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => onNavigate(Page.Consultation)}
                className="bg-blue-900 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-blue-800 transition-all shadow-xl"
              >
                Schedule a Consultation
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-blue-900/5 rounded-[40px] rotate-3 -z-10"></div>
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl border-8 border-white bg-gray-100 aspect-[4/3] md:aspect-square lg:aspect-[4/5]">
              <img 
                src={content.image} 
                alt={content.title} 
                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1454165833767-027ffea7028c?auto=format&fit=crop&q=80&w=1200";
                }}
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-yellow-400/20 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
