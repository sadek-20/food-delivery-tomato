import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function PlaceOrder() {
  const { getTotalCartAmount } = useContext(StoreContext);
  return (
    <form className="flex items-start justify-between gap-10 mt-25">
      {/* left */}
      <div className="w-full max-w-[max(30%,500px)] ">
        <p className="text-3xl font-semibold mb-25 ">Delivery Information</p>
        <div className="flex gap-2.5">
          <input
            type="text"
            placeholder="First name"
            className="mb-3.5 w-full p-2.5 border-1 border-solid border-[#c5c5c5] outline-[#ff6347] rounded-md"
          />
          <input
            type="text"
            placeholder="Last name"
            className="mb-3.5 w-full p-2.5 border-1 border-solid border-[#c5c5c5] outline-[#ff6347] rounded-md"
          />
        </div>

        <input
          type="email"
          placeholder="Email address"
          className="mb-3.5 w-full p-2.5 border-1 border-solid border-[#c5c5c5] outline-[#ff6347] rounded-md"
        />
        <input
          type="text"
          placeholder="Street"
          className="mb-3.5 w-full p-2.5 border-1 border-solid border-[#c5c5c5] outline-[#ff6347] rounded-md"
        />

        <div className="flex gap-2.5">
          <input
            type="text"
            placeholder="City"
            className="mb-3.5 w-full p-2.5 border-1 border-solid border-[#c5c5c5] outline-[#ff6347] rounded-md"
          />
          <input
            type="text"
            placeholder="State"
            className="mb-3.5 w-full p-2.5 border-1 border-solid border-[#c5c5c5] outline-[#ff6347] rounded-md"
          />
        </div>
        <div className="flex gap-2.5">
          <input
            type="text"
            placeholder="Phone number"
            className="mb-3.5 w-full p-2.5 border-1 border-solid border-[#c5c5c5] outline-[#ff6347] rounded-md"
          />
        </div>
      </div>
      {/* right */}
      <div className="w-full max-w-[max(40%,500px)]">
        <div className="flex-1 flex flex-col w-full gap-5 max-w-[500px] mx-auto">
          <h2 className="text-3xl mb-25 font-semibold">Cart Totals</h2>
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
            className="w-full py-3 px-0 bg-[#ff6347] hover:bg-[#ff6349] text-white font-bold rounded-md cursor-pointer mt-7.5"
            onClick={() => navigate("/order")}
          >
            Proceed to payment
          </button>
        </div>
      </div>
    </form>
  );
}

export default PlaceOrder;
