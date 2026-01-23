import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

export function Education() {
  const educationData = [
    {
      degree: 'B.Tech Computer Science',
      institution: 'Jaypee University Anoopshahr',
      location: 'Uttar Pradesh, India',
      period: '2024 – 2028',
      description: 'Pursuing Bachelor of Technology in Computer Science and Engineering. Focus on full-stack development, algorithms, and software engineering principles.',
      highlights: [
        'Core CS Fundamentals',
        'Data Structures & Algorithms',
        'Web Development',
        'Database Management',
      ],
      gradient: 'from-blue-500 to-purple-500',
      current: true,
    },
    {
      degree: 'High School Education',
      institution: 'LDAV Inter College',
      location: 'Uttar Pradesh, India',
      period: '2009 – 2024',
      description: 'Completed schooling with focus on science and mathematics. Built strong foundation in analytical thinking and problem-solving.',
      highlights: [
        'Science & Mathematics',
        'Computer Science',
        'Academic Excellence',
        'Extracurricular Activities',
      ],
      gradient: 'from-green-500 to-emerald-500',
      current: false,
    },
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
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
            My <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">Education</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Academic journey and learning path
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500" />

            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`relative mb-16 ${
                  index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto md:text-left'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 top-0 w-4 h-4 -ml-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 border-4 border-gray-900 z-10">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-ping opacity-75" />
                </div>

                {/* Content Card */}
                <div className={`ml-20 md:ml-0 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Current Badge */}
                    {edu.current && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-semibold rounded-full">
                          Current
                        </span>
                      </div>
                    )}

                    {/* Icon */}
                    <div className={`inline-flex p-3 bg-gradient-to-r ${edu.gradient} rounded-xl mb-4`}>
                      <GraduationCap className="w-8 h-8 text-white" />
                    </div>

                    {/* Degree */}
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      {edu.degree}
                    </h3>

                    {/* Institution */}
                    <h4 className="text-xl font-semibold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text mb-4">
                      {edu.institution}
                    </h4>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-gray-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 leading-relaxed mb-6">
                      {edu.description}
                    </p>

                    {/* Highlights */}
                    <div className="grid grid-cols-2 gap-2">
                      {edu.highlights.map((highlight, hIndex) => (
                        <div
                          key={hIndex}
                          className="flex items-center gap-2 text-sm text-gray-400"
                        >
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${edu.gradient}`} />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* Decorative corner gradient */}
                    <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl ${edu.gradient} opacity-5 blur-2xl`} />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {[
            { number: '2028', label: 'Expected Graduation', icon: GraduationCap },
            { number: '4 Years', label: 'B.Tech Duration', icon: Calendar },
            { number: 'CSE', label: 'Major Field', icon: GraduationCap },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-blue-400" />
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
