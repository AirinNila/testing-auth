import React, { useState } from 'react';
import { CiShop } from "react-icons/ci";
import { FaPhone } from "react-icons/fa";
import { PiCirclesFourBold } from "react-icons/pi";
import { CiMail } from "react-icons/ci";
import { MdAddBusiness } from "react-icons/md";
import { ImLocation2 } from "react-icons/im";
import { CgProfile } from "react-icons/cg";
import { IoMdCloseCircleOutline } from "react-icons/io";

const ShowroomApplicationForm = () => {
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };
    return (
        <div>

            <dialog id="showroom-application-form" className="modal">
                <div className="modal-box">
                    <div className="container mx-auto p-6 rounded-lg">
                        <div className='flex justify-between'>
                            <h2 className="text-[#1C1C1E] md:text-[1.5rem] text-[1rem] font-medium">Showroom Application Form</h2>
                            <div className="modal-action">
                        <form method="dialog">
                            <button className="cursor-pointer"><span><IoMdCloseCircleOutline className='text-2xl'/></span></button>
                        </form>
                    </div>
                        </div>

                        <form className="">
                            <div className="md:grid space-y-2  md:grid-cols-2 gap-5">
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">Showroom Name</legend>
                                    <label className="input validator rounded-full w-full">
                                        <CiShop />
                                        <input className="" type="text" placeholder="Example Traders" required />
                                    </label>

                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">Owner Name</legend>
                                    <label className="input validator w-full rounded-full">
                                        <CgProfile />
                                        <input className="" type="text" placeholder="Abdur Rahman" required />
                                    </label>

                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">Phone Number</legend>
                                    <label className="input validator w-full rounded-full">
                                        <FaPhone />
                                        <input className="" type="number" placeholder="01XXXXXXXX" required />
                                    </label>

                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">Email</legend>
                                    <label className="input validator w-full rounded-full">
                                        <CiMail />
                                        <input className="" type="email" placeholder="example@mail.com" required />
                                    </label>

                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">Trade License No.</legend>
                                    <label className="input validator w-full rounded-full">
                                        <PiCirclesFourBold />
                                        <input className="" type="text" placeholder="XXXXXXX" required />
                                    </label>
                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">TIN</legend>
                                    <label className="input validator w-full rounded-full">
                                        <PiCirclesFourBold />
                                        <input className="" type="text" placeholder="TINXXXXXXX" required />
                                    </label>
                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">Address</legend>
                                    <label className="input validator w-full rounded-full">
                                        <ImLocation2 />
                                        <input className="" type="text" placeholder="Street 01, Road 21 " required />
                                    </label>
                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend  font-medium text-lg">District</legend>
                                    <select defaultValue="District" className="select  w-full rounded-full">
                                        <ImLocation2 />
                                        <option disabled={true}>District</option>
                                        <option>Dhaka</option>
                                        <option>Gazipur</option>
                                        <option>Sylhet</option>
                                    </select>
                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">Thana</legend>
                                    <label className="input validator w-full rounded-full">
                                        <ImLocation2 />
                                        <input className="" type="text" placeholder="Street 01, Road 21 " required />
                                    </label>
                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">Union/Ward</legend>
                                    <label className="input validator w-full rounded-full">
                                        <ImLocation2 />
                                        <input className="" type="text" placeholder="Ward 01" required />
                                    </label>
                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">Business Type</legend>
                                    <label className="input validator w-full rounded-full">
                                        <MdAddBusiness />
                                        <input className="" type="text" placeholder="Example: Grocery" required />
                                    </label>
                                </fieldset>
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend font-medium text-lg">Showroom Size</legend>
                                    <label className="input validator w-full rounded-full">
                                        <CiShop />
                                        <input className="" type="text" placeholder="Example: Medium" required />
                                    </label>
                                </fieldset>
                                <div className="col-span-2">
                                    <div>
                                        <h2 className="mb-1 font-medium text-lg">Document Upload</h2>
                                        <p className="text-sm text-[#8E8E93] mb-4">Trade License/Nid/Shop Photo</p>

                                        {/* Drag and Drop Box */}
                                        <label
                                            htmlFor="file-upload"
                                            onDragEnter={handleDrag}
                                            onDragOver={handleDrag}
                                            onDragLeave={handleDrag}
                                            onDrop={handleDrag}
                                            className={`flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl cursor-pointer transition
          ${dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50 hover:bg-gray-100"}
        `}
                                        >
                                            {/* Icon */}
                                            <svg
                                                className="w-10 h-10 text-gray-400 mb-2"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                            </svg>

                                            <p className="text-gray-600">
                                                <span className="font-medium text-blue-600">Browse files</span> or drag & drop
                                            </p>
                                            <p className="text-xs text-gray-400 mt-1">PNG, JPG, PDF up to 5MB</p>

                                            <input id="file-upload" type="file" className="hidden" multiple />
                                        </label>

                                        <div className="w-full mt-5 mx-auto">
                                            <label
                                                htmlFor="notes"
                                                className="block text-sm font-medium text-gray-700 mb-2"
                                            >
                                                Additional Notes
                                            </label>

                                            <textarea
                                                id="notes"
                                                name="notes"
                                                rows="4"
                                                placeholder="Description"
                                                className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-gray-700 shadow-sm placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                            />
                                        </div>

                                        {/* Submit Button */}
                                        <button
                                            type="submit"
                                            className="mt-6 w-full py-2 px-4 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition"
                                        >
                                            Submit Application
                                        </button>
                                    </div>
                                    <p className="text-center text-[#1C1C1E] mt-2 text-sm">Required fields | After submission, Admin verification 24–72 hours</p>
                                </div>
                            </div>
                        </form>

                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default ShowroomApplicationForm;