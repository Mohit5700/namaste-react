import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";
import { VEG_URL, NON_VEG_URL, CDN_URL } from "../utils/constants";

const ItemList = ({ items }) => {
  const dispatch = useDispatch();
  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };
  return (
    <div>
      {items.map((item, index) => (
        <div
          className={`flex justify-between items-center p-4 ${
            index !== items.length - 1 ? "border-b border-gray-300" : ""
          }`}
          key={item.card.info.id}
        >
          <div className="flex-1 pr-4 min-h-[144px] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2">
                {item.card.info.itemAttribute.vegClassifier == "VEG" ? (
                  <img className="w-4 h-4 mt-4" src={VEG_URL} alt="Veg" />
                ) : (
                  <img
                    className="w-4 h-4 mt-4"
                    src={NON_VEG_URL}
                    alt="Non-Veg"
                  />
                )}
                {item.card.info.ribbon?.text && (
                  <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-0.5 rounded mt-4">
                    {item.card.info.ribbon.text}
                  </span>
                )}
              </div>
              <p className="font-semibold text-lg text-gray-700 mt-2 w-[90%]">
                {item.card.info.name.replace(".", "")}
              </p>
              <p className="font-semibold text-[16px] mb-2">
                ₹
                {item.card.info.price
                  ? item.card.info.price / 100
                  : item.card.info.defaultPrice / 100}
              </p>
              {item.card.info.ratings.aggregatedRating.rating && (
                <p className="font-normal text-[13px] mb-2">
                  <span className="text-green-700 font-bold">
                    ⭐{item.card.info.ratings.aggregatedRating.rating}
                  </span>
                  <span className="ml-0.5 text-gray-500 font-bold">
                    ({item.card.info.ratings.aggregatedRating.ratingCountV2})
                  </span>
                </p>
              )}
            </div>
            <p className="font-normal mb-4 text-[14px] text-gray-600 w-[90%]">
              {item.card.info.description}
            </p>
          </div>

          <div className="flex flex-col items-center w-[160px] flex-shrink-0">
            <div className="w-[160px] h-[120px] rounded-2xl overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={CDN_URL + item.card.info.imageId}
                alt={item.card.info.name}
              />
            </div>
            <div>
              <button
                className="px-10 py-1 mt-2 w-full text-green-600 shadow-[0_0_4px_rgba(0,0,0,0.3)] rounded-lg font-bold 
                          cursor-pointer tracking-tighter transition-all duration-200 hover:bg-gray-300"
                onClick={() => handleAddItem(item)}
              >
                ADD
              </button>
            </div>
            <div className="font-medium text-xs mt-1 text-gray-500">
              Customisable
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
