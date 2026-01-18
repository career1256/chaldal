


// "use client";
// import React, { useState, useEffect } from "react"; // 1. Added useEffect
// import { Menu, Search, MapPin, ChevronDown, ChevronRight, HelpCircle, MessageSquare } from "lucide-react";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [showSearch, setShowSearch] = useState(false); // 2. State for search visibility

//   // 3. Effect to handle scroll logic
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 100) { // Shows search after scrolling 100px
//         setShowSearch(true);
//       } else {
//         setShowSearch(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const categories = [
//     { name: "Favourites", icon: "❤️" },
//     { name: "Winter Collection", icon: "❄️" },
//     { name: "Flash Sales", icon: "⚡" },
//     { name: "Food", icon: "🍱", hasSub: true },
//     { name: "Cleaning Supplies", icon: "🧼", hasSub: true },
//     { name: "Home & Kitchen", icon: "🍳", hasSub: true },
//     { name: "Fashion & Lifestyle", icon: "👜", hasSub: true },
//     { name: "Baby Care", icon: "🍼", hasSub: true },
//     { name: "Personal Care", icon: "🧴", hasSub: true },
//     { name: "Stationery & Office", icon: "🧺", hasSub: true },
//     { name: "Pet Care", icon: "🐱", hasSub: true },
//     { name: "Toys & Sports", icon: "⚽" },
//     { name: "Beauty & MakeUp", icon: "💄" },
//     { name: "Health & Wellness", icon: "🏥", hasSub: true },
//   ];

//   return (
//     <>
//       <nav className="bg-[#ffd670] px-4 py-2 md:py-3 sticky top-0 z-50 h-[60px] md:h-[70px] flex items-center">
//         <div className="w-full mx-auto grid grid-cols-3 items-center">
          
//           {/* 1. LEFT SIDE */}
//           <div className="flex items-center gap-2 md:gap-4">
//             <button 
//               onClick={() => setIsOpen(true)}
//               className="hover:bg-yellow-400 rounded-md p-1"
//             >
//               <Menu size={24} />
//             </button>
            
//             <div className="flex items-center gap-1 md:gap-2 cursor-pointer">
//               <div className="w-7 h-7 md:w-9 md:h-9 bg-pink-200 rounded-full flex items-center justify-center overflow-hidden">
//                  <span className="text-xl">🥚</span>
//               </div>
//               <span className="text-xl md:text-2xl font-bold text-gray-800 italic tracking-tight">Chaldal</span>
//             </div>
//           </div>

//           {/* 2. MIDDLE: Search Box (Conditional Visibility) */}
//           <div className={`hidden md:flex justify-center w-full transition-all duration-300 ${
//             showSearch ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
//           }`}>
//             <div className="relative w-full max-w-lg">
//               <input
//                 type="text"
//                 placeholder="Search for products..."
//                 className="w-full py-2 px-4 pr-10 rounded-md border-none focus:ring-2 focus:ring-pink-400 outline-none text-sm shadow-sm"
//               />
//               <Search className="absolute right-3 top-2.5 text-gray-400" size={18} />
//             </div>
//           </div>

//           {/* 3. RIGHT SIDE */}
//           <div className="flex items-center justify-end gap-2 md:gap-4">
//             <div className="hidden lg:flex items-center text-[#f05a5b] font-bold cursor-pointer gap-1">
//               <MapPin size={18} />
//               <span className="text-sm">Dhaka</span>
//               <ChevronDown size={14} />
//             </div>

//             <div className="hidden sm:flex items-center bg-white rounded-md p-0.5 border border-gray-200 overflow-hidden">
//               <button className="px-3 py-1 text-xs font-bold text-[#f05a5b]">EN</button>
//               <div className="w-[1px] h-4 bg-gray-200"></div>
//               <button className="px-3 py-1 text-xs font-bold text-gray-400 hover:text-gray-600">বাং</button>
//             </div>

//             <button className="bg-[#f05a5b] hover:bg-[#d94a4b] text-white px-5 py-2 rounded-md font-bold text-sm transition-all shadow-md">
//               Login
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* --- SIDEBAR OVERLAY (Kept same as your code) --- */}
//       <div 
//         className={`fixed inset-0 bg-black/40 z-[100] transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
//         onClick={() => setIsOpen(false)}
//       >
//         <div 
//           className={`w-[280px] h-full bg-white flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
//           onClick={e => e.stopPropagation()}
//         >
//           <div className="p-3 border-b flex items-center gap-3">
//              <button onClick={() => setIsOpen(false)}><Menu size={24} /></button>
//              <div className="flex items-center gap-1 italic font-bold text-xl">
//                <span className="text-2xl">🥚</span> Chaldal
//              </div>
//           </div>

