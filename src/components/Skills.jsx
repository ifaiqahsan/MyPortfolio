import React from 'react';

const skills = [
  { name: 'React.js', level: '90%' },
  { name: 'JavaScript', level: '85%' },
  { name: 'Node.js', level: '80%' },
  { name: 'PostgreSQL', level: '75%' },
  { name: 'Tailwind CSS', level: '95%' },
  { name: 'Git/GitHub', level: '85%' },
];

const Skills = () => {
  return (
    // Updated background to a slightly darker shade than the hero section
    <section className="py-24 px-10 bg-[#F5F2ED] relative overflow-hidden">
      
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" 
           style={{backgroundImage: 'radial-gradient(#3E2723 1px, transparent 1px)', backgroundSize: '30px 30px'}}>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="text-5xl font-black text-[#3E2723] uppercase tracking-tighter">Technical Arsenal</h2>
          <div className="w-24 h-1.5 bg-[#4E342E] mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              // Custom Shadows and Border for that "Floating" look
              className="group p-8 bg-white border border-[#3E2723]/10 rounded-3xl 
                         shadow-[0_10px_30px_-5px_rgba(62,39,35,0.1)] 
                         hover:shadow-[0_20px_50px_-10px_rgba(62,39,35,0.2)] 
                         hover:border-[#3E2723]/30 transition-all duration-500 ease-out hover:-translate-y-3"
            >
              {/* Icon Placeholder - You can add react-icons here */}
              <div className="w-12 h-12 mb-6 rounded-2xl bg-[#FDFBF7] border border-[#3E2723]/5 flex items-center justify-center text-[#3E2723] group-hover:scale-110 transition-transform duration-300">
                <span className="font-black text-xl">{skill.name[0]}</span>
              </div>
              
              <h3 className="text-xl font-bold text-[#3E2723]">{skill.name}</h3>
              
              <div className="w-full bg-[#3E2723]/5 h-2 mt-6 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#5D4037] to-[#8D6E63] h-full rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: skill.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;