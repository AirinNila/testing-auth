
import iphone from "../../../../public/images/others/iphoneImg.png";
import { TbCurrencyTaka } from "react-icons/tb";
import { RiDeleteBin6Line } from "react-icons/ri";
import { IoCartOutline } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

// --- Components for Different Views ---

// 1. Mobile/Tablet View: Card Layout (Smooth and Usable)
const WishlistItemCard = ({ item }) => (
  <div
    key={item.id}
    className="flex flex-col bg-white p-5 rounded-xl shadow-lg border border-gray-100"
  >
    <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
      <img src={item.image} className="w-20 h-20 object-contain" alt={item.name} />
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-gray-800">{item.name}</h2>
        <p className="text-sm text-gray-500 line-clamp-1">{item.description}</p>
        <div className="flex items-center gap-3">
            <p className="font-medium text-sm text-gray-600">Color:</p>
            <span className="primary-bg text-white px-2 py-0.5 text-xs rounded-full font-medium">
              {item.color}
            </span>
        </div>
      </div>
    </div>

    <div className="flex justify-between items-center pt-4">
      {/* Price and Status */}
      <div className="flex flex-col">
        <p className="text-xl font-extrabold text-blue-600 flex items-center">
          <TbCurrencyTaka className="text-2xl" /> {item.price}
        </p>
        <div 
          className={`px-3 py-0.5 rounded-full text-xs font-semibold mt-1 w-fit 
            ${item.status === "In Stock"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
            }`}
        >
          {item.status}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button 
          className="primary-bg text-white px-3 py-1 rounded-full text-sm font-semibold hover:opacity-90 flex items-center gap-1">
          <IoCartOutline /> Cart
        </button>
        <button 
          className="text-red-500 bg-gray-100 text-3xl p-1.5 rounded-full cursor-pointer hover:bg-red-100 hover:text-red-600"
        >
          <RiDeleteBin6Line />
        </button>
      </div>
    </div>
  </div>
);


// 2. Desktop View: Table Row Layout (High Data Density)
const WishlistItemRow = ({ item }) => (
  <div
    key={item.id}
    // Desktop Row Styling
    className="flex justify-between items-center bg-[#D1D1D61A] py-3 rounded-xl px-7 text-sm font-medium transition-all duration-300 hover:shadow-md"
  >
    {/* Product Info (Image + Name/Desc) */}
    <div className="flex items-center w-5/12">
      <img src={item.image} className="w-16 h-16 object-contain mr-4" alt={item.name} />
      <div className="flex-grow">
        <h1 className="text-lg font-semibold text-gray-800">{item.name}</h1>
        <p className="text-gray-500 text-xs">{item.description}</p>
      </div>
    </div>
    
    {/* Color */}
    <div className="w-1/12 flex justify-center">
      <span className="primary-bg text-white px-3 py-1 rounded-full text-xs font-medium">
        {item.color}
      </span>
    </div>

    {/* Price */}
    <div className="w-2/12 flex justify-center">
      <p className="text-lg font-bold flex items-center text-blue-600">
        <TbCurrencyTaka className="text-xl" /> {item.price}
      </p>
    </div>

    {/* Status (with your requested design) */}
    <div className="w-2/12 flex justify-center">
      <div 
        className={`px-3 py-0.5 rounded-full text-xs font-semibold
          ${item.status === "In Stock"
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
          }`}
      >
        {item.status}
      </div>
    </div>

    {/* Actions */}
    <div className="w-2/12 flex items-center justify-end gap-3 pl-4">
      <button className="primary-bg text-white px-3 py-1 rounded-full text-sm font-semibold hover:opacity-90 flex items-center gap-1">
        Add to Cart
      </button>
      <button 
        className="text-red-500 bg-gray-200 text-3xl p-1 rounded-full cursor-pointer hover:bg-red-100 hover:text-red-600"
        aria-label={`Remove ${item.name}`}
      >
        <RiDeleteBin6Line />
      </button>
    </div>
  </div>
);

// --- Main Wishlist Component ---

const Wishlist = () => {
  const wishlistItems = [
    { id: 1, name: "iPhone 16e", description: "Fresh picks - just landed in our store", color: "White", price: 8000, status: "In Stock", image: iphone, },
    { id: 2, name: "iPhone 16 Pro", description: "Limited edition available now", color: "Black", price: 9500, status: "In Stock", image: iphone, },
    { id: 3, name: "iPhone 16 Max", description: "Premium device for tech lovers", color: "Silver", price: 12000, status: "In Stock", image: iphone, },
    { id: 4, name: "iPhone 16 Mini", description: "Compact and powerful", color: "Pink", price: 7000, status: "In Stock", image: iphone, },
  ];

  return (
    <div className="container mx-auto my-12 p-4 sm:p-6 max-w-6xl">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b pb-3">
        Your Wishlist <span className="text-blue-600">({wishlistItems.length} Items)</span>
      </h1>

      {/* 1. Desktop View (Row/Table Layout) - Visible only on large screens */}
      <div className="hidden lg:block space-y-4">
        {/* Table Header (Optional but good for clarity) */}
        <div className="flex justify-between items-center px-7 py-2 text-gray-500 font-semibold border-b border-gray-300">
          <div className="w-5/12">Product</div>
          <div className="w-1/12 text-center">Color</div>
          <div className="w-2/12 text-center">Price</div>
          <div className="w-2/12 text-center">Availability</div>
          <div className="w-2/12 text-right">Actions</div>
        </div>
        {/* Item Rows */}
        {wishlistItems.map((item) => (
          <WishlistItemRow key={item.id} item={item} />
        ))}
      </div>

      {/* 2. Mobile/Tablet View (Card Layout) - Hidden on large screens */}
      <div className="lg:hidden grid grid-cols-1 gap-6 sm:grid-cols-2">
        {wishlistItems.map((item) => (
          <WishlistItemCard key={item.id} item={item} />
        ))}
      </div>

      {/* Footer Actions (Responsive) */}
      <div className="flex flex-col sm:flex-row gap-4 mt-10 p-5 bg-gray-50 rounded-lg shadow-inner">
        <Link to='/'>
        <button 
          className="blue-text w-full py-3 flex justify-center items-center gap-2 rounded-full font-semibold border-2 border-blue-400 transition duration-200 hover:bg-blue-50">
          Continue Shopping <FaArrowRight />
        </button>
        </Link>
        <button 
          className="primary-bg text-white w-full py-3 rounded-full font-semibold flex justify-center items-center gap-2 transition duration-200 hover:opacity-90 shadow-lg">
          <IoCartOutline className="text-xl" /> Proceed to Cart
        </button>
      </div>
    </div>
  );
};

export default Wishlist;