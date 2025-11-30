import React from 'react';
import { Link } from 'react-router';

const PaymentCancel = () => {
     return (
          <div>
               <h1>Payment Canceld</h1>
               <Link to='/deshbord/my-parcel'> <button className='btn btn-primary text-black'>Try Again</button></Link>
              
          </div>
     );
};

export default PaymentCancel;