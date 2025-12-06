import React from "react";

const Productcard = ({img,name,price}) => {
  return (
    <div>
      <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
        <img src={img} alt="product" />
        <div className="absolute bottom-4 left-17.5 text-center">
          <p className="font-medium text-sm text-[#444444]">{name}</p>
          <p className="font-normal text-[#9c9b9b]">{price}</p>
        </div>
      </div>
    </div>
  );
};

export default Productcard;
