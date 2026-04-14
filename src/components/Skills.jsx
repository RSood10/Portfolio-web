import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 85 },
        { name: 'Python', level: 70 },
        { name: 'SQL', level: 75 }
      ]
    },
    {
      title: 'Automation & Testing',
      skills: [
        { name: 'Selenium', level: 90 },
        { name: 'Playwright', level: 80 },
        { name: 'TestNG', level: 85 },
        { name: 'REST Assured', level: 80 },
        { name: 'Postman', level: 85 },
        { name: 'Page Object Model', level: 90 }
      ]
    }
  ];

  const getSkillColor = (level) => {
    if (level >= 80) return 'bg-github-green';
    if (level >= 70) return 'bg-github-blue';
    if (level >= 60) return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-850 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-github-text mx-auto mb-4 w-max transition-colors duration-300">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-github-blue mx-auto mb-8 transition-colors duration-300"></div>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            I've worked with a variety of technologies across the full stack. Here's my proficiency level in each area.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 transition-colors duration-300 text-center">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-github-text mb-6 transition-colors duration-300">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="text-center">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium transition-colors duration-300">{skill.name}</span>
                      <span className="text-gray-600 dark:text-gray-400 text-sm transition-colors duration-300">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 transition-colors duration-300">
                      <div 
                        className={`h-2 rounded-full transition-all duration-1000 ${getSkillColor(skill.level)}`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-github-text mb-8 transition-colors duration-300">Additional Technologies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Git', 'GitHub', 'Bitbucket', 'JIRA', 'MySQL', 'PostgreSQL',
              'REST APIs', 'JWT', 'Firebase', 'Hybrid Framework', 'Agile', 'Scrum',
              'CI/CD', 'Security Testing', 'JSON', 'XML'
            ].map((tech, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-blue-100 dark:bg-gray-700 text-blue-600 dark:text-github-blue rounded-full text-sm font-medium transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
