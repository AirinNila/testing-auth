import React from 'react';
import banner from "../../../../public/images/aboutUsBanner.png"
import about1 from "../../../../public/images/aboutUsImg1.png"
import about2 from "../../../../public/images/AboutUsImg2.png"
import about3 from "../../../../public/images/aboutUsImg3.png"
import rect1 from "../../../../public/images/rectAbout1.png"
import rect2 from "../../../../public/images/rectAbout2.png"
import { FaShippingFast } from "react-icons/fa";
import { GiBoxUnpacking } from "react-icons/gi";
import { MdPayments } from "react-icons/md";
import { BsFillPatchCheckFill } from "react-icons/bs";


const AboutUs = () => {
    return (
        <div className='container mx-auto'>
          <div className=' my-10'>
              <img src={banner} alt="" />
           
          </div>

          <div className='flex gap-7'>
            <div className='flex items-center gap-4 px-5 py-2 border rounded-2xl border-[#D1D1D680] w-full'>
               <div>
                 <img className='w-20' src={rect1} alt="" />
               </div>
               <div>
                <h1 className='text-2xl border-b border-[#D1D1D680] pb-2 '>Our Mission</h1>
                <p className='text-[#636366]'>Provide quality products at the best price <br />
                    with full transparency
                </p>
               </div>
            </div>
            <div className='flex items-center gap-4 px-5 py-2 border rounded-2xl border-[#D1D1D680] w-full'>
               <div>
                 <img className='w-20' src={rect2} alt="" />
               </div>
               <div>
                <h1 className='text-2xl border-b border-[#D1D1D680] pb-2 '>Our Vission</h1>
                <p className='text-[#636366]'>To become Bangladesh’s most trusted e-commerce platform for <br />
                     gadgets, lifestyle, and daily needs.
                </p>
               </div>
            </div>
          </div>
            
            <div className='flex justify-between my-14'>
                <div className='flex items-center gap-3'>
                   <p className='bg-[#007AFF33] text-[#007AFF] px-2 py-2 rounded-full'><BsFillPatchCheckFill className='text-2xl' /></p>
                   <div>
                    <p>Official Warranty</p>
                    <p className='text-[#636366] text-sm'>1 Year Brand Warranty</p>
                   </div>
                   
                </div>
                <div className='flex items-center gap-3'>
                   <p className='bg-[#007AFF33] text-[#007AFF] px-2 py-2 rounded-full'><FaShippingFast className='text-2xl' /></p>
                   <div>
                    <p>Fast Delivery</p>
                    <p className='text-[#636366] text-sm'>Get your order in 48 hours</p>
                   </div>

                </div>
                <div className='flex items-center gap-3'>
                   <p className='bg-[#007AFF33] text-[#007AFF] px-2 py-2 rounded-full'><GiBoxUnpacking className='text-2xl' /></p>
                   <div>
                    <p>Easy Return</p>
                    <p className='text-[#636366] text-sm'>7 Days Return Policy</p>
                   </div>

                </div>
                <div className='flex items-center gap-3'>
                   <p className='bg-[#007AFF33] text-[#007AFF] px-2 py-2 rounded-full'><MdPayments className='text-2xl' /></p>
                   <div>
                    <p>Easy Return</p>
                    <p className='text-[#636366] text-sm'>7 Days Return Policy</p>
                   </div>

                </div>

            </div>

<div className='flex justify-between my-16'>
    <img src={about1} className='w-100 mb-30' alt="" />
    <img src={about2} className='w-100 mt-30' alt="" />
    <img src={about3} className='w-100 mb-30' alt="" />
</div>

        </div>
    );
};

export default AboutUs;