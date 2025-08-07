import React from 'react';
import { Code, Globe, Zap, Shield, Users, Github, Linkedin, Mail } from 'lucide-react';

const Overview = () => {
  const features = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "HTTP/1.1 Support",
      description: "Full implementation of HTTP/1.1 protocol with GET, POST, and DELETE methods"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "CGI Integration",
      description: "Support for Common Gateway Interface with Python and Bash scripts"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "High Performance",
      description: "Built with C++ using sockets and poll() for efficient request handling"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Error Handling",
      description: "Custom error pages, proper status codes, and robust error management"
    }
  ];

  const technologies = [
    "C++", "Sockets", "HTTP/1.1", "poll()", "CGI", "Python", "Bash", "Autoindex", "Cookies", "File Upload"
  ];

  const challenges = [
    {
      title: "Socket Programming",
      description: "Learning low-level network programming and handling multiple client connections efficiently."
    },
    {
      title: "HTTP Protocol Implementation", 
      description: "Understanding and implementing HTTP/1.1 specifications from scratch."
    },
    {
      title: "Memory Management",
      description: "Careful memory allocation and deallocation in C++ to prevent leaks and crashes."
    },
    {
      title: "Concurrency Handling",
      description: "Using poll() to handle multiple simultaneous connections without blocking."
    }
  ];

  const teamMembers = [
    {
      name: "John Doe",
      role: "Lead Developer",
      contribution: "HTTP Parser & Core Server Logic",
      github: "https://github.com/johndoe",
      linkedin: "https://linkedin.com/in/johndoe",
      email: "john@example.com"
    },
    {
      name: "Jane Smith", 
      role: "Backend Engineer",
      contribution: "CGI Implementation & File Handling",
      github: "https://github.com/janesmith",
      linkedin: "https://linkedin.com/in/janesmith",
      email: "jane@example.com"
    },
    {
      name: "Alex Johnson",
      role: "Systems Developer",
      contribution: "Socket Programming & Concurrency",
      github: "https://github.com/alexjohnson",
      linkedin: "https://linkedin.com/in/alexjohnson", 
      email: "alex@example.com"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Webserv
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          A high-performance HTTP/1.1 server built from scratch in C++ as part of the 42 Network curriculum. 
          Supporting modern web features with efficient socket programming.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="#features" 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Learn More
          </a>
          <a 
            href="/test" 
            className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium"
          >
            Test Server
          </a>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <div className="text-blue-600 mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Technologies Used</h2>
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
          <div className="flex flex-wrap gap-3 justify-center">
            {technologies.map((tech, index) => (
              <span 
                key={index}
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Challenges & Learning</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {challenges.map((challenge, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{challenge.title}</h3>
              <p className="text-gray-600">{challenge.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          <Users className="w-8 h-8 inline-block mr-2 text-blue-600" />
          Meet the Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 transform hover:-translate-y-1">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.contribution}</p>
              </div>
              <div className="flex justify-center space-x-3">
                <a 
                  href={member.github}
                  className="text-gray-400 hover:text-gray-900 transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href={member.linkedin}
                  className="text-gray-400 hover:text-blue-600 transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href={`mailto:${member.email}`}
                  className="text-gray-400 hover:text-green-600 transition-colors duration-200"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Overview;