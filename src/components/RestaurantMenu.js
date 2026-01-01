import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { MENU_URL } from "../utils/constants";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
  const { restId } = useParams();

  const resInfo = useRestaurantMenu(restId);

  console.log("resInfo:"+resInfo);

  if (resInfo === null) return <Shimmer />;

  // const { name, cuisines, costForTwoMessage } =
  //   resInfo?.cards[0]?.card?.card?.info;

  //   const { name, cuisines, costForTwoMessage } =
  // resInfo?.card[0]?.card?.card?.info;

  const info =
  resInfo?.card?.[0]?.card?.card?.info;

const name = info?.name;
const cuisines = info?.cuisines;
const costForTwoMessage = info?.costForTwoMessage;



  // const { itemCards } =
  //   resInfo?.card[2]?.groupCard?.cardsGroupMap?.REGULAR?.cards[1]?.card;

  const itemCards =
  resInfo?.card?.[2]?.groupCard?.cardsGroupMap?.REGULAR?.cards?.[1]?.card
    ?.itemCards || [];


  return (
    <div className="menu">
      <h1>{name}</h1>
      <p>
        {cuisines.join(", ")}-{costForTwoMessage}
      </p>
      <h2>Menu</h2>
      <ul>
        {itemCards.map((item) => (
          <li key={item.card.info.id}>
            {item.card.info.name} {"RS."}
            {item.card.info.price / 100 || item.card.info.defaultPrice / 100}
          </li>
        ))}
        <li>Burgers</li>
        <li>Diet Coke</li>
      </ul>
    </div>
  );
};

export default RestaurantMenu;
