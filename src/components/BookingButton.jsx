import React, { useState } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import AppointmentModal from './AppointmentModal';

export default function BookingButton({ 
  text = "Book Complete Assessment - ₹990/-", 
  className = "", 
  variant = "primary",
  location = "" 
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const baseClasses = "inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg";
  
  const variants = {
    primary: "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-3 text-base",
    secondary: "border-2 border-green-700 text-green-700 hover:bg-green-50 px-6 py-3 text-base",
    floating: "bg-gradient-to-r from-green-600 to-green-700 text-white p-2.5 sm:p-3 rounded-full shadow-2xl hover:shadow-3xl animate-pulse",
  };

  const buttonClasses = `${baseClasses} ${variants[variant]} ${className}`;

  return (
    <>
      <button 
        onClick={() => setIsModalOpen(true)}
        className={buttonClasses}
      >
        {variant === 'floating' ? (
          <Calendar className="w-5 h-5" />
        ) : (
          <>
            {text}
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </>
        )}
      </button>
      
      <AppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        defaultLocation={location}
      />
    </>
  );
}