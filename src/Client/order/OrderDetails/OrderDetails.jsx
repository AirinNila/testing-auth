import React from "react";
import { RxCross2 } from "react-icons/rx";
import iphone from "../../../../public/images/others/iphone2.png";
import { TbCurrencyTaka } from "react-icons/tb";
import { GrNotes } from "react-icons/gr";
import { Link } from "react-router-dom";

const OrderDetails = () => {
  return (
    <div className="max-w-3xl border border-[#D1D1D6] rounded-2xl mx-auto my-8 px-4 md:px-6 py-6 bg-white">
      {/* Close button */}
      <div className="flex justify-end">
        <RxCross2 className="border rounded-full text-2xl px-1 cursor-pointer hover:bg-gray-100" />
      </div>

      {/* Order info */}
      <div className="border-b border-dashed pb-5">
        <h1 className="text-xl mb-3 font-semibold text-center md:text-left">
          Order Details
        </h1>

        {[
          ["Order ID:", "#ORD-2025-00045"],
          ["Order Date:", "03-Sep-2025"],
          [
            "Status:",
            <span
              key="status"
              className="orange-text orange-bg px-2 py-0.5 rounded-full text-sm"
            >
              Pending
            </span>,
          ],
          ["Payment:", "Unpaid (bkash)"],
        ].map(([label, value], i) => (
          <div
            key={i}
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#D1D1D6] py-2 text-sm md:text-base"
          >
            <p className="font-medium text-gray-700">{label}</p>
            <p className="text-gray-600">{value}</p>
          </div>
        ))}
      </div>

      {/* Product List */}
      <div className="mt-6 border-b border-dashed pb-5">
        <h1 className="text-lg font-semibold mb-4">Product List</h1>

        {[1, 2].map((item) => (
          <div
            key={item}
            className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-[#D1D1D6] pb-3 mb-4"
          >
            <div className="flex gap-4 items-center">
              <img className="w-20" src={iphone} alt="product" />
              <p className="font-medium text-gray-800">iPhone 16e</p>
            </div>
            <div className="flex justify-between sm:justify-end sm:gap-8 text-sm md:text-base">
              <p>Qty: 1</p>
              <p className="flex items-center">
                <TbCurrencyTaka /> 8,000
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="border-b border-dashed pb-5 mt-5 space-y-2">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#D1D1D6] py-2">
          <p>Subtotal:</p>
          <p className="flex items-center font-medium">
            <TbCurrencyTaka /> 9,200
          </p>
        </div>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#D1D1D6] py-2">
          <p>Shipping:</p>
          <p className="flex items-center">
            <TbCurrencyTaka /> 100
          </p>
        </div>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2">
          <p>Address:</p>
          <p className="text-gray-600 sm:text-right text-sm md:text-base">
            Abdur Rahman, Mirpur, Dhaka, 01791783401
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row justify-between mt-6 gap-4">
        <button className="flex justify-center items-center gap-2 py-3 rounded-full border red-text w-full hover:bg-red-50 transition">
          <RxCross2 className="red-text border rounded-full text-xl px-1" />
          Cancel
        </button>
        <Link to="/store/orderHistory">
        <button className="primary-bg flex items-center justify-center py-3 rounded-full gap-2 text-white w-full hover:opacity-90 transition">
          <GrNotes className="text-white" /> History
        </button>
        </Link>
      </div>
    </div>
  );
};

export default OrderDetails;
