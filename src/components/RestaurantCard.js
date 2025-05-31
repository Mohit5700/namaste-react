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
    <div className="restaurant-card">
      <img
        className="res-img"
        src={CDN_URL + cloudinaryImageId}
        alt="res-logo"
      ></img>
      <h3 className="res-name">{name}</h3>
      <h4 className="res-rating">
        ⭐{avgRating}
        <span className="res-delivery-time"> • {sla.slaString}</span>
      </h4>
      <h4 className="res-cuisines">{cuisines.join(", ")}</h4>
      <h4 className="res-area">{areaName}</h4>
      <h4 className="res-cost">{costForTwo}</h4>
    </div>
  );
};

export default RestaurantCard;
