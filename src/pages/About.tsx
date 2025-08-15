import React from 'react';
import { MapPin, Calendar, Award, Coffee, Plane, Code, Camera, Heart, Globe, Zap, Target, Users2, BookOpen, Lightbulb } from 'lucide-react';
import { author, author2 } from '../data/blogData';

const About: React.FC = () => {
  const timeline = [
    {
      year: '2024',
      title: 'Nomadic Journey Continues',
      description: 'Currently exploring Southeast Asia while working on sustainable tech projects and sharing insights about remote work culture.',
      location: 'Bali, Indonesia',
      color: 'bg-green-500',
      achievements: ['50K+ monthly readers', 'Launched Remote Work Masterclass', 'Featured in Forbes']
    },
    {
      year: '2023',
      title: 'Digital Nomad Transformation',
      description: 'Made the leap to full-time remote work and started documenting the journey of building a location-independent lifestyle.',
      location: 'Lisbon, Portugal',
      color: 'bg-blue-500',
      achievements: ['First viral article (100K+ views)', 'Started newsletter', 'Spoke at 5 conferences']
    },
    {
      year: '2022',
      title: 'Blog Launch',
      description: 'Started sharing stories and insights about technology, travel, and personal growth. First viral article about remote work reached 100k readers.',
      location: 'Austin, Texas',
      color: 'bg-purple-500',
      achievements: ['Blog launch', '10K subscribers', 'Medium Top Writer']
    },
    {
      year: '2021',
      title: 'Tech Career Peak',
      description: 'Led a team of 15 developers building scalable web applications. Realized the importance of work-life balance and sustainable development.',
      location: 'San Francisco, CA',
      color: 'bg-orange-500',
      achievements: ['Team Lead promotion', 'Launched 3 major products', 'Mentored 20+ developers']
    },
    {
      year: '2019',
      title: 'First Solo Trip',
      description: 'Three-month backpacking journey across Europe. This experience opened my eyes to different cultures and ways of living.',
      location: 'Various European Cities',
      color: 'bg-pink-500',
      achievements: ['Visited 15 countries', 'Learned basic Spanish', 'Started travel photography']
    }
  ];

  const skills = [
    { name: 'Web Development', level: 95 },
    { name: 'Content Writing', level: 90 },
    { name: 'Digital Marketing', level: 85 },
    { name: 'Photography', level: 80 },
    { name: 'Public Speaking', level: 75 }
  ];

  const interests = [
    { icon: Code, name: 'Coding', description: 'Building sustainable web applications', color: 'bg-blue-500' },
    { icon: Plane, name: 'Travel', description: 'Exploring cultures and landscapes', color: 'bg-green-500' },
    { icon: Coffee, name: 'Coffee', description: 'Discovering local coffee cultures', color: 'bg-orange-500' },
    { icon: Award, name: 'Mentoring', description: 'Helping aspiring developers', color: 'bg-purple-500' },
    { icon: Camera, name: 'Photography', description: 'Capturing moments and stories', color: 'bg-pink-500' },
    { icon: BookOpen, name: 'Reading', description: 'Continuous learning and growth', color: 'bg-indigo-500' }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Authenticity',
      description: 'Sharing genuine experiences and honest insights, even when they challenge conventional wisdom.'
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'Embracing diverse cultures and viewpoints to create more inclusive and understanding content.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Constantly exploring new technologies and methodologies to solve real-world problems.'
    },
    {
      icon: Target,
      title: 'Impact',
      description: 'Creating content that makes a meaningful difference in people\'s lives and careers.'
    },
    {
      icon: Users2,
      title: 'Community',
      description: 'Building connections and fostering collaboration among like-minded individuals.'
    },
    {
      icon: Lightbulb,
      title: 'Growth',
      description: 'Embracing challenges as opportunities to learn, adapt, and become better.'
    }
  ];

  const funFacts = [
    { emoji: '☕', fact: 'Consumed over 2,000 cups of coffee while writing articles' },
    { emoji: '✈️', fact: 'Visited 25+ countries and counting' },
    { emoji: '💻', fact: 'Written 500,000+ words across all blog posts' },
    { emoji: '🎤', fact: 'Spoken at conferences in 8 different countries' },
    { emoji: '📚', fact: 'Read 50+ books on personal development and technology' },
    { emoji: '🌅', fact: 'Witnessed sunrise from 15 different time zones' }
  ];
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="relative inline-block mb-8">
              <img
                src={author2.avatar}
                alt="Alex Johnson"
                className="w-40 h-40 rounded-full mx-auto shadow-2xl animate-float object-cover object-top"
              />
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-10 h-10 rounded-full border-4 border-white dark:border-gray-900 flex items-center justify-center animate-pulse">
                <MapPin className="w-5 h-5 text-white" />
              </div>
            </div>
            <h1 className="text-5xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 animate-slide-up">
              Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Alex Johnson</span>
            </h1>
            <p className="text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up animation-delay-200">
              {author.bio}
            </p>
            <div className="flex items-center justify-center text-lg text-gray-500 dark:text-gray-400 animate-slide-up animation-delay-400">
              <MapPin className="w-5 h-5 mr-2" />
              Currently in Bali, Indonesia
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 -mt-10 relative z-10">
          <div className="text-center bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-3">50K+</div>
            <div className="text-gray-600 dark:text-gray-400">Monthly Readers</div>
          </div>
          <div className="text-center bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-3">25+</div>
            <div className="text-gray-600 dark:text-gray-400">Countries Visited</div>
          </div>
          <div className="text-center bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-3">100+</div>
            <div className="text-gray-600 dark:text-gray-400">Articles Published</div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            My Core Values
          </h2>

          <div className="space-y-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group flex items-start bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Step Number */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white flex items-center justify-center text-lg font-bold mr-6 group-hover:scale-110 transition-transform duration-300">
                  {index + 1}
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* My Story */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-10 mb-20 shadow-xl">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">My Story</h2>
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
              My journey began in the bustling tech scene of San Francisco, where I spent years building scalable web applications and leading development teams. While I loved solving complex technical challenges, I felt something was missing—a deeper connection to the world beyond the office walls.
            </p>
            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
              In 2019, I took my first solo trip across Europe, a three-month adventure that completely shifted my perspective. I discovered that the most meaningful conversations happened in small cafes, not conference rooms. The most innovative ideas came during quiet moments overlooking Mediterranean sunsets, not during scheduled brainstorming sessions.
            </p>
            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
              This experience planted the seed for what would become my digital nomad journey. I started this blog to document my transition from traditional tech worker to location-independent professional, sharing the challenges, victories, and lessons learned along the way.
            </p>
            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
              Today, I'm passionate about helping others build sustainable, fulfilling careers that align with their values and lifestyle goals. Whether you're a fellow developer, an aspiring digital nomad, or someone curious about personal growth, I hope my stories and insights inspire you to create a life you truly love.
            </p>
          </div>
        </div>

        {/* Fun Facts */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">Fun Facts About Me</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {funFacts.map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="text-3xl mb-3">{item.emoji}</div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{item.fact}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">My Journey</h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            
            {timeline.map((item, index) => (
              <div key={item.year} className={`relative flex items-center mb-16 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Timeline dot */}
                <div className={`absolute left-6 md:left-1/2 md:transform md:-translate-x-1/2 w-6 h-6 ${item.color} rounded-full border-4 border-white dark:border-gray-900 shadow-lg`}></div>
                
                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="flex items-center mb-4">
                      <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">{item.year}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{item.description}</p>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-500 mb-4">
                      <MapPin className="w-3 h-3 mr-1" />
                      {item.location}
                    </div>
                    <div className="space-y-2">
                      {item.achievements.map((achievement, achIndex) => (
                        <div key={achIndex} className="flex items-center text-sm text-green-600 dark:text-green-400">
                          <Award className="w-3 h-3 mr-2" />
                          {achievement}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-10 mb-20 shadow-xl">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-10 text-center">Skills & Expertise</h2>
          <div className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-3">
                  <span className="text-lg text-gray-700 dark:text-gray-300 font-semibold">{skill.name}</span>
                  <span className="text-lg text-gray-500 dark:text-gray-400 font-medium">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-1000 ease-out shadow-sm"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-10 text-center">What I Love</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {interests.map((interest) => (
              <div key={interest.name} className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="flex items-center mb-4">
                  <div className={`w-16 h-16 ${interest.color} rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                    <interest.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{interest.name}</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{interest.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
          <p className="text-blue-100 text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
            I love connecting with like-minded individuals who are passionate about technology, travel, and personal growth. Whether you want to collaborate, share ideas, or just say hello, I'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-10 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-100 hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Get In Touch
            </a>
            <a
              href={`mailto:${author.social.linkedin}`}
              className="px-10 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-blue-600 hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Follow My Journey
            </a>
          </div>
        </div>
      </div>

      <div className="h-20"></div> {/* Spacer for footer */}
    </div>
  );
};

export default About;