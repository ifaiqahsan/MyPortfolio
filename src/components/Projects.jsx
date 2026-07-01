import React from 'react';

const projects = [
  { 
    id: 1, 
    title: 'POPKORN', 
    description: 'FULL STACK MOVIE TICKETING SYSTEM', 
    image: 'https://tse4.mm.bing.net/th/id/OIP.aU_VnMXhUVC8cwzsiY4LbgHaFZ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    githubLink: 'https://github.com/ifaiqahsan/PopKorn-Task4-FullStackIntegration'
  },
  { 
    id: 2, 
    title: 'PAKIFLOW', 
    description: 'MODERN AI APP', 
    image: 'https://leotek.com/wp-content/uploads/2024/02/%E6%9C%AA%E5%91%BD%E5%90%8D%E8%A8%AD%E8%A8%88-2025-02-19T145113.775.jpg',
    githubLink: 'https://github.com/ifaiqahsan' 
  },
  { 
    id: 3, 
    title: 'WEDSYNC', 
    description: 'WEB APPLICATION FOR MARRIAGES', 
    image: 'https://img.freepik.com/premium-photo/elegant-white-banquet-hall-wedding-decor-interior-delights_839035-1249172.jpg?w=1060',
    githubLink: 'https://github.com/ifaiqahsan' 
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-10 bg-[#fcf9f6]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl font-extrabold text-[#4a3728] tracking-tight">TOP PROJECTS</h2>
          <div className="w-24 h-1.5 bg-[#4a3728] mt-4 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {projects.map((project) => (
            <a 
              key={project.id} 
              href={project.githubLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer block"
            >
              {/* Image with zoom animation on hover */}
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105 filter sepia-[.4] brightness-[0.9] contrast-[1.1] grayscale-[0.2]" 
              />
              
              {/* Text container: Always visible (removed opacity-0 and group-hover:opacity-100) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#4a3728]/90 via-[#4a3728]/20 to-transparent p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                <p className="text-sm text-gray-200 mt-2">{project.description}</p>
                <span className="text-xs text-white/70 mt-4 underline font-medium">VIEW ON GITHUB</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;