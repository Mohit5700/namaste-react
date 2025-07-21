import React from "react";
import { useState, useContext } from "react";
import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import UserContext from "../utils/UserContext";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);
  const [showIndex, setShowIndex] = useState(null);
  const { loggedInUser } = useContext(UserContext);

  if (!resInfo) {
    return <Shimmer />;
  }

  const {
    name,
    cuisines,
    costForTwoMessage,
    avgRating,
    totalRatingsString,
    locality,
    sla,
  } = resInfo?.cards[2]?.card?.card?.info;

  const { itemCards } =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[3]?.card.card;

  const categories =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (c) =>
        c.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );

  return (
    <div className="flex flex-col items-center">
      <h1 className="mt-8 mb-8 text-4xl font-bold self-auto">{name}</h1>
      <div className="p-4 w-[800px] rounded-2xl shadow-lg bg-[#f0f0f0] mb-24">
        <h4 className="font-bold">
          ⭐ {avgRating} ({totalRatingsString}){" "}
          <span className="px-0 py-1.5 text-[#71797e]">•</span>{" "}
          {costForTwoMessage}
        </h4>
        <h4 className="mt-2 mb-2.5 font-semibold text-[orangered]">
          {cuisines.join(", ")}
        </h4>
        <h4 className="text-sm mb-2 font-bold">
          Outlet <span className="ml-2 font-normal">{locality}</span>
        </h4>
        <h4 className="text-sm font-bold">{sla.slaString.toLowerCase()}</h4>
        <h4>{loggedInUser}</h4>
      </div>
      <div>
        {categories.map((category, index) => (
          <RestaurantCategory
            key={category?.card?.card?.title}
            data={category?.card?.card}
            showItems={index === showIndex}
            setShowIndex={() =>
              setShowIndex(index === showIndex ? null : index)
            }
          />
        ))}
      </div>
    </div>
  );
};

export default RestaurantMenu;
