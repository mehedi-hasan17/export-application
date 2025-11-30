import React from "react";

const ReviewCard = ({ review }) => {
  // console.log(review);
  const { userName, review: description, user_photoURL } = review;

  return (
    <div className="max-w-sm bg-base-100 shadow-md p-6 rounded-xl border border-gray-200">
      {/* Quote Icon */}
      <div className="text-4xl text-primary mb-3">❝</div>

      {/* Text */}
      <p className="text-gray-600 leading-relaxed">{description}</p>

      {/* Divider */}
      <div className="border-b border-dashed border-gray-300 my-4"></div>

      {/* Profile */}
      <div className="flex items-center gap-3">
        <img
          src={user_photoURL}
          alt={userName}
          className="w-10 h-10 rounded-full object-cover"
        />

        <div>
          <h3 className="font-semibold text-gray-800">{userName}</h3>
          <p className="text-sm text-gray-500">Senior Product Designer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
