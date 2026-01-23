import { motion } from 'motion/react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Code, Lightbulb, Rocket, Users } from 'lucide-react';

export function About() {
  const highlights = [
    {
      icon: Code,
      title: 'Full-Stack Development',
      description: 'Proficient in both frontend and backend technologies',
    },
    {
      icon: Rocket,
      title: 'Startup Mindset',
      description: 'Passionate about building real-world products',
    },
    {
      icon: Lightbulb,
      title: 'Problem Solver',
      description: 'Love tackling complex challenges with creative solutions',
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborative approach to software development',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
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
            About <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get to know more about my journey and passion for technology
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Glowing border effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-xl" />
              
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1652696290920-ee4c836c711e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjB3b3Jrc3BhY2UlMjBsYXB0b3B8ZW58MXx8fHwxNzY5MTE0NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Coding Workspace"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Floating stats cards */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-xl shadow-2xl border border-white/10"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">2024</div>
                  <div className="text-sm text-blue-100">Started Journey</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  B.Tech Computer Science Student & Aspiring Full-Stack Developer
                </h3>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    Hello! I'm <span className="text-blue-400 font-semibold">Krish</span>, a passionate B.Tech Computer Science student at 
                    <span className="text-purple-400 font-semibold"> Jaypee University Anoopshahr</span> (2024–2028). 
                    I'm on an exciting journey to become a professional software engineer and startup founder.
                  </p>
                  <p>
                    I specialize in <span className="text-blue-400 font-semibold">full-stack web development</span>, 
                    with hands-on experience in React.js, Node.js, and modern web technologies. I'm driven by the desire to 
                    build real-world products that make a difference.
                  </p>
                  <p>
                    My passion extends beyond coding—I'm fascinated by startups, innovative technologies, and creating 
                    scalable solutions that solve real problems. I believe in continuous learning and staying updated with 
                    the latest trends in web development.
                  </p>
                </div>
              </div>

              {/* Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index, duration: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300"
                  >
                    <item.icon className="w-8 h-8 text-blue-400 mb-3" />
                    <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
