import React from "react";
// Import necessary React Icons
import { FaTruck, FaLock } from "react-icons/fa"; // Font Awesome for Truck and Lock
import { MdVerifiedUser } from "react-icons/md"; // Material Design for Verified/Shield
import { IoMdRefresh } from "react-icons/io"; // Ionicons for Refresh/Return

const Hero = () => {
  return (
    <section className="py-5">
      <div className="baseContainer flex flex-col gap-1 md:gap-2">
        
        {/* ========== Top Image Row ========== */}
        <div className="flex gap-1 md:gap-3">
          
          {/* Hero Mobile Image (60% width) */}
          <div className="relative w-[60%] aspect-video">
            <img
              src="/images/hero/hero_mobile.png"
              alt="Hero Mobile"
              style={{ objectFit: "cover", position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              className="rounded-lg"
            />
          </div>
          
          {/* Hero Watch Image (40% width) */}
          <div className="relative w-[40%] aspect-video">
            <img
              src="/images/hero/hero_watch.png"
              alt="Hero Watch"
              style={{ objectFit: "cover", position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              className="rounded-2xl"
            />
          </div>
        </div>
        
        {/* ========== Bottom Banner Row ========== */}
        <div className="flex gap-1 md:gap-3">
          
          {/* Best Offer Image (50% width) */}
          <div className="relative w-[50%] h-[80px] md:h-[200px]">
            <img
              src="/images/hero/best_offer.png"
              alt="Best Offer"
              style={{ objectFit: "cover", position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              className="rounded-lg"
            />
          </div>
          
          {/* Hero Today Image (50% width) */}
          <div className="relative w-[50%] h-[80px] md:h-[200px]">
            <img
              src="/images/hero/hero_today.png"
              alt="Hero Today"
              style={{ objectFit: "cover", position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              className="rounded-lg "
            />
          </div>
        </div>
        
        {/* ========== Feature Cards Row (React Icons) ========== */}
        <div className="grid md:grid-cols-4 grid-cols-2 gap-2 py-5">
          
          {/* Card 1: Official Warranty (Shield Icon) */}
          <div className="bg-blue-100/60 flex justify-center items-center py-5 px-2 gap-2 rounded-lg group">
            <div className="p-3 bg-white w-fit rounded-full">
              <MdVerifiedUser 
                className="transition-all duration-200 text-blue-500 text-3xl group-hover:scale-125" 
              />
            </div>
            <div className="flex flex-col">
              <h5 className="text-sm font-semibold">Official Warranty</h5>
              <p className="text-xs">1 Year Brand Warranty</p>
            </div>
          </div>

          {/* Card 2: Fast Delivery (Truck Icon) */}
          <div className="bg-green-100/60 flex justify-center items-center py-5 px-2 gap-2 rounded-lg group">
            <div className="p-3 bg-white w-fit rounded-full">
              <FaTruck 
                className="transition-all duration-200 text-green-500 text-3xl group-hover:scale-125" 
              />
            </div>
            <div className="flex flex-col">
              <h5 className="text-sm font-semibold">Fast Delivery</h5>
              <p className="text-xs">Get your order in 48 hours</p>
            </div>
          </div>

          {/* Card 3: Easy Return (Refresh Icon) */}
          <div className="bg-yellow-100/60 flex justify-center items-center py-5 px-2 gap-2 rounded-lg group">
            <div className="p-3 bg-white w-fit rounded-full">
              <IoMdRefresh 
                className="transition-all duration-200 text-yellow-500 text-3xl group-hover:scale-125" 
              />
            </div>
            <div className="flex flex-col">
              <h5 className="text-sm font-semibold">Easy Return</h5>
              <p className="text-xs">7 Days Return Policy</p>
            </div>
          </div>

          {/* Card 4: Secure Payment (Lock Icon) */}
          <div className="bg-purple-100/60 flex justify-center items-center py-5 px-2 gap-2 rounded-lg group">
            <div className="p-3 bg-white w-fit rounded-full">
              <FaLock 
                className="transition-all duration-200 text-purple-500 text-3xl group-hover:scale-125" 
              />
            </div>
            <div className="flex flex-col">
              <h5 className="text-sm font-semibold">Secure Payment</h5>
              <p className="text-xs">SSL Secured Checkout</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;