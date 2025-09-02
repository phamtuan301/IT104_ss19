import React, {useMemo} from 'react'
const cartItems = [
  { id: 1, name: "Sản phẩm A", price: 100000, quantity: 2 },
  { id: 2, name: "Sản phẩm B", price: 200000, quantity: 1 },
];
export default function ShoppingCart() {
    const totalPrice = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    }, [cartItems]);
  return (
    <div>
      <h2>Cart</h2>
        <ol>
            {cartItems.map(item => (
            <li key={item.id}>
                {item.name} - {item.quantity} x {item.price.toLocaleString()} VND
            </li>
            ))}
        </ol>
        <p>Total: {totalPrice.toLocaleString()} VND</p>
    </div>
  )
}
