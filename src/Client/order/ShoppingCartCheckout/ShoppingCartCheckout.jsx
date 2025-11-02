import React from 'react';
import iphone from "../../../public/images/others/iphoneImg.png"
import { TbCurrencyTaka } from "react-icons/tb";
import { FiPlus } from "react-icons/fi";
import { FaMinus } from "react-icons/fa6";
import bkash from "../../../public/images/others/bkash.png"
import nagad from "../../../public/images/others/nagad.png"
import upay from "../../../public/images/others/upay.png"
import rocket from "../../../public/images/others/rocket.png"
import takepay from "../../../public/images/others/takaPay.png"
import { FaArrowRightLong } from "react-icons/fa6";


const ShoppingCartCheckout = () => {
    return (
        <div className='container mx-auto md:px-0 px-5 my-16'>
            {/* bread crumbs section */}
       
            <div className="breadcrumbs text-sm">
  <ul>
    <li><a>Home</a></li>
    <li><a>Shop</a></li>
    <li>Iphone</li>
    <li>Shopping cart</li>
  </ul>
</div>
{/* phon section */}

<div className='flex justify-between items-center px-10 mt-10 border-b border-[#D1D1D6] pb-7'>
  <div className='flex gap-30 items-center'>
      <div>
        <img src={iphone} className='w-50' alt="" />

    </div>
    <div className='space-y-2'>
        <h1 className='text-2xl font-semibold'>iPhone 16e</h1>
        <p>Fresh picks - just landed in our store</p>
        <div className='flex gap-5'>
            <p className='text-xl font-medium'>Color:</p>
            <button className='primary-bg text-white px-2 py-0.5 rounded-full'>White</button>
        </div>
    </div>
  </div>
    <div className='space-y-4'>
        <p className='text-2xl font-semibold flex items-center'><TbCurrencyTaka className='text-2xl' /> 11999</p>
        <div className='flex justify-between border border-[#D1D1D6] p-2 gap-2 rounded-full'>
            <p className='primary-bg text-white text-xl py-1 px-1 rounded-full'><FiPlus /></p>
            <p className='text-xl'>2</p>
            <p className='primary-bg text-white text-xl py-1 px-1 rounded-full'><FaMinus /></p>
        </div>

    </div>
    
</div>
{/* shipping section */}
            <div className='mt-10'>
<h1 className='text-2xl font-semibold'>Shipping</h1>

{/* form here */}
<div>
             <form className='mt-7'>
                <div className='md:flex gap-5 mt-5'>
                <div className='w-full'>
                   <p className='text-lg mb-2'>Full Name</p>
                    <input type="text" placeholder='Enter Your Name' 
                    className='bg-[#D1D1D61A] border border-[#D1D1D6] outline-none w-full px-5  py-3 rounded-3xl placeholder:text-[#D1D1D6]' />
                </div>
                  <div className='w-full'>
                   <p className='text-lg mb-2'>District</p>
                    <input type="text" placeholder='Enter Your District' 
                    className='bg-[#D1D1D61A] border border-[#D1D1D6] outline-none w-full px-5  py-3 rounded-3xl placeholder:text-[#D1D1D6]' />
                </div>
               </div>
               <div className='md:flex gap-5 mt-5'>
                <div className='w-full'>
                   <p className='text-lg mb-2'>Upazila/Thana</p>
                    <input type="text" placeholder='Enter Your Upazila/Thana' 
                    className='bg-[#D1D1D61A] border border-[#D1D1D6] outline-none w-full px-5  py-3 rounded-3xl placeholder:text-[#D1D1D6]' />
                </div>
                  <div className='w-full'>
                   <p className='text-lg mb-2'>Adress</p>
                    <input type="text" placeholder='Enter Your Adress' 
                    className='bg-[#D1D1D61A] border border-[#D1D1D6] outline-none w-full px-5  py-3 rounded-3xl placeholder:text-[#D1D1D6]' />
                </div>
               </div>

                 <div className='md:flex gap-5 mt-5'>
                <div className='w-full'>
                   <p className='text-lg mb-2'>Mobile</p>
                    <input type="number" placeholder='Enter your mobile number' 
                    className='bg-[#D1D1D61A] border border-[#D1D1D6] outline-none w-full px-5  py-3 rounded-3xl placeholder:text-[#D1D1D6]' />
                </div>
                  <div className='w-full'>
                   <p className='text-lg mb-2'>Email</p>
                    <input type="email" placeholder='Enter your email' 
                    className='bg-[#D1D1D61A] border border-[#D1D1D6] outline-none w-full px-5  py-3 rounded-3xl placeholder:text-[#D1D1D6]' />
                </div>
               
               </div>
              <div className='mt-5'>
                 <p className='text-lg mb-2'>Comment</p>
                <textarea placeholder='Comment' rows='5' className='border border-[#D1D1D6]
                rounded-2xl py-3 px-3 w-full outline-none  bg-[#D1D1D61A]' name="name" id=""></textarea>
              </div>
             </form>
</div>
            </div>

            {/* payment section */}
            <div className='mt-10'>
              <h1 className='text-2xl mb-4 font-semibold'>Payment</h1>
              <div className='border border-[#D1D1D6] px-5 py-5 rounded-2xl'>
                <p className='blue-text text-lg font-medium mb-2'>
                  Select a payment method
                </p>
                <div className='flex gap-4 border-b border-[#D1D1D6] pb-2'>
                <span>  <input type="radio"   className='mr-1' /> <span className='text-base'>Cash On Delivery</span></span>
                <span>  <input type="radio" className='mr-1'  /> <span className='text-base'>Online Payment</span></span>
                <span>  <input type="radio" className='mr-1'  /> <span className='text-base'>POS On Delivery</span></span>
                
                </div>
                <div className='flex gap-5 items-center mt-4'>
                 <p> We Accept:</p>
                 <img className='w-20' src={bkash} alt="" />
                 <img className='w-20' src={nagad} alt="" />
                 <img className='w-20' src={upay} alt="" />
                 <img className='w-20' src={rocket} alt="" />
                 <img className='w-20' src={takepay} alt="" />

                </div>
              </div>
            </div>

            {/* review form */}
            <div className='mt-10 w-full '>
              <h1 className='text-2xl font-semibold mb-5'>Review & Confirm</h1>
              <div className='md:flex gap-5'>
                <div className='w-full rounded-2xl px-5 py-7 border  border-[#D1D1D6] md:mb-0 mb-10'>
                  <div className='flex justify-between  border-b border-[#D1D1D6]    py-2'>
                    <p>Full Name</p>
                    <p>Cody Fisher</p>
                  </div>
                  <div className='flex justify-between  border-b border-[#D1D1D6]  py-2'>
                    <p>District</p>
                    <p>Dhaka</p>
                  </div>
                  <div className='flex justify-between  border-b border-[#D1D1D6]  py-2'>
                    <p>Address</p>
                    <p>Mirpur</p>
                  </div>
                  <div className='flex justify-between  border-b border-[#D1D1D6]  py-2'>
                    <p>Upazilla/Thana</p>
                    <p>Mirpur</p>
                  </div>
                  <div className='flex justify-between  border-b border-[#D1D1D6]  py-2'>
                    <p>Mobile</p>
                    <p>01789457804</p>
                  </div>
                  <div className='flex justify-between  border-b border-[#D1D1D6]  py-2'>
                    <p>Email</p>
                    <p>Example@gmail.com</p>
                  </div>

                </div>
                <div className='w-full rounded-2xl px-5 py-7 border  border-[#D1D1D6]'>
                   <div className='flex justify-between  border-b border-[#D1D1D6] py-2'>
                    <p>Product Name</p>
                    <p>iPhone 16e</p>
                  </div>
                   <div className='flex justify-between  border-b border-[#D1D1D6] py-2'>
                    <p>Color</p>
                    <p>White</p>
                  </div>
                   <div className='flex justify-between  border-b border-[#D1D1D6] py-2'>
                    <p>Price</p>
                    <p className='flex items-center'> 118,000 <TbCurrencyTaka/></p>
                  </div>
                  <div className='flex justify-between  border-b border-[#D1D1D6] py-2'>
                    <p>Delivery</p>
                   <p className='flex items-center'> 60 <TbCurrencyTaka/></p>
                  </div>
                  <div className='flex justify-between  border-b border-[#D1D1D6] py-2'>
                    <p>Sub-Total</p>
                     <p className='flex items-center'> 118,000 <TbCurrencyTaka/></p>
                  </div>
                  <div className='flex justify-between  border-b border-[#D1D1D6] py-2'>
                    <p>Total</p>
                     <p className='flex items-center'> 118,060 <TbCurrencyTaka/></p>
                  </div>

                </div>
              </div>
              <div className='flex justify-center gap-3 mt-7'>
                  <input type="checkbox" />
                  <p>I agree to Terms & Privacy</p>
                 
              </div>
               <button className='w-full primary-bg text-white py-2 mt-5 rounded-full flex gap-3 items-center justify-center'>Confirm Order <FaArrowRightLong /></button>
              </div>

        </div>
    );
};

export default ShoppingCartCheckout;