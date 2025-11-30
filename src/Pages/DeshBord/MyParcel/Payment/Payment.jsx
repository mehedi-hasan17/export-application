import React from "react";
import { useParams } from "react-router";
import useAxiosSecur from "../../../../Hooks/useAxiosSecur";
import { useQuery } from "@tanstack/react-query";

const Payment = () => {
  const { parcelId } = useParams();
  const axiosSecure = useAxiosSecur();

  const { isLoding, data: parcel } = useQuery({
    
    queryKey: ["parcel", parcelId],
    queryFn: async () => {
      
      const res = await axiosSecure.get(`/parcels/${parcelId}`);
      return res.data;
    },
  });

  const heandlePayment = async () =>{
    const paymentInfo = {
      cost: parcel?.cost,
      parcelName: parcel?.parcelName,
      parcelEmail: parcel?.parcelEmail,
      parcelId: parcel._id,
    }

      const res =  await axiosSecure.post('/create-checkout-session',paymentInfo)
      console.log(res.data);
      
      window.location.href = res.data.url;    
      
  }
  if (isLoding) {
    return <h1>Loading...</h1>;
  }
  return (
    <div>
      <h1>Plase inter <span className="text-xl font-bold">$ {parcel?.cost}</span> pay : {parcel?.parcelName}</h1>
      <button onClick={heandlePayment} className="btn btn-primary text-black">pay</button>
    </div>
  );
};

export default Payment;
