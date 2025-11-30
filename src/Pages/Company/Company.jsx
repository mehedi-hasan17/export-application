import React from 'react';

const Company = () => {
     const img1 = 'https://i.postimg.cc/Z5Yy202S/casio.png'
     const img2 = 'https://i.postimg.cc/Dwz85H4z/amazon.png'
     const img3 = 'https://i.postimg.cc/3xPYpcgZ/moonstar.png'
     const img4 = 'https://i.postimg.cc/CKGT8LML/star.png'
     const img5 = 'https://i.postimg.cc/L6wr0Zn6/start-people.png'
     const img6 = 'https://i.postimg.cc/2SnXc9pj/randstad.png'
     return (
          <div>
               <h1 className='text-3xl text-center font-bold py-8'>We've helped thousands of sales teams</h1>
          <div className='grid grid-cols-6 gap-3 mx-15'>
               <img src={img1} alt="" />
               <img src={img2} alt="" />
               <img src={img3} alt="" />
               <img src={img4} alt="" />
               <img src={img5} alt="" />
               <img src={img6} alt="" />
          </div>
          </div>
     );
};

export default Company;