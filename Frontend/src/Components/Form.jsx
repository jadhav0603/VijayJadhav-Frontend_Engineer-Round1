import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";


const Form = () => {
  return (
    <div className='my-4 border border-gray-300 flex flex-col gap-3 p-5 rounded-lg '>
      <h1 className='font-bold text-2xl'>Make a query.</h1>
      <span> Get in touch by filling out the details below, and we'll connect you shortly !</span>
        <label className='font-semibold'>Full Name</label>
        <input className='p-4 border border-gray-300 rounded-lg' type='text' placeholder='Enter Input' />
        <label className='font-semibold'>Phone number</label>
        <input className='p-4 border border-gray-300 rounded-lg' type='text' placeholder='Enter Phone number' />
        <div>
        <input type='checkbox'/>
        <span>By Checking this box, you agree to our Terms, Privacy Policy and Services</span>
        </div>
        <button className='bg-[#104685] text-white w-full rounded-lg p-2'>Submit</button>
        <button className='bg-[#25d366] text-white w-full rounded-lg p-2'>
            <FontAwesomeIcon icon={faWhatsapp} />
            Whatsapp your enquiry</button>
    </div>
  )
}

export default Form
