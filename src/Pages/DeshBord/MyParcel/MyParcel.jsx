import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAuth from "../../../Hooks/useAuth";
import useAxiosSecur from "../../../Hooks/useAxiosSecur";
import { FaRegEdit } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { RiDeleteBin6Fill } from "react-icons/ri";
import Swal from "sweetalert2";
import { Link } from "react-router";

const MyParcel = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecur();
  const { data: parcels = [], refetch } = useQuery({
    queryKey: ["my-parcel", user.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels?email=${user.email}`);
      return res.data;
    },
  });
  const heandleDelete = async(parcel) =>{
    const parcelInfo= {
      parcelId: parcel._id,
      parcelName: parcel.parcelName,
      parcelEmail: parcel.parcelEmail,
      cost: parcel.cost
    }
    const res = await axiosSecure.post('/payments-chakout-session',parcelInfo)
    console.log(res.data.url);
    window.location.assign(res.data.url);

  }
  const handleParcelDelete = (id) => {
    console.log(id);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/parcels/${id}`).then((res) => {
          refetch();
          console.log(res.data);
          if (res.data.deletedCount) {
            Swal.fire({
              title: "Deleted!",
              text: "Your parcel has been deleted.",
              icon: "success",
            });
          }
        });
      }
    });
  };
  
  return (
    <div>
      <h1>MY Parcel Here : {parcels.length}</h1>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th>Sl.</th>
              <th>Name</th>
              <th>Cost</th>
              <th>Payment </th>
              <th>Deliviry Stutus</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {parcels.map((parcel, index) => (
              <tr key={parcel._id}>
                <th>{index + 1}</th>
                <td>{parcel.parcelName}</td>
                <td>{parcel.cost}</td>
                <td>
                  {parcel.paymentStatus === "paid" ? (
                    <span className="bg-green-400">Paid</span>
                  ) : (
                    // <Link to={`/deshbord/payment/${parcel._id}`}>
                    //   <button className="btn btn-primary text-black">
                    //     Pay
                    //   </button>
                    // </Link>
                     <button onClick= { ()=>heandleDelete(parcel)} className="btn btn-primary text-black">
                        Pay
                      </button>
                  )}
                </td>
                <td>Parcel Delivary</td>
                <td>
                  <button className="btn btn-square hover:bg-primary">
                    <FaRegEdit />
                  </button>
                  <button className="btn btn-square hover:bg-primary mx-2">
                    <FaMagnifyingGlass />
                  </button>
                  <button
                    onClick={() => handleParcelDelete(parcel._id)}
                    className="btn btn-square hover:bg-primary"
                  >
                    <RiDeleteBin6Fill />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyParcel;
