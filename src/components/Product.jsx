import React, { use } from 'react';
import Ponno from './Ponno';

const Product = ({ products }) => {
     const productss = use(products)
     return (
          <div className='my-20 max-w-300 mx-auto'>
               <h1 className='bangla-font text-center text-4xl md:text-5xl font-semibold'>আমাদের পণ্যসমূহ</h1>
               <div className='grid grid-cols-1 px-5 md:px-0 md:grid-cols-3 gap-4 mt-8'>
                    {
                         productss.map(product=><Ponno key={product.id} product={product}></Ponno>)
                    }
               </div>
               
          </div>
     );
};

export default Product;