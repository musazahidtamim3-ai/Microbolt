import React from 'react';

const TempHome = () => {
     return (
          <div className="relative w-full min-h-screen bg-[url('/bg-home-2.png')] md:bg-[url('/bg-home.png')] bg-cover bg-center bg-no-repeat">

               <div className='max-w-300 min-h-screen mx-auto flex pt-12 md:pt-0 px-5 md:px-0'>
                    <div className='mx-auto md:mx-0 h-65 md:my-auto bg-[#f3f5f734] px-10 py-5 border border-amber-50 rounded-md'>
                         <h1 className='bangla-font text-3xl mb-5'>দৈনন্দিন জীবন সহজ করুন <br />মাইক্রোবল্ট এর সাথে</h1>
                         <p className='bangla-font '>কম বাজেটে সেরা সব ইউনিক গেজেট,
                              যা আপনার <br />কাজকে করবে দ্রুত আর জীবনকে আরও আধুনিক।</p>
                         <div className='flex gap-4 mt-5'>
                              <button className='btn btn-success bangla-font'>কালেকশন দেখুন</button>
                              <button className='btn btn-primary bangla-font'>অফারগুলো জানুন</button>
                         </div>
                    </div>
               </div>

          </div>
     );
};

export default TempHome;