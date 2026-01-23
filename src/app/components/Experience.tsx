import { motion } from 'motion/react';
import { Briefcase, Code, Laptop, Rocket, Calendar, MapPin } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: 'Full-Stack Web Development Training',
      company: 'Self-Learning & Online Courses',
      location: 'Remote',
      period: '2024 – Present',
      type: 'Training',
      description: 'Intensive training in modern web development technologies including React.js, Node.js, and full-stack architecture. Built multiple real-world projects and gained hands-on experience.',
      responsibilities: [
        'Mastered React.js and component-based architecture',
        'Built RESTful APIs using Node.js and Express',
        'Worked with MongoDB and PostgreSQL databases',
        'Implemented responsive UI designs with modern CSS',
      ],
      icon: Code,
      gradient: 'from-blue-500 to-cyan-500',
      color: 'blue',
    },
    {
      title: 'Web Development Internship',
      company: 'Seeking Opportunities',
      location: 'Remote/Hybrid',
      period: 'Looking for Summer 2026',
      type: 'Internship',
      description: 'Actively seeking internship opportunities to apply my full-stack development skills in a professional environment and contribute to real-world projects.',
      responsibilities: [
        'Open to frontend, backend, or full-stack roles',
        'Eager to work with modern tech stacks',
        'Ready to contribute to team projects',
        'Passionate about learning and growth',
      ],
      icon: Laptop,
      gradient: 'from-purple-500 to-pink-500',
      color: 'purple',
    },
    {
      title: 'Freelance Projects',
      company: 'Independent',
      location: 'Remote',
      period: '2024 – Present',
      type: 'Freelance',
      description: 'Working on personal projects and building portfolio pieces. Developing web applications, exploring new technologies, and contributing to open-source.',
      responsibilities: [
        'Designed and developed personal portfolio websites',
        'Created full-stack web applications',
        'Explored modern frameworks and libraries',
        'Contributed to open-source projects',
      ],
      icon: Rocket,
      gradient: 'from-green-500 to-emerald-500',
      color: 'green',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience & <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">Training</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey and hands-on learning experience
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${exp.gradient} opacity-5 group-hover:opacity-10 blur-3xl transition-opacity duration-300`} />

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Icon */}
                  <div className={`flex-shrink-0 p-4 bg-gradient-to-r ${exp.gradient} rounded-xl`}>
                    <exp.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    {/* Header */}
                    <div className="mb-4">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="text-2xl md:text-3xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                            {exp.title}
                          </h3>
                          <h4 className="text-xl font-semibold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                            {exp.company}
                          </h4>
                        </div>
                        <span className={`px-4 py-2 bg-${exp.color}-500/10 border border-${exp.color}-500/30 rounded-full text-${exp.color}-400 text-sm font-medium`}>
                          {exp.type}
                        </span>
                      </div>

                      {/* Meta Info */}
                      <div className="flex flex-wrap gap-4 text-gray-400 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Responsibilities */}
                    <div className="space-y-3">
                      <h5 className="text-white font-semibold flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-blue-400" />
                        Key Highlights
                      </h5>
                      <ul className="grid md:grid-cols-2 gap-3">
                        {exp.responsibilities.map((resp, rIndex) => (
                          <motion.li
                            key={rIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + rIndex * 0.1, duration: 0.4 }}
                            className="flex items-start gap-3 text-gray-400"
                          >
                            <div className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.gradient} flex-shrink-0`} />
                            <span className="text-sm leading-relaxed">{resp}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border border-white/10 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Looking for Internship Opportunities
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              I'm actively seeking summer 2026 internships in full-stack development, frontend, or backend roles. 
              I'm eager to contribute to innovative projects and grow as a professional developer.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
              >
                Get In Touch
              </button>
              <a
                href="mailto:krishk99973@gmail.com"
                className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-lg font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                Send Email
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
