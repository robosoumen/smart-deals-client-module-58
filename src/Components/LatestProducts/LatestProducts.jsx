import React, { use } from 'react';
import Products from '../Products/Products';

const LatestProducts = ({latestProductsPromise}) => {
    const latestProductData = use(latestProductsPromise);
    console.log(latestProductData)
    return (
        <div className='grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2'>
            {
                latestProductData.map(singleProduct => <Products key={singleProduct._id} singleProduct={singleProduct}></Products>)
            }
        </div>
    );
};

export default LatestProducts;