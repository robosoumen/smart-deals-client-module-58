import React, { use, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";

const ProductDetails = () => {
  const { user } = use(AuthContext);
  const { _id: productId } = useLoaderData();
  const [bidData, setBidData] = useState([]);
  const bidModalRef = useRef(null);
  //   console.log(product);

  // with axios data load
   useEffect(() => {
   axios.get(`http://localhost:5000/product/bids/${productId}`)
   .then(data => {
    console.log('after axios get', data);
    setBidData(data.data)
   })
  }, [productId]);

  //   akti product er jonno katogulo bids poreche segulo get kore dhorar jonno euseEffect
  // useEffect(() => {
  //   fetch(`http://localhost:5000/product/bids/${productId}`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log("bids for this data", data);
  //       setBidData(data);
  //     });
  // }, [productId]);

  const handleBidModalRefButton = () => {
    bidModalRef.current.showModal();
  };

  const handleYourBid = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const name = e.target.name.value;
    const bid = e.target.bid.value;
    console.log(email, name, bid, productId);

    const newProduct = {
      buyer_name: name,
      buyer_email: email,
      status: "pending",
      product: productId,
      bid_price: bid,
      buyer_image: user?.photoURL,
    };

    fetch("http://localhost:5000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidModalRef.current.close();
          Swal.fire({
            position: "top-middle",
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500,
          });
          newProduct._id = data.insertedId;
          const newBids = [...bidData, newProduct];
          newBids.sort((a, b) => b.bid_price - a.bid_price)
          setBidData(newBids)
        }
      });
  };
  return (
    <div>
      <div>
        <div></div>
        <div>
          <button onClick={handleBidModalRefButton} className="bg-primary btn">
            I Want Bid This Product
          </button>
          {/* modal start */}
          {/* Open the modal using document.getElementById('ID').showModal() method */}
          <button
            className="btn"
            onClick={() => document.getElementById("my_modal_5").showModal()}
          >
            open modal
          </button>
          <dialog
            ref={bidModalRef}
            id="my_modal_5"
            className="modal modal-bottom sm:modal-middle"
          >
            <div className="modal-box">
              {/* form start */}
              <form onSubmit={handleYourBid}>
                <fieldset className="fieldset">
                  <label className="label">Email</label>
                  <input
                    type="email"
                    className="input"
                    name="email"
                    readOnly
                    defaultValue={user?.email}
                  />
                  <label className="label">Name</label>
                  <input
                    type="text"
                    className="input"
                    defaultValue={user?.displayName}
                    readOnly
                    name="name"
                  />
                  <label className="label">Your Bid</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Place Your bid Here"
                    name="bid"
                  />
                  <div>
                    <a className="link link-hover">Forgot password?</a>
                  </div>
                  <button className="btn btn-neutral mt-4">
                    Place Your Bid
                  </button>
                </fieldset>
              </form>
              <div className="modal-action">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal */}
                  <button className="btn">Close</button>
                </form>
              </div>
            </div>
          </dialog>
        </div>
      </div>
      <div>
        <h1>
          Bids For This Products{" "}
          <span className="text-2xl text-red-500"> {bidData.length}</span>
        </h1>
        {/* table starts here */}
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>
                 Serial No.
                </th>
                <th>Buyer Name</th>
                <th>Buyer Email</th>
                <th>Bids Price</th>
                <th>Action</th>
              </tr>
            </thead>
            {
                bidData.map((bid, index) =>  <tbody>
              {/* row 1 */}
              <tr>
                <th>
                    {index + 1}
                </th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={bid.buyer_image}
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{bid.buyer_name}</div>
                      <div className="text-sm opacity-50">India</div>
                    </div>
                  </div>
                </td>
                <td>
                  {bid.buyer_email}
                </td>
                <td>{bid.bid_price}</td>
                <th>
                  <button className="btn btn-ghost btn-xs">{bid.status}</button>
                </th>
              </tr>            
            </tbody> )
            }      
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
