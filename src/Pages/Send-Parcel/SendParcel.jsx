import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecur from "../../Hooks/useAxiosSecur";
import useAuth from "../../Hooks/useAuth";

const SendParcel = () => {
  const { register, handleSubmit, control } = useForm();
  const {user} = useAuth();
  const serviceCenter = useLoaderData();
  const axiosSecure = useAxiosSecur();
  // Unique regions
  const regions = [...new Set(serviceCenter.map((c) => c.region))];

  // Watch sender & receiver regions and districts
  const senderRegion = useWatch({ control, name: "senderRegion" });
  const senderDistrict = useWatch({ control, name: "senderDistrict" });
  const receiverRegion = useWatch({ control, name: "receiverRegion" });
  const receiverDistrict = useWatch({ control, name: "receiverDistrict" });

  // Get districts of selected region
  const districtRegion = (region) => {
    if (!region) return [];
    return serviceCenter
      .filter((c) => c.region === region)
      .map((c) => c.district);
  };

  // Get Upazilas of selected district
  const upazilasOf = (region, district) => {
    if (!region || !district) return [];
    return (
      serviceCenter.find((c) => c.region === region && c.district === district)
        ?.covered_area || []
    );
  };

  const handleSendParcel = (data) => {
    console.log(data);
    const idDocument = data.parcelType === "document";
    const parcelWight = parseFloat(data.ParcelWight) || 0;

    console.log("Is Document:", idDocument);
    const sameDistrict = data.senderDistrict === data.receiverDistrict;
    let cost = 0;

    if (idDocument) {
      // Document Rules
      cost = sameDistrict ? 60 : 80;
    } else {
      // Non Document Rules
      if (parcelWight < 3) {
        cost = sameDistrict ? 110 : 150;
      } else {
        const mincharge = sameDistrict ? 110 : 150;
        const extraWeight = parcelWight - 3;
        const extraCharge = sameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;

        cost = mincharge + extraCharge;
      }
    }
    data.cost = cost;
    Swal.fire({
      title: "Agree with the cost?",
      text: `You will be charge ${cost} take!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "I agree!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.post("/parcels",data)
        .then((res) => {
          console.log("After saving parcel:",res.data);
         
        });
        Swal.fire({
          title: "Success!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      }
    });
    console.log("const", cost);
  };

  return (
    <div className="text-black">
      <h1 className="text-4xl font-bold text-center">Send A Parcel</h1>

      <form onSubmit={handleSubmit(handleSendParcel)}>
        {/* Parcel Type */}
        <div>
          <label className="label mr-4">
            <input
              type="radio"
              {...register("parcelType")}
              className="radio"
              value="document"
              defaultChecked
            />
            Document
          </label>

          <label className="label">
            <input
              type="radio"
              {...register("parcelType")}
              className="radio"
              value="non-document"
            />
            Non-Document
          </label>
        </div>

        {/* Parcel Name + Weight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <fieldset className="fieldset">
            <label className="label">Parcel Name</label>
            <input
              type="text"
              className="input w-full"
              {...register("parcelName")}
              placeholder="Parcel Name"
            />
          </fieldset>

          <fieldset className="fieldset">
            <label className="label">Parcel Weight (KG)</label>
            <input
              type="number"
              className="input w-full"
              {...register("parcelWight")}
              placeholder="Parcel Weight (KG)"
            />
          </fieldset>
        </div>

        {/* Sender + Receiver */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Sender */}
          <fieldset className="fieldset">
            <h1 className="text-2xl font-bold">Sender Details</h1>

            <label className="label">Sender Name</label>
            <input
              type="text"
              className="input w-full"
              {...register("senderName")}
              placeholder="Sender Name"
              defaultValue={user?.displayName}
            />

            <label className="label">Sender Email</label>
            <input
              type="email"
              className="input w-full"
              {...register("senderEmail")}
              placeholder="Sender Email"
              defaultValue={user?.email}
            />

            {/* Sender Region */}
            <select {...register("senderRegion")} className="select mt-2 mb-2">
              <option value="" disabled>
                Pick Sender Region
              </option>
              {regions.map((r, idx) => (
                <option key={idx} value={r}>
                  {r}
                </option>
              ))}
            </select>

            {/* Sender District */}
            <select
              {...register("senderDistrict")}
              className="select mt-2 mb-2"
            >
              <option value="" disabled>
                Pick Sender District
              </option>
              {districtRegion(senderRegion).map((d, idx) => (
                <option key={idx} value={d}>
                  {d}
                </option>
              ))}
            </select>

            {/* Sender Upazila */}
            <select {...register("senderUpazila")} className="select mt-2 mb-2">
              <option value="" disabled>
                Pick Sender Upazila
              </option>
              {upazilasOf(senderRegion, senderDistrict).map((u, idx) => (
                <option key={idx} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </fieldset>

          {/* Receiver */}
          <fieldset className="fieldset">
            <h1 className="text-2xl font-bold">Receiver Details</h1>

            <label className="label">Receiver Name</label>
            <input
              type="text"
              className="input w-full"
              {...register("receiverName")}
              placeholder="Receiver Name"
            />

            <label className="label">Receiver Email</label>
            <input
              type="email"
              className="input w-full"
              {...register("receiverEmail")}
              placeholder="Receiver Email"
            />

            {/* Receiver Region */}
            <select
              {...register("receiverRegion")}
              className="select mt-2 mb-2"
            >
              <option value="" disabled>
                Pick Receiver Region
              </option>
              {regions.map((r, idx) => (
                <option key={idx} value={r}>
                  {r}
                </option>
              ))}
            </select>

            {/* Receiver District */}
            <select
              {...register("receiverDistrict")}
              className="select mt-2 mb-2"
            >
              <option value="" disabled>
                Pick Receiver District
              </option>
              {districtRegion(receiverRegion).map((d, idx) => (
                <option key={idx} value={d}>
                  {d}
                </option>
              ))}
            </select>

            {/* Receiver Upazila */}
            <select
              {...register("receiverUpazila")}
              className="select mt-2 mb-2"
            >
              <option value="" disabled>
                Pick Receiver Upazila
              </option>
              {upazilasOf(receiverRegion, receiverDistrict).map((u, idx) => (
                <option key={idx} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </fieldset>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full text-black mt-5 p-4"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default SendParcel;
