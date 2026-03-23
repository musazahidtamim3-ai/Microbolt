import React from 'react';

const Faq = () => {
     return (
          <div className='max-w-300 mx-auto pt-10 my-10 px-5 md:px-0'>
               <h1 className='text-center bangla-font text-4xl md:text-5xl font-semibold'>সাধারণ জিজ্ঞাসাবলী</h1>
               <div className='mt-10 flex flex-col gap-4'>
                    <div tabIndex={0} className="collapse collapse-arrow bg-blue-950 border-base-300 border">
                         <div className="collapse-title font-semibold bangla-font"> আপনাদের ডেলিভারি সিস্টেম কী?</div>
                         <div className="collapse-content text-sm bangla-font">
                              আমরা সারা বাংলাদেশে কুরিয়ার সার্ভিসের মাধ্যমে হোম ডেলিভারি নিশ্চিত করি। আপনার অর্ডার কনফার্ম হওয়ার পর আমাদের টিম প্রোডাক্টটি সুন্দরভাবে প্যাকিং করে আপনার ঠিকানায় পাঠিয়ে দেয়।
                         </div>
                    </div>
                    <div tabIndex={1} className="collapse collapse-arrow bg-blue-950 border-base-300 border">
                         <div className="collapse-title font-semibold bangla-font">ডেলিভারি চার্জ কত এবং টাকা কীভাবে দেবো?</div>
                         <div className="collapse-content text-sm bangla-font">
                              ফেনীর ভেতরে ডেলিভারি চার্জ ৭০ টাকা এবং ফেনীর বাইরে সারা বাংলাদেশে ১৩০ টাকা (কুরিয়ার সার্ভিস ফি অনুযায়ী)। আপনি চাইলে অগ্রিম পেমেন্ট করতে পারেন অথবা প্রোডাক্ট হাতে পেয়ে কুরিয়ারের কাছে Cash on Delivery-তেও টাকা পরিশোধ করতে পারেন।
                         </div>
                    </div>
                    <div tabIndex={2} className="collapse collapse-arrow bg-blue-950 border-base-300 border">
                         <div className="collapse-title font-semibold bangla-font">কুরিয়ারের মাধ্যমে প্রোডাক্ট কি সাবধানে পৌঁছাবে?</div>
                         <div className="collapse-content text-sm bangla-font">
                              অবশ্যই! আমরা প্রতিটি প্রোডাক্ট বাবল র‍্যাপ এবং মজবুত বক্সে প্যাকিং করি যাতে কুরিয়ারে পরিবহনের সময় কোনো ক্ষতি না হয়। ডেলিভারি পাওয়ার সময় যদি বক্সে কোনো বড় ধরনের ড্যামেজ দেখেন, তবে দ্রুত আমাদের সাপোর্ট টিমে যোগাযোগ করার অনুরোধ রইল।
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default Faq;