//           <div className="flex-1 overflow-y-auto">
//             <div className="flex border-b">
//               <div className="flex-1 p-2 flex flex-col items-center border-r bg-[#f05a5b] text-white cursor-pointer">
//                 <span className="text-lg">🟡</span>
//                 <span className="text-[10px] font-bold">Grocery</span>
//               </div>
//               {/* ... other tabs ... */}
//             </div>

//             <ul className="py-2">
//               {categories.map((cat, index) => (
//                 <li key={index} className="px-4 py-2.5 flex items-center justify-between hover:bg-gray-50 cursor-pointer">
//                   <div className="flex items-center gap-3">
//                     <span className="text-lg">{cat.icon}</span>
//                     <span className="text-sm text-gray-700">{cat.name}</span>
//                   </div>
//                   {cat.hasSub && <ChevronRight size={14} className="text-gray-400" />}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="border-t flex text-center text-xs font-semibold">
//              <div className="flex-1 py-3 border-r flex items-center justify-center gap-2 hover:bg-gray-50 cursor-pointer">
//                <HelpCircle size={16} className="text-pink-400" /> Help
//              </div>
//              <div className="flex-1 py-3 flex items-center justify-center gap-2 hover:bg-gray-50 cursor-pointer">
//                <MessageSquare size={16} className="text-red-400" /> Complaint
//              </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Navbar;


// "use client";
// import { useState } from "react";

// export default function StudentForm() {
//   const [form, setForm] = useState({
//     first_name: "",
//     last_name: "",
//     class: "",
//     section: "",
//     roll_number: "",
//     date_of_birth: "",
//     gender: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const res = await fetch("/api/student", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });

//     const data = await res.json();
//     alert(data.message || "Error occurred");
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input name="first_name" placeholder="First Name" onChange={handleChange} />
//       <input name="last_name" placeholder="Last Name" onChange={handleChange} />
//       <input name="class" placeholder="Class" onChange={handleChange} />
//       <input name="section" placeholder="Section" onChange={handleChange} />
//       <input name="roll_number" type="number" placeholder="Roll Number" onChange={handleChange} />
//       <input name="date_of_birth" type="date" onChange={handleChange} />

//       <select name="gender" onChange={handleChange}>
//         <option value="">Select Gender</option>
//         <option value="Male">Male</option>
//         <option value="Female">Female</option>
//       </select>

//       <button type="submit">Submit</button>
//     </form>
//   );
// }
"use client";
import { useState } from "react";

export default function StudentForm() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    class: "",
    section: "",
    roll_number: "",
    date_of_birth: "",
    gender: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/student", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message || data.error || "Error occurred");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={form.first_name} name="first_name" placeholder="First Name" onChange={handleChange} />
      <input value={form.last_name} name="last_name" placeholder="Last Name" onChange={handleChange} />
      <input value={form.class} name="class" placeholder="Class" onChange={handleChange} />
      <input value={form.section} name="section" placeholder="Section" onChange={handleChange} />
      <input value={form.roll_number} name="roll_number" type="number" placeholder="Roll Number" onChange={handleChange} />
      <input value={form.date_of_birth} name="date_of_birth" type="date" onChange={handleChange} />

      <select value={form.gender} name="gender" onChange={handleChange}>
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <button type="submit">Submit</button>
    </form>
  );
}
