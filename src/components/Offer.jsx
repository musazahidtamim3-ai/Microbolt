import React, { use } from 'react';
import Ofar from './Ofar';

const Offer = ({ offers }) => {
     const offerss = use(offers)
     return (
          <div className='max-w-300 mx-auto py-10'>
               <h1 className='text-center bangla-font text-4xl md:text-5xl font-semibold'> আমাদের অফারসমুহ</h1>
               <div className='grid grid-cols-1 md:grid-cols-3 gap-4 my-10 px-5 md:px-0'>
                    {
                         offerss.map((offer, index) => <Ofar key={index} offer={offer}></Ofar>)
                    }
               </div>
          </div>
     );
};

export default Offer;