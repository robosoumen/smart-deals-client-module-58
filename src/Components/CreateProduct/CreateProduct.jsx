// import axios from "axios";
import React from "react";
import Swal from "sweetalert2";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
// import useAxios from "../../Hooks/useAxios";

const CreateProduct = () => {
    const {user} = useAuth();
    // const axiosInstance = useAxios();
    const axiosSecure = useAxiosSecure()

    const handleCreateProduct = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const image = e.target.image.value;
        const max = e.target.max.value;
        const min = e.target.min.value;
        console.log(name, image, max, min);

        const newProduct = {name, image, max, min, 
            email : user.email,
            seller_name: user.displayName
        };

        // axios diye post kora
        // axios.post('http://localhost:5000/product', newProduct)
        // .then(data => {
        //     console.log(data);
        //     if(data.data.insertedId){
        //          Swal.fire({
        //                     position: "top-middle",
        //                     icon: "success",
        //                     title: "Your work has been saved",
        //                     showConfirmButton: false,
        //                     timer: 1500,
        //                   });
        //     }
        // })

        // instance diye post kora
        // axiosInstance.post('/product', newProduct)
        // .then(data => {
        //     console.log(data.data)
        // })

        // axiosSecure diye post kora
        axiosSecure.post('/product',newProduct)
        .then(data => {
            console.log(data.data);
        })
    }
  return (
    <div className="flex justify-center items-center">
      <form onSubmit={handleCreateProduct}>
        <fieldset className="fieldset">
                  <label className="label">Name</label>
                  <input type="text" className="input" placeholder="name" name="name" />
                  <label className="label">Image</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="picture Url"
                    name="image"
                  />
                  <label className="label">max Price</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="max-price"
                    name="max"
                  />
                  <label className="label">min price</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="min-price"
                    name="min"
                  />
                  <div>
                    <a className="link link-hover">Forgot password?</a>
                  </div>
                  <button className="btn btn-neutral mt-4">Submit</button>
                </fieldset>
                
      </form>
    </div>
  );
};

export default CreateProduct;
