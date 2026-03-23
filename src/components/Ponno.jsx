import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping} from '@fortawesome/free-solid-svg-icons';

const Ponno = ({ product }) => {
     console.log(product)
     const { title, description, category, estimated_price, image } = product;
     let categoryClass="badge-outline"
     if (category === "Home Appliances") {
          categoryClass = "badge-outline badge-success"
     }
     else if (category === "Gadgets") {
          categoryClass = "badge-outline badge-info"
     }
     else{
          categoryClass = "badge-outline badge-warning"
     }
     return (
          <div className=' bg-blue-950 rounded-md border border-blue-900'>
               <img className='w-full h-60 md:h-80 p-5' src={image} alt="" />
               <div className='px-5 pb-5'>
                    <h3 className='text-lg md:text-2xl bangla-font font-semibold pb-3 max-w-90'>{title}</h3>
                    <p className='bangla-font pb-3'>{description}</p>
                    <p className={`bangla-font mb-5 badge ${categoryClass}`}>{category}</p>
                    <div className='flex justify-between items-center'>
                         <p className='bangla-font text-[#40fc07] text-xl font-medum'>{estimated_price}</p>
                         <button className='bangla-font btn btn-primary flex items-center'><FontAwesomeIcon icon={faCartShopping}/> কার্টে যোগ করুন</button>
                    </div>
               </div>
          </div>
     );
};

export default Ponno;