"use client";

import React, { useState } from 'react';

export default function DogSitterInstructionForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const paymentMethod = formData.get("payment_method");

    if (!paymentMethod) {
      setStatus("Please select a payment method before submitting.");
      return;
    }

    setIsSubmitting(true);
    setStatus("Sending instructions...");

    formData.append("access_key", "6cc1d830-95f9-4d27-a338-62beb74f2741"); 

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("Form submitted successfully!");
        (e.target as HTMLFormElement).reset();
      } else {
        console.error("Error", data);
        setStatus("Something went wrong.");
      }
    } catch (error) {
      console.error("Error", error);
      setStatus("Something went wrong.");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1efe9] py-10 px-2 sm:px-6 lg:px-8 font-sans text-gray-900 flex justify-center">
      
      {/* Import Dancing Script for the Title */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
      `}} />

      {/* Main Container - The Yellow Background Frame */}
      <div className="w-full max-w-4xl bg-[#e3a034] p-3 md:p-5 rounded-[2rem] md:rounded-[3rem] shadow-2xl relative overflow-hidden">
        
        {/* Background "Spots" in the yellow area */}
        <div className="absolute top-[20%] left-[1%] w-16 h-20 bg-[#fdfbf5] rounded-[40%_60%_70%_30%] opacity-90 pointer-events-none"></div>
        <div className="absolute top-[35%] right-[2%] w-20 h-16 bg-[#fdfbf5] rounded-[60%_40%_30%_70%] opacity-90 pointer-events-none"></div>
        <div className="absolute bottom-[35%] left-[2%] w-12 h-24 bg-[#fdfbf5] rounded-[50%_50%_20%_80%] opacity-90 pointer-events-none"></div>
        <div className="absolute bottom-[10%] right-[3%] w-16 h-24 bg-[#fdfbf5] rounded-[30%_70%_50%_50%] opacity-90 pointer-events-none"></div>

        <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-4 md:gap-6">
          
          {/* Section 1: Top Profile & General Info */}
          <div className="bg-[#fdfbf5] p-6 md:p-10 shadow-sm relative" style={{ borderRadius: '40px 40px 100px 30px' }}>
            
            {/* Header Area */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-6">
              {/* Dog Avatar */}
              <div className="w-36 h-36 rounded-[2rem] border-[6px] border-[#e3a034] overflow-hidden bg-white shadow-md flex-shrink-0">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLsqklA9ZYOlkSdJxYE_-u3Oc6SMa0blicH4E5gplN_g&s" 
                  alt="Dog" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title Area */}
              <div className="text-center flex-grow flex flex-col items-center">
                <h1 className="text-6xl md:text-8xl text-[#d47b25] font-bold pb-2" style={{ fontFamily: "'Dancing Script', cursive", lineHeight: "1" }}>
                  Dog Sitter
                </h1>
                {/* Yellow Underline Replicating the Image */}
                <div className="w-3/4 md:w-full max-w-md h-1 bg-[#d47b25] rounded-full my-2"></div>
                <h2 className="text-lg md:text-xl font-bold tracking-widest text-[#3a352c] mt-1 uppercase">
                  Info / Instruction Sheet
                </h2>
              </div>

              {/* Paw Icon */}
              <div className="hidden md:block text-[#e3a034] pr-4">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-20 h-20 drop-shadow-sm">
                  <path d="M12 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5 3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5 7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-6-2c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm12 0c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                </svg>
              </div>
            </div>

            {/* General Info Inputs */}
            <div className="space-y-4 md:space-y-6">
              <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                <InlineInput label="Name" name="pet_name" className="flex-grow" required />
                <InlineInput label="Age" name="pet_age" className="w-full md:w-32" />
                <div className="flex items-baseline gap-3 font-bold text-[17px] text-[#3a352c]">
                  <span>Gender:</span>
                  <label className="flex items-center cursor-pointer font-normal text-black">
                    <input type="radio" name="pet_gender" value="Male" className="mr-1 w-4 h-4 text-[#d47b25] focus:ring-[#d47b25]" /> Male
                  </label>
                  <label className="flex items-center cursor-pointer font-normal text-black">
                    <input type="radio" name="pet_gender" value="Female" className="mr-1 w-4 h-4 text-[#d47b25] focus:ring-[#d47b25]" /> Female
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                <InlineInput label="DOB" name="pet_dob" className="w-full min-w-0" />
                <InlineInput label="Weight" name="pet_weight" className="w-full min-w-0" />
                <InlineInput label="Breed" name="pet_breed" className="w-full min-w-0" />
              </div>

              <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                <InlineInput label="Microchip No" name="microchip_no" className="flex-grow md:w-1/2" />
                <InlineInput label="Rabies VAC No" name="rabies_vac_no" className="flex-grow md:w-1/2" />
              </div>

              <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                <InlineInput label="License No" name="license_no" className="flex-grow md:w-1/2" />
                <InlineInput label="Allergies" name="allergies" className="flex-grow md:w-1/2" />
              </div>

              <div className="flex flex-col md:flex-row gap-4 md:gap-6 pt-2">
                <InlineInput label="Owner Number" name="owner_number" className="w-full md:w-1/2" required />
                <PaymentSelect label="Payment Method" name="payment_method" className="w-full md:w-1/2" required />
              </div>
            </div>
          </div>

          {/* Section 2: FEEDING */}
          <div className="relative">
            <SectionHeader title="FEEDING" icon="bowl" position="left" />
            <div className="bg-[#fdfbf5] p-6 md:p-8 pt-10 shadow-sm" style={{ borderRadius: '80px 30px 40px 100px' }}>
              <div className="space-y-4 md:space-y-6">
                <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                  <InlineInput label="Brand Name" name="brand_name" className="flex-grow md:w-1/2" />
                  <InlineInput label="Or" name="alt_brand_name" className="flex-grow md:w-1/2" />
                </div>
                
                <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                  <CheckboxInput label="Morning: Amount" name="morning_amount" className="flex-grow md:w-1/2" />
                  <InlineInput label="Treats" name="treats" className="flex-grow md:w-1/2" />
                </div>

                <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                  <CheckboxInput label="Afternoon: Amount" name="afternoon_amount" className="flex-grow md:w-1/2" />
                  <InlineInput label="Restriction" name="restriction" className="flex-grow md:w-1/2" />
                </div>

                <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                  <CheckboxInput label="Evening: Amount" name="evening_amount" className="flex-grow md:w-1/2" />
                </div>

                <div className="pt-2">
                  <InlineInput label="Medications" name="medications" className="w-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: VET INFO */}
          <div className="relative">
            <SectionHeader title="VET INFO" icon="cross" position="right" />
            <div className="bg-[#fdfbf5] p-6 md:p-8 pt-12 shadow-sm" style={{ borderRadius: '30px 100px 80px 30px' }}>
              <div className="space-y-4 md:space-y-6">
                <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                  <InlineInput label="Regular Vet" name="regular_vet" className="flex-grow md:w-1/2" />
                  <InlineInput label="Contact" name="regular_vet_contact" className="flex-grow md:w-1/2" />
                </div>
                <InlineInput label="Address" name="regular_vet_address" className="w-full" />

                <div className="flex flex-col md:flex-row gap-4 md:gap-6 pt-2">
                  <InlineInput label="Emergency Vet" name="emergency_vet" className="flex-grow md:w-1/2" />
                  <InlineInput label="Contact" name="emergency_vet_contact" className="flex-grow md:w-1/2" />
                </div>
                <InlineInput label="Address" name="emergency_vet_address" className="w-full" />

                <div className="pt-2">
                  <InlineInput label="Local Emergency No" name="local_emergency_no" className="w-full md:w-1/2" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Bottom Split Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 relative">
            
            {/* Activities Side */}
            <div className="relative">
              <div className="pl-6 mb-2">
                <SectionHeader title="ACTIVITIES:" icon="heart" position="inline" />
              </div>
              <div className="bg-[#fdfbf5] p-6 shadow-sm h-full" style={{ borderRadius: '50px 20px 30px 70px' }}>
                <div className="space-y-6 flex flex-col justify-center h-full pt-4">
                  <InlineInput label="Likes" name="activities_likes" className="w-full" />
                  <InlineInput label="Dislike" name="activities_dislikes" className="w-full" />
                  <InlineInput label="Place to Play" name="activities_place" className="w-full" />
                </div>
              </div>
            </div>

            {/* Dog Sitter Side */}
            <div className="relative mt-8 md:mt-0">
              <div className="pl-6 mb-2">
                <SectionHeader title="DOG SITTER:" icon="paw" position="inline" />
              </div>
              <div className="bg-[#fdfbf5] p-6 shadow-sm h-full" style={{ borderRadius: '20px 60px 70px 30px' }}>
                <div className="space-y-6 flex flex-col justify-center h-full pt-4">
                  <InlineInput label="Contact" name="sitter_contact" className="w-full" />
                  <InlineInput label="Address While Away" name="sitter_address" className="w-full" />
                </div>
              </div>
            </div>

          </div>

          {/* Submit Action Area */}
          <div className="pt-10 pb-2 flex flex-col items-center">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full md:w-1/2 bg-[#3f382f] hover:bg-[#2b261f] disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 text-xl tracking-wide border-2 border-[#fdfbf5]"
            >
              {isSubmitting ? "Submitting..." : "Submit Instructions"}
            </button>
            
            {status && (
              <p className={`mt-4 bg-white px-4 py-1 rounded-full text-center text-lg font-bold shadow-sm ${status.includes("successfully") ? "text-green-600" : "text-red-600"}`}>
                {status}
              </p>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}

/* --- Reusable Components --- */

function SectionHeader({ title, icon, position }: { title: string, icon: "bowl" | "cross" | "heart" | "paw", position: "left" | "right" | "inline" }) {
  const positionClass = 
    position === "left" ? "ml-6 -mb-4 relative z-20" : 
    position === "right" ? "mr-6 -mb-4 relative z-20 flex justify-end" : 
    "relative z-20";

  return (
    <div className={`${positionClass}`}>
      <div className="inline-flex items-center text-[#3a352c] bg-[#e3a034] px-2 rounded-xl">
        {icon === "bowl" && (
          <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
            <path d="M21.9 12.3l-1.5-3.3c-.3-.6-.8-1-1.5-1H5.1c-.7 0-1.2.4-1.5 1l-1.5 3.3c-.2.5 0 1.1.4 1.5.1.1.2.1.3.2L4 19c.2 1.1 1.2 2 2.4 2h11.1c1.2 0 2.2-.9 2.4-2l1.3-4.9c.1-.1.2-.2.3-.3.4-.4.6-1 .4-1.5zM8 4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v2H8V4z"/>
          </svg>
        )}
        {icon === "cross" && (
          <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
            <path d="M19 10h-5V5h-4v5H5v4h5v5h4v-5h5v-4z"/>
          </svg>
        )}
        {icon === "heart" && (
          <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        )}
        {icon === "paw" && (
          <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
             <path d="M12 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5 3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5 7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6z"/>
          </svg>
        )}
        <h3 className="font-serif font-bold text-2xl tracking-widest uppercase">{title}</h3>
      </div>
    </div>
  );
}

// Updated Input component to use items-baseline for perfectly neat text alignment
function InlineInput({ label, name, className = "", required = false }: { label: string, name: string, className?: string, required?: boolean }) {
  return (
    <div className={`flex w-full min-w-0 items-baseline font-bold text-[17px] ${className}`}>
      <label className="mr-2 whitespace-nowrap shrink-0 text-[#3a352c]">{label}:</label>
      <input 
        type="text" 
        name={name} 
        required={required}
        className="min-w-0 flex-grow border-b-[1.5px] border-[#3a352c] bg-transparent px-1 pb-0 font-normal text-black outline-none focus:border-[#d47b25]"
      />
    </div>
  );
}

function PaymentSelect({ label, name, className = "", required = false }: { label: string, name: string, className?: string, required?: boolean }) {
  return (
    <div className={`flex w-full min-w-0 items-baseline font-bold text-[17px] ${className}`}>
      <label className="mr-2 whitespace-nowrap shrink-0 text-[#3a352c]">{label}:</label>
      <div className="relative min-w-0 flex-grow">
        <select
          name={name}
          required={required}
          defaultValue=""
          className="w-full min-w-0 appearance-none border-b-[1.5px] border-[#3a352c] bg-transparent px-1 pr-8 pb-0 font-normal text-black outline-none focus:border-[#d47b25]"
        >
          <option value="" disabled hidden>
            Select
          </option>
          <option value="BTC">BTC</option>
          <option value="APPLE PAY">APPLE PAY</option>
          <option value="CHIME">CHIME</option>
          <option value="VENMO">VENMO</option>
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 fill-current text-[#3a352c]"
        >
          <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.14l3.71-3.91a.75.75 0 1 1 1.08 1.04l-4.25 4.47a.75.75 0 0 1-1.08 0L5.21 8.27a.75.75 0 0 1 .02-1.06z" />
        </svg>
      </div>
    </div>
  );
}

// Updated Checkbox input for neat alignment
function CheckboxInput({ label, name, className = "" }: { label: string, name: string, className?: string }) {
  return (
    <div className={`flex items-baseline font-bold text-[17px] ${className}`}>
      <label className="flex items-center whitespace-nowrap mr-2 text-[#3a352c] cursor-pointer">
        {/* Adjusted checkbox placement slightly so it aligns with the baseline naturally */}
        <input type="checkbox" className="mr-2 w-4 h-4 rounded-full appearance-none border-[1.5px] border-[#3a352c] checked:bg-[#d47b25] checked:border-[#d47b25] outline-none cursor-pointer self-center" />
        {label}
      </label>
      <input 
        type="text" 
        name={name} 
        className="flex-grow border-b-[1.5px] border-[#3a352c] bg-transparent outline-none px-1 focus:border-[#d47b25] font-normal text-black pb-0"
      />
    </div>
  );
}