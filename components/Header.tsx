
import React from 'react';

interface HeaderProps {
  onSettingsClick: () => void;
  academicYearStart: number;
}

const Header: React.FC<HeaderProps> = ({ onSettingsClick, academicYearStart }) => {
  return (
    <header className="text-center p-4 bg-white rounded-lg shadow-md">
       <div className="flex justify-between items-center">
         <div className="w-10"></div> {/* Spacer */}
         <div className="flex-grow">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">SD IT NURUL KAUTSAR</h1>
            <h2 className="text-lg sm:text-xl text-gray-600">
              KALENDER PENDIDIKAN TAHUN PELAJARAN {academicYearStart}/{academicYearStart + 1}
            </h2>
         </div>
         <button 
           onClick={onSettingsClick} 
           className="p-2 rounded-full hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
           aria-label="Pengaturan"
         >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
           </svg>
         </button>
       </div>
    </header>
  );
};

export default Header;
