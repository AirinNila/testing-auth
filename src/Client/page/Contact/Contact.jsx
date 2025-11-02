import React from 'react';

import contactBanner from "../../../../public/images/contactBanner.png"
import map from "../../../../public/images/map.png"
import { PiMapPinArea } from "react-icons/pi";
import { FiPhone } from "react-icons/fi";
import { CiMail } from "react-icons/ci";
import { IoTimeOutline } from "react-icons/io5";
import { GrNotes } from "react-icons/gr";


const Contact = () => {
    return (
        <div className='container mx-auto'>
            <div className='my-10'>
                <img src={contactBanner} className='' alt="" />

            </div>

            <div className='md:grid md:grid-cols-3 grid-cols-1 gap-10 my-20'>
                <div className='col-span-2 '>
                    <img className='' src={map} alt="" />
                </div>

                <div className='border border-[#D1D1D680] col-span-1 px-5 py-5 rounded-2xl h-fit'>
                    <h1 className='text-3xl font-semibold'>Contact Information</h1>

                    <div className='border border-[#D1D1D680] px-3 py-4 rounded-2xl my-5'>
                        <div className='flex justify-between items-center border-b pb-2 my-4 border-[#D1D1D680]'>
                            <p className='flex items-center gap-2'><PiMapPinArea className='text-xl' /> Address</p>
                            <p className='text-sm'>House 12, Road 5, Mirpur, Dhaka</p>
                        </div>
                        <div className='flex justify-between items-center border-b pb-2 my-4 border-[#D1D1D680]'>
                            <p className='flex items-center gap-2'><FiPhone className='text-xl' /> Address</p>
                            <p className='text-sm'>House 12, Road 5, Mirpur, Dhaka</p>
                        </div>
                        <div className='flex justify-between items-center border-b pb-2 my-4 border-[#D1D1D680]'>
                            <p className='flex items-center gap-2'><CiMail className='text-xl' /> Address</p>
                            <p className='text-sm'>House 12, Road 5, Mirpur, Dhaka</p>
                        </div>
                        <div className='flex justify-between items-center border-b pb-2 my-3 border-[#D1D1D680]'>
                            <p className='flex items-center gap-2'><IoTimeOutline className='text-xl' /> Address</p>
                            <p className='text-sm'>House 12, Road 5, Mirpur, Dhaka</p>
                        </div>
                    </div>

                       <div>
                    <h1 className='text-3xl font-semibold'>Contact Form</h1>

                    <div className='border border-[#D1D1D680] px-4 py-5 space-y-4 rounded-2xl my-7'>
                     <div>
                           <p>Email <span className='text-red-400'>*</span></p>
                      <div className='relative'>
                          <input type="email" className='bg-[#E6DBFF] w-full
                         px-9 py-2 rounded-full mt-2' placeholder='Enter Your Email' />
                         <p className='absolute top-5 left-3'><CiMail /></p>
                      </div>
                     </div>
                     <div>
                           <p>Subject <span className='text-red-400'>*</span></p>
                      <div className='relative '>
                          <input type="email" className='bg-[#E6DBFF] w-full
                         px-9 py-2 rounded-full mt-2' placeholder='Enter Your Subject' />
                         <p className='absolute top-5 left-3'><GrNotes className='text-gray-500 text-sm' /></p>
                      </div>
                     </div>

                     <div>
                         <p>Message</p>
                      <textarea name="" placeholder='Message...' className='bg-[#E6DBFF] 
                      rounded-2xl px-3 py-3 w-full mt-2' rows={3} id=""></textarea>
</div>

<button className='text-white w-full py-2 bg-[#007AFF] rounded-full'>Send</button>
                    </div>

                </div>

                </div>

             
            </div>
        </div>
    );
};

export default Contact;