import "./Bottle.css";

export const Bottle = ({ bottle, handelAddToCard }) => {
  const { name, img, price } = bottle;
  return (
    <div className="bottle">
      <h3>Bottle : {name} </h3>
      <img src={img} alt="" />
      <p>price : ${price}</p>
      <button onClick={() => handelAddToCard(bottle)}>Buy Now</button>
    </div>
  );
};
