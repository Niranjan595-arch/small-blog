import React from 'react'

function Header() {
  return (
    <div className='flex flex-row fixed left-0 right-0 h-34 top-0 bg-gray-200'>
       <h2 className='text-black font-semibold ml-9 mt-9 '>NIRANJANTV</h2>

       <ul className='flex gap-9 ml-110 mt-9'>
        <li>Home</li>
        <li>About Us</li>
        <li>Contact Us</li>
       </ul>
       <button className='ml-60 cursor-pointer mb-6 mt-6 bg-red-700 text-white rounded-4xl  w-60 h-16'>SUBSCRIBE</button>
      
    </div>
  )
}

export default Header
