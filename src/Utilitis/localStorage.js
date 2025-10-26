const getStoreCart = () => {
    const storeCardString = localStorage.getItem('cart')
    if(storeCardString){
        return JSON.parse(storeCardString);
    }
    return [];
}

const savedCartTlLs = cart => {
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringified)
}

const addToLs = id =>{
    const cart = getStoreCart();
    cart.push(id);
    // Saved to local storage
    savedCartTlLs(cart);
}

const removeFormLs = id => {
    const cart = getStoreCart();
    // removing every items
    const remaining = cart.filter(idx => idx !== id);
    savedCartTlLs(remaining);
}
export {addToLs, getStoreCart, removeFormLs}