import React from 'react';
import { Link } from 'react-router-dom';
const Header = () => {
  return (
    <div className='mb-4 p-5 bg-light rounded-3 mt-1'>
        <div className='container-fluid py-5'>
            <h1 className='display-5 fw-bold'>Order Your Favourite Food Here</h1>
            <p className='col-md-8 fs-4'>Discover the best food and drinks in Bengaluru</p>
            <Link className='btn btn-primary' to='/explore'>Explore</Link>
        </div>
    </div>
  )
}
export default Header;
