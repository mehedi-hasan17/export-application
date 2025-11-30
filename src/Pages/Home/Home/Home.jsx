import React from 'react';
import Banner from '../Banner/Banner';
import WorkSection from '../../WorkSection/WorkSection.jsx'
import Service from '../../Service/Service.jsx'
import Company from '../../Company/Company.jsx';
import Brand from '../Brand/Brand.jsx';
import Reviews from '../reviews/Reviews.jsx';
const reviwsPromice = fetch('/reviews.json').then(res => res.json())
const Home = () => {
     return (
          <div className='bg-gray-200 pt-8'>
               <Banner></Banner>
               <WorkSection></WorkSection>
               <Brand></Brand>
               <Service></Service>
               <Company></Company>
               <Reviews reviwsPromice={reviwsPromice}></Reviews>
          </div>
     );
};

export default Home;