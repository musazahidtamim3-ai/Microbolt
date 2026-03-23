import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRightToBracket } from '@fortawesome/free-solid-svg-icons';
import { CircleX, TextAlignStart } from 'lucide-react';

const Navbar = () => {
     const [open,setOpen]= useState (false)
     return (
          <div className='relative'>
               <div className='flex justify-between mx-8 items-center shadow-xl'>
                    <span className='flex items-center gap-8' >
                         <div onClick={() => setOpen(!open)}>
                              {
                                   open ? <CircleX className='md:hidden'></CircleX>
                                        : <TextAlignStart className='md:hidden'></TextAlignStart>
                              }
                         </div>
                         <ul className={`md:hidden absolute bg-black/30 shadow-2xl px-10 py-6 font-semibold transition-all duration-1000 ease-in-out z-999 ${open ? "top-15 opacity-100 visible" : "-top-100 opacity-0 invisible"} text-white `}>
                              <li><a href="" className='bangla-font '>হোম</a></li>
                              <hr className='border border-[#f4f2f633]'/>
                              <li><a href="" className='bangla-font'>পণ্য</a></li>
                              <hr className='border border-[#f4f2f633]' />
                              <li><a href="" className='bangla-font'>জিজ্ঞাসা</a></li>
                              <hr className='border border-[#f4f2f633]' />
                              <li><a href="" className='bangla-font'>অফার</a></li>
                              
                         </ul>
                         <img className="block object-contain w-20 h-20" src="microbolt-01.svg" alt="Microbolt logo" style={{margin: 0, padding: 0}}/>
                    </span>
                    <ul className="hidden md:flex gap-8 font-semibold text-white">
                         <li><a href="" className='bangla-font'>হোম</a></li>
                         <li><a href="" className='bangla-font'>পণ্য</a></li>
                         <li><a href="" className='bangla-font'>জিজ্ঞাসা</a></li>
                         <li><a href="" className='bangla-font'>অফার</a></li>
                    </ul>
                    <div>
                         <button className='btn btn-error text-white bangla-font flex items-center justify-center'>সাইন ইন<FontAwesomeIcon icon={faArrowRightToBracket} /> </button>
                    </div>
               </div>
          </div>
     );
};

export default Navbar;