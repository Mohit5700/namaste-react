import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
  const { resData } = props;
  const {
    cloudinaryImageId,
    name,
    avgRating,
    sla,
    cuisines,
    areaName,
    costForTwo,
  } = resData?.info;

  return (
    <div
      data-testid="resCard"
      className="w-75 min-h-96 p-2.5 m-2.5 overflow-hidden flex flex-col justify-between transition-all duration-300 ease-in-out hover:scale-95 cursor-pointer"
    >
      <img
        className="w-full h-48 object-cover mb-3 rounded-2xl"
        src={CDN_URL + cloudinaryImageId}
        alt="res-logo"
      ></img>
      <h3 className="text-lg font-bold">{name}</h3>
      <h4 className="mb-3 font-normal">
        ⭐{avgRating}
        <span className="font-semibold"> • {sla.slaString}</span>
      </h4>
      <h4 className="font-[450] text-[#71797e] mb-1">{cuisines.join(", ")}</h4>
      <h4 className="font-[450] text-[#71797e] mb-1">{areaName}</h4>
      <h4 className="font-semibold text-[#71797e] mb-1">{costForTwo}</h4>
    </div>
  );
};

export const withOfferLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg z-1">
          Promoted
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
