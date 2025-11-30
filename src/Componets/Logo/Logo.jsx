import React from 'react';
const Logo = () => {
     const logo = 'https://i.postimg.cc/B6gZKNY7/logo.png'
     return (
          <div className='flex items-end '>
               <img src={logo} alt="" />
               <span className='text-xl -ml-4'>ZapShift</span>
          </div>
     );
};

export default Logo;