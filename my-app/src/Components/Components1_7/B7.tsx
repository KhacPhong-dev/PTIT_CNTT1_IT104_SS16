import React, { useState } from "react";
import "./B7.css";

const products = [
  {
    id: 1,
    name: "Điện thoại Samsung Galaxy",
    price: 20000000,
    image: "/img/Samsung_galaxy.png",
  },
  {
    id: 2,
    name: "Điện thoại Iphone14 Promax",
    price: 20500000,
    image: "/img/Iphone_11_promax.png",
  },
  {
    id: 3,
    name: "Điện thoại Samsung Galaxy",
    price: 21000000,
    image: "/img/Samsung_galaxy.png",
  },
  {
    id: 4,
    name: "Điện thoại Iphone11 Promax",
    price: 21500000,
    image: "/img/Iphone_11_promax.png",
  },
  {
    id: 5,
    name: "Điện thoại Samsung Galaxy",
    price: 22000000,
    image: "/img/Samsung_galaxy.png",
  },
  {
    id: 6,
    name: "Điện thoại Samsung Galaxy",
    price: 22500000,
    image: "/img/Iphone_11_promax.png",
  },
  {
    id: 7,
    name: "Điện thoại Oppo A9",
    price: 23000000,
    image: "/img/oppo_v5.png",
  },
  {
    id: 8,
    name: "Điện thoại Oppo V5",
    price: 23500000,
    image: "/img/oppo_v5.png",
  },
];

export default function B7() {
  const [cart, setCart] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product: any) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id: number, qty: number) => {
    if (qty <= 0) {
      setCart(cart.filter((item) => item.id !== id));
    } else {
      setCart(cart.map((item) => (item.id === id ? { ...item, qty } : item)));
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="container">
      <div className="navbar">
        <div>Trang chủ</div>
        <div>Danh sách sản phẩm</div>
        <div className="cart-icon" onClick={() => setShowCart(!showCart)}>
          🛒
        </div>
      </div>

      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <img src={p.image} alt={p.name} />
            <h4>{p.name}</h4>
            <p>{p.price.toLocaleString()} đ</p>
            <button onClick={() => addToCart(p)}>🛒 Thêm vào giỏ hàng</button>
          </div>
        ))}
      </div>

      {showCart && (
        <div className="cart">
          <h3>Giỏ hàng</h3>
          {cart.length === 0 ? (
            <p>Giỏ hàng trống</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <span>{item.name}</span>
                <div>
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>
                    +
                  </button>
                  <button onClick={() => updateQty(item.id, 0)}>🗑</button>
                </div>
              </div>
            ))
          )}
          <p className="total">Tổng tiền: {total.toLocaleString()} đ</p>
        </div>
      )}
    </div>
  );
}
