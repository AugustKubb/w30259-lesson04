import { useState } from "react";
import MenuCard from "./MenuCard.jsx";
import { menu } from "./menu.js";

function App() {
  const [randomMenu, setRandomMenu] = useState(null);
  const [cart, setCart] = useState({});

  const handleRandomMenu = () => {
    const randomIndex = Math.floor(Math.random() * menu.length);
    setRandomMenu(menu[randomIndex]);
  };

  const handleAddToCart = (item) => {
    setCart((currentCart) => ({
      ...currentCart,
      [item.name]: (currentCart[item.name] || 0) + 1,
    }));
  };

  const handleRemoveFromCart = (itemName) => {
    setCart((currentCart) => {
      const updatedCart = { ...currentCart };
      delete updatedCart[itemName];
      return updatedCart;
    });
  };

  const cartItems = menu.filter((item) => cart[item.name]);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * cart[item.name],
    0,
  );

  return (
    <div className="font-sarabun bg-brand-50 text-slate-800 leading-relaxed min-h-screen">
      <header className="bg-brand-700 text-white text-center px-4 py-10">
        <img
          src="/images/logo.png"
          alt="โลโก้ร้าน Hungry Bowl"
          className="w-30 h-30 mx-auto object-cover rounded-full border-4 border-white"
        />
        <h1 className="text-3xl font-bold mt-4">Hungry Bowl</h1>
        <p className="text-brand-100">อาหารตามสั่งรสมือแม่ หน้าโรงเรียน</p>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        <section className="bg-white border border-brand-200 px-6 py-4 text-center">
          <h2 className="text-xl font-bold text-brand-700 mb-4">วันนี้กินอะไรดี</h2>
          <button
            type="button"
            onClick={handleRandomMenu}
            className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-2 px-4 rounded transition-colors cursor-pointer"
          >
            🎲 สุ่มเมนูให้หน่อย
          </button>
          {randomMenu && (
            <p className="mt-4 text-lg font-bold text-brand-700">
              {randomMenu.name} — {randomMenu.price} บาท
            </p>
          )}
        </section>

        <section className="bg-white border border-brand-200 px-6 py-4">
          <h2 className="text-xl font-bold text-brand-700 mb-4">เมนูทั้งหมด</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {menu.map((item) => (
              <MenuCard
                key={item.name}
                name={item.name}
                price={item.price}
                img={item.img}
                onAddToCart={() => handleAddToCart(item)}
              />
            ))}
          </div>
        </section>

        <section className="bg-white border border-brand-200 px-6 py-4">
          <h2 className="text-xl font-bold text-brand-700 mb-4">สรุปรายการอาหาร</h2>
          {cartItems.length === 0 ? (
            <p className="text-slate-500">ยังไม่มีรายการในตะกร้า</p>
          ) : (
            <ul className="space-y-2">
              {cartItems.map((item) => (
                <li key={item.name} className="flex flex-wrap items-center justify-between gap-2">
                  <span>
                    {item.name} x {cart[item.name]}
                  </span>
                  <span>{item.price * cart[item.name]} บาท</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFromCart(item.name)}
                    aria-label={`นำ${item.name}ออกจากตะกร้า`}
                    className="border border-brand-600 px-3 py-1 text-brand-700 hover:bg-brand-50 cursor-pointer"
                  >
                    เอาออก
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 border-t border-brand-200 pt-3 text-right font-bold text-brand-700">
            รวมทั้งหมด: {totalPrice} บาท
          </p>
        </section>
      </main>

      <footer className="text-center text-slate-500 p-4">
        <p>ร้านสมมติ สร้างด้วย React และ Tailwind CSS ในวิชา ว30259 ภาพอาหารเป็นภาพการ์ตูน</p>
      </footer>
    </div>
  );
}

export default App;