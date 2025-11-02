import React from "react";
import iphone from "../../../../public/images/others/iphoneImg.png";
import { TbCurrencyTaka } from "react-icons/tb";
import { FiPlus } from "react-icons/fi";
import { FaMinus } from "react-icons/fa6";
import { RiDeleteBin6Line } from "react-icons/ri";
import { IoCartOutline } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

const CartItems = () => {
  return (
    <div className="container mx-auto my-10 px-4">
      <h1 className="text-2xl font-semibold text-center md:text-left">
        Your Cart (4 Items)
      </h1>

      {/* --- Table for desktop --- */}
      <div className="hidden md:block overflow-x-auto mt-5">
        <table className="w-full border-collapse min-w-[600px]">
          <thead className="border-b border-[#D1D1D6]">
            <tr>
              <th className="pb-3 border-r border-[#D1D1D6]">Item</th>
              <th className="pb-3 border-r border-[#D1D1D6]">Price</th>
              <th className="pb-3 border-r border-[#D1D1D6]">Quantity</th>
              <th className="pb-3 border-r border-[#D1D1D6]">Total</th>
              <th className="pb-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {[1, 2].map((item) => (
              <tr key={item} className="bg-[#D1D1D61A]">
                <td className="py-4">
                  <div className="flex gap-6 items-center pr-3">
                    <img src={iphone} className="w-20" alt="" />
                    <div className="space-y-2">
                      <h1 className="text-xl font-semibold">iPhone 16e</h1>
                      <p className="text-sm">Fresh picks - just landed</p>
                      <div className="flex gap-2 items-center">
                        <p className="text-base font-medium">Color:</p>
                        <button className="primary-bg text-white px-2 py-0.5 rounded-full">
                          White
                        </button>
                      </div>
                    </div>
                  </div>
                </td>

                <td className="border-x border-[#D1D1D6] text-center">
                  <p className="text-lg flex justify-center items-center">
                    <TbCurrencyTaka className="text-xl" /> 8,000
                  </p>
                </td>

                <td className="border-r border-[#D1D1D6] text-center">
                  <div className="flex justify-center">
                    <div className="flex justify-between border border-[#D1D1D6] px-2 py-1 gap-2 rounded-full">
                      <button className="primary-bg text-white p-1 rounded-full">
                        <FiPlus />
                      </button>
                      <p>2</p>
                      <button className="primary-bg text-white p-1 rounded-full">
                        <FaMinus />
                      </button>
                    </div>
                  </div>
                </td>

                <td className="border-r border-[#D1D1D6] text-center">
                  <p className="text-lg flex justify-center items-center">
                    <TbCurrencyTaka className="text-xl" /> 8,000
                  </p>
                </td>

                <td className="text-center">
                  <RiDeleteBin6Line className="red-text bg-[#D1D1D61A] text-3xl p-2 mx-auto rounded-full cursor-pointer" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Card layout for mobile --- */}
      <div className="md:hidden mt-6 space-y-5">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="border border-[#D1D1D6] rounded-2xl p-4 space-y-3"
          >
            <div className="flex items-center gap-4">
              <img src={iphone} alt="" className="w-20" />
              <div>
                <h2 className="text-lg font-semibold">iPhone 16e</h2>
                <p className="text-sm text-gray-600">
                  Fresh picks - just landed
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-sm">Color: White</p>
              <p className="flex items-center font-medium">
                <TbCurrencyTaka /> 8,000
              </p>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center border border-[#D1D1D6] px-3 py-1 rounded-full gap-3">
                <button className="primary-bg text-white p-1 rounded-full">
                  <FiPlus />
                </button>
                <p>2</p>
                <button className="primary-bg text-white p-1 rounded-full">
                  <FaMinus />
                </button>
              </div>
              <RiDeleteBin6Line className="red-text bg-[#D1D1D61A] text-3xl p-2 rounded-full cursor-pointer" />
            </div>

            <div className="flex justify-between font-medium pt-2 border-t border-[#D1D1D6]">
              <p>Total</p>
              <p className="flex items-center">
                <TbCurrencyTaka /> 8,000
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* --- Summary Section --- */}
      <div className="flex justify-end mt-10">
        <div className="border border-[#D1D1D6] px-5 py-5 rounded-2xl w-full md:w-1/3 space-y-2 font-medium">
          <div className="flex justify-between border-b pb-2 border-[#D1D1D6]">
            <p>Product Name</p>
            <p>iPhone 16e</p>
          </div>
          <div className="flex justify-between border-b pb-2 border-[#D1D1D6]">
            <p>Color</p>
            <p>White</p>
          </div>
          <div className="flex justify-between border-b pb-2 border-[#D1D1D6]">
            <p>Price</p>
            <p className="flex items-center">
              <TbCurrencyTaka /> 118,000
            </p>
          </div>
          <div className="flex justify-between border-b pb-2 border-[#D1D1D6]">
            <p>Delivery</p>
            <p className="flex items-center">
              <TbCurrencyTaka /> 60
            </p>
          </div>
          <div className="flex justify-between border-b pb-2 border-[#D1D1D6]">
            <p>Subtotal</p>
            <p className="flex items-center">
              <TbCurrencyTaka /> 118,000
            </p>
          </div>
          <div className="flex justify-between border-b pb-2 border-[#D1D1D6]">
            <p>Total</p>
            <p className="flex items-center">
              <TbCurrencyTaka /> 118,060
            </p>
          </div>
        </div>
      </div>

      {/* --- Buttons --- */}
      <div className="flex flex-col md:flex-row gap-4 mt-10">
        <button className="blue-text w-full py-2 flex justify-center blue-border rounded-full">
          <p className="flex items-center gap-2">
            <IoCartOutline /> Continue Shopping
          </p>
        </button>
        <Link to="/store/orderDetails" className="w-full">
        <button className="primary-bg text-white w-full py-2 rounded-full flex justify-center">
          <p className="flex items-center gap-2">
            Proceed to Checkout <FaArrowRight />
          </p>
        </button>
        </Link>
      </div>
    </div>
  );
};

export default CartItems;
