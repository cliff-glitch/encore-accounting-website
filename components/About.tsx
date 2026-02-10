
import React from 'react';
import { Award, CheckCircle2, Linkedin } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Sub-Header */}
      <div className="bg-gray-50 border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">About the Founder</h1>
          <div className="w-20 h-1 bg-yellow-400 mx-auto"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left: Image & Badge */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <div className="relative group">
                <div className="absolute -inset-4 bg-yellow-400/10 rounded-2xl blur-xl transition-all duration-500"></div>
                <div className="relative bg-white p-4 rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                  {/* Updated Headshot using the new direct link */}
                  <img 
                    src="https://i.ibb.co/0yDtfQWF/Headshot.jpg" 
                    alt="Cliff Coon - Founder" 
                    className="w-full h-auto rounded-xl object-cover grayscale filter contrast-110 hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="flex flex-col items-center p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm">
                         <CheckCircle2 className="text-blue-900" size={24} />
                      </div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-blue-900 text-center">QuickBooks ProAdvisor</span>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm">
                         <Award className="text-blue-900" size={24} />
                      </div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-blue-900 text-center">Relay Banking Partner</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Bio Text */}
          <div className="lg:col-span-7">
            <div className="mb-8">
              <h2 className="text-4xl font-serif font-bold text-blue-900 mb-2">Cliff Coon</h2>
              <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-6">Founder & Lead Accountant</p>
              <div className="w-16 h-1 bg-yellow-400"></div>
            </div>

            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                I’m a passionate Financial Services professional with a proven track record in finance and business process improvement. Throughout my career, I’ve helped businesses streamline processes, implement new systems, and optimize IT infrastructure to achieve their strategic goals.
              </p>
              <p>
                I’m known for my ability to develop and execute plans that deliver real results. I ensure timely and accurate financial reporting to maintain alignment across teams. My work extends beyond numbers; I’m a strong team builder who thrives in collaborative environments, motivating staff and finding creative solutions to complex challenges.
              </p>
              <p>
                I look forward to discussing how together we can contribute to your company’s success!
              </p>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <a 
                href="https://www.linkedin.com/in/cliff-coon-5465671/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#0077b5] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#006699] transition-all shadow-md"
              >
                <Linkedin size={20} />
                Connect on LinkedIn
              </a>
              <div className="hidden sm:block h-12 w-px bg-gray-200"></div>
              <p className="text-sm font-medium text-gray-500 italic max-w-xs">
                "Your finances are the foundation. Let's make sure that foundation is rock solid."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
