import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-850 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-github-text mb-4 transition-colors duration-300">About Me</h2>
          <div className="w-20 h-1 bg-github-blue mx-auto transition-colors duration-300"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="order-2 md:order-1 flex justify-center">
            <div className="relative group">
              <img 
                src="/raghav-photo.jpg" 
                alt="Raghav Sood" 
                className="rounded-lg shadow-xl w-full max-w-md object-cover transform transition-transform duration-300 group-hover:scale-105"
                style={{ minHeight: '350px', aspectRatio: '1/1' }}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='350' height='350' viewBox='0 0 350 350'%3E%3Crect width='350' height='350' fill='%2358A6FF'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-family='Arial' font-size='24'%3ERaghav Sood%3C/text%3E%3C/svg%3E";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20 dark:to-gray-850/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
          
          <div className="order-1 md:order-2 space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-github-text mb-4 transition-colors duration-300">
              SDET & Automation Engineer
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4 transition-colors duration-300 leading-relaxed">
              Results-driven SDET with 2+ years of experience in automation engineering, CI/CD pipelines, and scalable test framework design. 
              Strong foundation in cloud-native systems and actively building expertise in AWS cloud security and DevSecOps.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-6 transition-colors duration-300 leading-relaxed">
              Proven ability to reduce manual effort, improve test coverage, and identify critical defects early in the SDLC. 
              Currently working at Tata Consultancy Services as a System Engineer, designing hybrid automation frameworks and integrating CI/CD pipelines.
            </p>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg transition-colors duration-300">
                <h4 className="font-semibold text-gray-900 dark:text-github-text mb-2 transition-colors duration-300">Experience</h4>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">2+ Years</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg transition-colors duration-300">
                <h4 className="font-semibold text-gray-900 dark:text-github-text mb-2 transition-colors duration-300">Test Cases</h4>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">50+ Automated</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg transition-colors duration-300">
                <h4 className="font-semibold text-gray-900 dark:text-github-text mb-2 transition-colors duration-300">Efficiency</h4>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">40% Reduced</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg transition-colors duration-300">
                <h4 className="font-semibold text-gray-900 dark:text-github-text mb-2 transition-colors duration-300">Education</h4>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">B.Tech IT</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
