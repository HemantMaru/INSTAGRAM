import React from "react";
import "../style/Story.scss";

const Story = () => {
  const models = [
    {
      id: 1,
      name: "Your Story",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
    },
    {
      id: 2,
      name: "Sophia Brown",
      img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
    },
    {
      id: 3,
      name: "Isabella Garcia",
      img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600",
    },
    {
      id: 4,
      name: "Mia Johnson",
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600",
    },
    {
      id: 5,
      name: "Charlotte Davis",
      img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600",
    },
    {
      id: 6,
      name: "Amelia Wilson",
      img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600",
    },
    {
      id: 7,
      name: "Harper Anderson",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
    },
    {
      id: 8,
      name: "Evelyn Thomas",
      img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600",
    },
    {
      id: 9,
      name: "Abigail Martinez",
      img: "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=600",
    },
    {
      id: 10,
      name: "Emily Hernandez",
      img: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=600",
    },
    {
      id: 11,
      name: "Ella Lopez",
      img: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=600",
    },
    {
      id: 12,
      name: "Scarlett Lee",
      img: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600",
    },
    {
      id: 13,
      name: "Grace Walker",
      img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600",
    },
    {
      id: 14,
      name: "Chloe Hall",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
    },
  ];

  return (
    <>
      <div className="storyContainer">
        <div className="logomobile">
          <h1>Instagram</h1>
          <h2>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M2 8.5C2 5.46243 4.46243 3 7.5 3C9.36016 3 11.0046 3.92345 12 5.33692C12.9954 3.92345 14.6398 3 16.5 3C19.5376 3 22 5.46243 22 8.5C22 16 11.9999 21.4852 11.9999 21.4852C11.9999 21.4852 2 16 2 8.5Z"></path>
            </svg>
          </h2>
        </div>

        <div className="storyParent">
          {models.map(function (elem) {
            return (
              <div className="storyChild">
                <div className="story">
                  <img src={elem.img} alt="" />
                </div>

                <p>{elem.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Story;
