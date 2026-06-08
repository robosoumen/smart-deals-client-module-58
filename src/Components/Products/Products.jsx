import React from "react";
import { Link } from "react-router";

const Products = ({ singleProduct }) => {
  const {
    category,
    description,
    image,
    price_max,
    price_min,
    seller_image,
    title,
    _id,
  } = singleProduct;
  return (
    <div>
      {/* card start */}
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="px-10 pt-10">
          <img
            src={image}
            alt="Shoes"
            className="rounded-xl w-[400px] h-[300px]"
          />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">{title}</h2>
          <p>
           {description}
          </p>
          <div className="card-actions">
            <Link to={`/productDetails/${_id}`} className="btn btn-primary w-full">View Details</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
