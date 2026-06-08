import React, { Suspense } from 'react';
import LatestProducts from '../LatestProducts/LatestProducts';

const Home = () => {
    const latestProductsPromise = fetch('http://localhost:5000/latest-products').then(res => res.json())
    return (
        <div>
            <p>Home</p>
            <Suspense fallback={<h1>Loading the latest data</h1>}>
                <LatestProducts latestProductsPromise={latestProductsPromise}></LatestProducts>
            </Suspense>
        </div>
    );
};

export default Home;