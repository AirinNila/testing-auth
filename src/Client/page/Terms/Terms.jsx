import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

const Terms = () => {
    const navigate = useNavigate()
    const handleTerms = e => {
        e.preventDefault()
        const checkbox = e.target.checkbox.checked
        if(!checkbox){
            toast("Please Accept Terms And Conditions");
            return
        }
        document.getElementById('showroom-application-form').showModal()
        navigate('/createStore')
        
    }
    return (
        <div className='container mx-auto my-12 p-5'>
            <form onSubmit={handleTerms}>
                <h2 className='md:text-[2.15rem] text-[1.5rem] font-medium'>Terms & Conditions (Before Showroom Application Form)</h2>

                <div className='my-8 text-[#1C1C1E]'>
                    <p className=' leading-7'>
                        To ensure a smooth registration and approval process, you must provide valid and accurate information at all times. Any false or misleading data will result in rejection. A valid mobile number and email address are mandatory, and applicants are required to upload their Trade License, NID, or other necessary documents. All applications will be verified by the admin within 24–72 hours. In some cases, the admin may request additional documents or even a physical visit for confirmation.
                    </p>
                    <p className='my-5 leading-7'>
                        You are only allowed to list your own products or services, and any attempt to list fake, illegal, or restricted items will result in suspension. Advertisements must be submitted and approved separately through the Ad Form, and the admin holds full rights to approve or reject any advertisement. Payments for ads or premium services must be made via bKash, card, or bank transfer.
                    </p>
                    <p className='mt-5 leading-7'>
                        The admin also reserves the right to suspend or terminate accounts if the terms are violated. Please note that the Terms & Conditions are subject to change at any time.
                    </p>
                </div>
                <div className='flex justify-center gap-1.5'>
                    <input type="checkbox" name="checkbox" id="" />
                    <label htmlFor="checkbox">I have read and agree to the Terms & Conditions (Required)</label>
                </div>
                <input type="submit" value={'Proceed to Application Form'} className='btn w-full bg-[#007AFF] text-white rounded-full mt-4'/>
            </form>
            <ToastContainer />
        </div>
    );
};

export default Terms;