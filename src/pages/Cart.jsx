import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";
function Cart() {
  const {
    addToCart,
    removeFromCart,
    cartItems,
    food_list,
    getTotalCartAmount,
  } = useContext(StoreContext);
  const navigate = useNavigate();
  return (
    <div className="mt-6 px-4 md:px-8">
      <div>
        <div
          className="grid items-center text-gray-500"
          style={{
            gridTemplateColumns: "1fr 1.5fr 1fr 1fr 1fr 0.5fr",
            fontSize: "max(1vw,12px)",
          }}
        >
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((food) => {
          if (cartItems[food._id] > 0) {
            return (
              <div key={food._id}>
                <div
                  className="grid items-center my-2 mx-0 text-black"
                  style={{
                    gridTemplateColumns: "1fr 1.5fr 1fr 1fr 1fr 0.5fr",
                    fontSize: "max(1vw,12px)",
                  }}
                >
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-16 h-16 md:w-25 md:h-25 rounded-full"
                  />
                  <p>{food.name}</p>
                  <p>${food.price}</p>
                  <p>{cartItems[food._id]}</p>
                  <p>${food.price * cartItems[food._id]}</p>
                  <button
                    onClick={() => removeFromCart(food._id)}
                    className="h-5 w-5 bg-red-500 text-white rounded-full"
                  >
                    x
                  </button>
                </div>
                <hr className="h-[1px] bg-[#e2e2e2] border-none" />
              </div>
            );
          }
          return null;
        })}
      </div>
      <div className="mt-10 flex flex-col-reverse md:flex-row justify-between gap-8 md:gap-[max(12vw,20px)] items-center">
        <div className="flex-1 flex flex-col w-full gap-5 max-w-[500px] mx-auto">
          <h2 className="text-lg font-semibold">Cart Totals</h2>
          <div>
            <div className="flex justify-between text-[#555]">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr className="my-2.5 mx-0" />
            <div className="flex justify-between text-[#555]">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr className="my-2.5 mx-0" />
            <div className="flex justify-between text-[#555]">
              <p>Total</p>
              <p>
                ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}
              </p>
            </div>
            <hr className="my-2.5 mx-0" />
          </div>
          <button
            className="w-full py-3 px-0 bg-[#ff6347] text-white font-bold rounded-md cursor-pointer"
            onClick={() => navigate("/order")}
          >
            Checkout
          </button>
        </div>
        <div className="flex-1">
          <div>
            <p className="text-[#555]">If you have a promo code, enter here</p>
            <div className="mt-2.5 flex justify-between items-center bg-[#eaeaea] rounded-md">
              <input
                type="text"
                placeholder="Promo code"
                className="bg-transparent border-none outline-none pl-2.5"
              />
              <button className="w-[max(10vw,150px)] py-3 px-1.5 bg-black text-white border-none rounded-sm">
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
