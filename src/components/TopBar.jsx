export default function TopBar() {
  return (
    <div className="bg-[#3E2723] text-[#D7CCCB] text-xs py-2 flex justify-center items-center font-sans">
      
      <div className="flex items-center gap-10">
        
        <div>WELCOME TO MY PORTFOLIO</div>

        <div className="flex">
          {/* Borders matched to a light navy for a subtle look */}
          <button className="px-4 hover:text-white transition border-r border-[#D7CCCB]">EN</button>
          <button className="px-4 hover:text-white transition border-r border-[#D7CCCB]">FR</button>
          <button className="pl-4 hover:text-white transition">ES</button>
        </div>
        
      </div>
      
    </div>
  );
}