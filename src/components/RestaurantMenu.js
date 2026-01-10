import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { MENU_URL } from "../utils/constants";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
  const { restId } = useParams();

  const resInfo = useRestaurantMenu(restId);


  if (resInfo === null) return <Shimmer />;

  // const { name, cuisines, costForTwoMessage } =
  //   resInfo?.cards[0]?.card?.card?.info;

  //   const { name, cuisines, costForTwoMessage } =
  // resInfo?.card[0]?.card?.card?.info;

  const info = resInfo?.card?.[0]?.card?.card?.info;

  const name = info?.name;
  const cuisines = info?.cuisines;
  const costForTwoMessage = info?.costForTwoMessage;

  // const { itemCards } =
  //   resInfo?.card[2]?.groupCard?.cardsGroupMap?.REGULAR?.cards[1]?.card;

  const itemCards =
    resInfo?.card?.[2]?.groupCard?.cardsGroupMap?.REGULAR?.cards?.[1]?.card
      ?.itemCards || [];

  const categories =
    resInfo?.card?.[2]?.groupCard?.cardsGroupMap?.REGULAR?.cards.filter(
      (c) =>
        c.card?.["card"]?.["@type"] ==
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );


  return (
    <div className="text-center">
      <h1 className="font-bold my-6 text-2xl">{name}</h1>
      <p className="font-bold text-lg">
        {cuisines.join(", ")}-{costForTwoMessage}
      </p>
      {/* categories accordians start */}
     {
  categories.map((category) => (
    <RestaurantCategory
      key={category?.card?.card?.title}
      data={category?.card?.card}
    />
  ))
}

      {/* categories accordians end */}
    </div>
  );
};

export default RestaurantMenu;
