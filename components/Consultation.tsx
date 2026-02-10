
import React from 'react';
import { Calendar, HelpCircle, CheckCircle, ChevronRight, Info } from 'lucide-react';

const Consultation: React.FC = () => {
  const faqs = [
    {
      q: "What can I expect from a free consultation?",
      a: "Our free consultation is designed to be a no-pressure conversation about your financial situation and any specific concerns you have. We'll ask you questions about your business finances, and then offer insights and answer your questions. There's no obligation to hire us afterwards, but we'll be happy to discuss how our services can benefit you if that's something you're interested in."
    },
    {
      q: "Is the consultation really free?",
      a: "Absolutely! There's no hidden fee or sales pitch involved. We genuinely want to help you understand your financial situation better and explore potential solutions. We want to build trust and establish a relationship with you. By understanding your needs, we can offer the best solutions, even if that means recommending resources outside of our firm."
    },
    {
      q: "What topics can we discuss in the consultation?",
      a: "We can discuss a wide range of topics, including tax planning strategies, bookkeeping solutions, financial reporting needs, or any specific questions you have about your finances."
    },
    {
      q: "How long does the consultation last?",
      a: "We typically allow for 45 minutes for the consultation, but this can be adjusted based on your individual needs. We want to ensure we have enough time to address your concerns thoroughly."
    },
    {
      q: "What happens after the consultation?",
      a: "Following the consultation, we'll provide a summary of the key points discussed and any next steps you may want to consider. If you decide our services are a good fit, we'll be happy to discuss our different service packages and fees. There's no obligation to move forward, but we're confident we can offer valuable solutions."
    }
  ];

  const bookingLink = "https://doodle.com/bp/cliffcoon/encore-accounting-free-consultation";

  return (
    <div className="animate-in fade-in duration-700 pb-24">
      {/* Booking Hero */}
      <section className="bg-gray-50 border-b border-gray-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-blue-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Calendar size={16} />
              Book Your Free Session
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6 leading-tight">
              Request a Free <span className="text-blue-600 italic">Consultation</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Take the first step towards financial clarity. Let's discuss your business goals 
              and how we can help you streamline your accounting.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {[
                "No-pressure conversation",
                "45-minute expert session",
                "Custom strategy outline",
                "Completely free"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle className="text-blue-600" size={20} />
                  {item}
                </div>
              ))}
            </div>
            <a 
              href={bookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-blue-900 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-blue-800 transition-all shadow-xl hover:-translate-y-1 group"
            >
              Schedule Now on Doodle
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block p-3 bg-blue-50 rounded-2xl mb-4">
            <HelpCircle className="text-blue-900" size={32} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900">Frequently Asked Questions</h2>
          <p className="mt-4 text-gray-600 italic">Everything you need to know about our initial session.</p>
        </div>

        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-blue-900 font-bold">
                    {index + 1}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {faq.q}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Notice */}
        <div className="mt-16 bg-blue-50 border border-blue-100 p-8 rounded-2xl flex items-start gap-4">
          <Info className="text-blue-600 flex-shrink-0 mt-1" size={24} />
          <p className="text-blue-900 text-sm font-medium leading-relaxed">
            There are a limited number of consultation appointments each week. 
            Please book early to secure your preferred time. We look forward to helping your finances take center stage!
          </p>
        </div>

        <div className="mt-16 text-center">
          <a 
            href={bookingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-bold hover:underline flex items-center justify-center gap-2"
          >
            Click here to schedule your session
            <ChevronRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Consultation;
