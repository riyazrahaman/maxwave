export const calculateCartTotals = (cartItems, quantity) =>{
    const subtotal = cartItems.reduce((acc,food)=> acc + food.price * quantity[food.id], 0);
    const shipping = subtotal === 0 ? 0 : 10;
    const tax = subtotal * 0.1;
    const total = subtotal + tax + shipping;
    return {subtotal,shipping,tax,total};
};