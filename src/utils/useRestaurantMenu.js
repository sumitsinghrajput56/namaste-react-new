import { useEffect, useState } from "react";
import { MENU_URL } from "./constants";

const useRestaurantMenu = (restId) => {
  const [resInfo, setResInfo] = useState(null);


  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu =  () => {
    // const data = await fetch(MENU_URL + restId);

    // const json = await data.json();

    // console.log("json",json);

 const resInfo = {
  card: [
    {
      card: {
        card: {
          info: {
            name: "Food Palace",
            cuisines: ["Indian", "Chinese"],
            costForTwoMessage: "₹300 for two",
          },
        },
      },
    },
    {},
    {
      groupCard: {
        cardsGroupMap: {
          REGULAR: {
            cards: [
              {},
              {
                card: {
                  itemCards: [
                    {
                      card: {
                        info: {
                          id: "101",
                          name: "Chicken Biryani",
                          price: 29900,
                        },
                      },
                    },
                    {
                      card: {
                        info: {
                          id: "102",
                          name: "Paneer Butter Masala",
                          defaultPrice: 24900,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
      },
    },
  ],
};


    // setResInfo(json.data);
    setResInfo(resInfo);
  };
  
  return resInfo;
};

export default useRestaurantMenu;
