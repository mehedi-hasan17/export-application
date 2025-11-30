import React from "react";
const works = [
  {
    id: 1,
    img: "https://i.postimg.cc/50cbGTTX/booking-Icon.png",
    name: "Booking Pick & Drop",
    description:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    id: 2,
    img: "https://i.postimg.cc/50cbGTTX/booking-Icon.png",
    name: "Cash On Delivery",
    description:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    id: 3,
    img: "https://i.postimg.cc/50cbGTTX/booking-Icon.png",
    name: "Delivery Hub",
    description:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    id: 4,
    img: "https://i.postimg.cc/50cbGTTX/booking-Icon.png",
    name: "Booking SME & Corporate",
    description:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
];
const WorkSection = () => {
  return (
    <div>
      <h1 className="text-4xl py-4 font-extrabold mt-10 mx-8">How it Works</h1>
      <div className="grid grid-cols-4 gap-4  mx-8">
        {works.map((work) => (
          <div key={work.id} className=" p-4 rounded-2xl bg-gray-50">
            <div>
              <img src={work.img} alt={work.name} className=" object-cover" />
            </div>
            <h1 className="text-lg font-bold mt-2">{work.name}</h1>
            <p className="text-sm text-gray-500">{work.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkSection;
