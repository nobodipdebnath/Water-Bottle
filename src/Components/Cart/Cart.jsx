import './Cart.css'
export const Cart = ({cart, handelToRemoveCart}) => {
  return (
    <div>
        <h4>Cart : {cart.length}</h4>
        <div className="cart-container">
            {cart.map(bottle => <div key={bottle.id}>
                <img src={bottle.img}></img>
                <button onClick={() =>handelToRemoveCart(bottle.id)}>Remove</button>
            </div>)}
        </div>
    </div>
  )
}
