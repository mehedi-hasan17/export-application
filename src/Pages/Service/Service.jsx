import React from "react";

const Service = () => {
  const services = [
    {
      id: 1,
      img: "https://i.postimg.cc/XqjmMfbM/service.png",
      name: "Sunflower",
      description:
        "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi.  Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
    },
    {
      id: 2,
      img: "https://i.postimg.cc/XqjmMfbM/service.png",
      name: "Ocean Breeze",
      description: "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
    },
    {
      id: 3,
      img: "https://i.postimg.cc/XqjmMfbM/service.png",
      name: "Mountain Peak",
      description: "The highest point of a mountain, often covered in snow.",
    },
    {
      id: 4,
      img: "https://i.postimg.cc/XqjmMfbM/service.png",
      name: "Forest Whisper",
      description: "Customized corporate services which includes warehouse and inventory management support.",
    },
    {
      id: 5,
      img: "https://i.postimg.cc/XqjmMfbM/service.png",
      name: "Forest Whisper",
      description: "Customized corporate services which includes warehouse and inventory management support.",
    },
    {
      id: 6,
      img: "https://i.postimg.cc/XqjmMfbM/service.png",
      name: "Forest Whisper",
      description: "Customized corporate services which includes warehouse and inventory management support.",
    },
  ];

  return (
    <div className="bg-secondary mt-20 py-20 px-40 rounded-2xl">
      <div>
        <h1 className="text-4xl font-extrabold text text-center text-white  pb-4">
          Our Services
        </h1>
        <p className="text-sm text-center text-white pb-8">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to <br /> business shipments — we
          deliver on time, every time.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-5  ">
        {services.map((service) => (
          <div key={service.id} service={service} className="bg-gray-50 py-8 px-6 hover:bg-primary cursor-pointer rounded-2xl">
            <img className="mx-auto" src={service.img} alt="" />
            <h1 className="text-black font-bold py-4 text-2xl text-center">
              {service.name}
            </h1>
            <p className="text-black text-center">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
