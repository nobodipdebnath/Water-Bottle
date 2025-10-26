import React, { useEffect, useState } from "react";
import { Bottle } from "../Bottle/Bottle";
import './Bottles.css'
import { addToLs, getStoreCart, removeFormLs } from "../../Utilitis/localStorage";
import { Cart } from "../Cart/Cart";

export const Bottles = () => {
  
  const [bottles, setBottles] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("bottles.json")
      .then((res) => res.json())
      .then((data) => setBottles(data));
  }, []);

  // Load card form local storage
  useEffect(() => {
    console.log(bottles.length)
    if(bottles.length > 0){
      const storedCart = getStoreCart();
      console.log(storedCart, bottles)

      const savedCart = [];
      for(const id of storedCart){
        console.log(id);
        const bottle = bottles.find(bottle => bottle.id === id);
        if(bottle){
          savedCart.push(bottle);
        }
      }

      console.log("Saved card",savedCart);
      setCart(savedCart);

    }
  },[bottles])

  const handelToRemoveCart = id => {
    // visual cart remove
    const remainingCart = cart.filter(bottle => bottle.id !== id) ;
    setCart(remainingCart);
    // remove form local storage

    removeFormLs(id);
  }

  const handelAddToCart = bottle =>{
    const newCart = [...cart, bottle];
    setCart(newCart);
    addToLs(bottle.id)
  }

  return (
    <div>
      <h2>Bottles Available: {bottles.length}</h2>
      <Cart cart={cart} handelToRemoveCart={handelToRemoveCart}></Cart>
      <div className="bottle-container">
        {bottles.map((bottle) => (
          <Bottle 
            key={bottle.id}
            bottle={bottle}
            handelAddToCard={handelAddToCart}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};
