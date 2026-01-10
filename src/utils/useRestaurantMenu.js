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

//  const resInfo = {
//   card: [
//     {
//       card: {
//         card: {
//           info: {
//             name: "Food Palace",
//             cuisines: ["Indian", "Chinese"],
//             costForTwoMessage: "₹300 for two",
//           },
//         },
//       },
//     },
//     {},
//     {
//       groupCard: {
//         cardsGroupMap: {
//           REGULAR: {
//             cards: [
//               {},
//               {
//                 card: {
//                   itemCards: [
//                     {
//                       card: {
//                         info: {
//                           id: "101",
//                           name: "Chicken Biryani",
//                           price: 29900,
//                         },
//                       },
//                     },
//                     {
//                       card: {
//                         info: {
//                           id: "102",
//                           name: "Paneer Butter Masala",
//                           defaultPrice: 24900,
//                         },
//                       },
//                     },
//                   ],
//                 },
//               },
//             ],
//           },
//         },
//       },
//     },
//   ],
// };

const resInfo = {
  card: [
    {
      card: {
        card: {
          info: {
            name: "Roti-Wala",
            cuisines: ["North Indian", "Home Food"],
            costForTwoMessage: "₹200 for two",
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
                  card: {
                    "@type":
                      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                    title: "Recommended",
                    itemCards: [
                      {
                        card: {
                          info: {
                            id: "201",
                            name: "Chicken Thali",
                            price: 29900,
                          },
                        },
                      },
                      {
                        card: {
                          info: {
                            id: "202",
                            name: "Paneer Thali",
                            defaultPrice: 24900,
                          },
                        },
                      },
                    ],
                  },
                },
              },
              {
                card: {
                  card: {
                    "@type":
                      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                    title: "Biryani",
                    itemCards: [
                      {
                        card: {
                          info: {
                            id: "301",
                            name: "Chicken Biryani",
                            price: 32900,
                          },
                        },
                      },
                      {
                        card: {
                          info: {
                            id: "302",
                            name: "Veg Biryani",
                            price: 24900,
                          },
                        },
                      },
                    ],
                  },
                },
              },
              {
                card: {
                  card: {
                    "@type":
                      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                    title: "Desserts",
                    itemCards: [
                      {
                        card: {
                          info: {
                            id: "401",
                            name: "Gulab Jamun",
                            price: 9900,
                          },
                        },
                      },
                      {
                        card: {
                          info: {
                            id: "402",
                            name: "Rasgulla",
                            price: 8900,
                          },
                        },
                      },
                    ],
                  },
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
