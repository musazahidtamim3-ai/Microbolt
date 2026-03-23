import { LucideCircleCheck } from 'lucide-react';
import React from 'react';

const Ofar = ({ offer }) => {
     const { title, subtitle, description, benefits, terms, isPopular } = offer;
     return (
          <div className='bg-blue-950 px-8 py-5 border border-blue-900 rounded-xl'>
               {
                    isPopular === true ? <p className='bg-orange-500 px-3 py-1 w-20 text-center rounded-md mb-3 bangla-font font-medium'>{isPopular ? "জনপ্রিয়" : ""}</p> : null
               }
               <h1 className='bangla-font text-2xl font-semibold pb-1'>{title}</h1>
               <h3 className='bangla-font text-lg pb-3'>{`( ${subtitle} )`}</h3> 
               <p className='bangla-font pb-5'>{description}</p>
               <div>
                    {
                         benefits.map(benefit =>(
                              <div className='flex items-center gap-4 pb-2'>
                                   <LucideCircleCheck className='text-[#05ff16fc]'/>
                                   <p className='bangla-font'>{benefit}</p>
                              </div>)
                         )
                    }
               </div> 
               <p className='bangla-font pt-3'>{`( বি.দ্রঃ ${ terms } )`}</p>
          </div>
     );
};

export default Ofar;