import { useParams } from "react-router";
import Shimmer from "./Shimmer";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);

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

  return (
    <div className="flex flex-col items-center">
      <h1 className="mt-8 mb-5 text-4xl font-bold self-auto">{name}</h1>
      <div className="p-4 w-[700px] rounded-2xl shadow-lg bg-[#f0f0f0] mb-14">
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
      </div>
      <div className="menu-items">
        <h1>Menu</h1>
        <ul>
          {itemCards.map((item) => (
            <li key={item.card.info.id}>
              {item.card.info.name} - ₹{item.card.info.price / 100}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RestaurantMenu;
