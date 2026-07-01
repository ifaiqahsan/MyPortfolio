export default function Contact() {
  return (
    // Background is now a slightly darker warm beige (#F5EBE6) 
    // compared to the Hero's cream (#FDFBF7)
    <section id="contact" className="py-20 px-12 bg-[#3E2723] text-center">
      <h2 className="text-3xl font-bold text-[#FDFBF7] mb-6 uppercase tracking-widest">
        Let's Connect
      </h2>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {/* Email Card - Using white to create contrast against the darker background */}
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <h3 className="font-bold text-[#3E2723] mb-2 uppercase tracking-wider text-[11px]">Email</h3>
          <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=faiqahsan60@gmail.com&su=Portfolio%20Inquiry" 
            target="_blank" 
            rel="noreferrer"
            className="text-[#4E342E] font-medium hover:underline break-words text-sm"
          >
            faiqahsan60@gmail.com
          </a>
        </div>

        {/* GitHub Card */}
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <h3 className="font-bold text-[#3E2723] mb-2 uppercase tracking-wider text-[11px]">GitHub</h3>
          <a href="https://github.com/ifaiqahsan" target="_blank" rel="noreferrer" className="text-[#4E342E] font-medium hover:underline text-sm">
            @ifaiqahsan
          </a>
        </div>

        {/* LinkedIn Card */}
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <h3 className="font-bold text-[#3E2723] mb-2 uppercase tracking-wider text-[11px]">LinkedIn</h3>
          <a href="https://www.linkedin.com/in/faiq-ahsan-8a54b8356" target="_blank" rel="noreferrer" className="text-[#4E342E] font-medium hover:underline uppercase tracking-wide text-sm">
            View My Profile
          </a>
        </div>
      </div>
    </section>
  );
}