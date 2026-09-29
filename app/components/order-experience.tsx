"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { categories, products, type Category } from "../menu-data";
import SiteHeader from "./site-header";

type Cart = Record<string, number>;

export default function OrderExperience() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [cart, setCart] = useState<Cart>({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [confirmationName, setConfirmationName] = useState("");
  const displayedProducts = activeCategory === "All" ? products : products.filter((product) => product.category === activeCategory);
  const cartItems = products.filter((product) => cart[product.id]);
  const itemCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const total = cartItems.reduce((sum, product) => sum + product.price * cart[product.id], 0);

  function updateQuantity(id: string, change: number) {
    setCart((currentCart) => {
      const nextQuantity = (currentCart[id] ?? 0) + change;
      const nextCart = { ...currentCart };
      if (nextQuantity <= 0) delete nextCart[id];
      else nextCart[id] = nextQuantity;
      return nextCart;
    });
    setOrderPlaced(false);
  }

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (itemCount === 0) return;
    const formData = new FormData(event.currentTarget);
    setConfirmationName(String(formData.get("name") ?? "friend"));
    setOrderPlaced(true);
  }

  return (
    <main className="order-page">
      <div className="order-masthead"><SiteHeader /></div>
      <section className="order-intro">
        <Link className="back-link" href="/#menu"><ArrowLeft aria-hidden="true" size={15} /> Back to cafe</Link>
        <div className="order-intro__row"><div><p className="eyebrow">Made fresh, just for you</p><h1>Order something<br /><em>lovely.</em></h1></div><p className="order-intro__note">A little comfort for here or to go.<br />Choose your favorites and we’ll get started.</p></div>
      </section>

      <div className="order-layout">
        <section aria-label="Cafe menu" className="order-menu">
          <div aria-label="Filter order menu by category" className="category-tabs category-tabs--order" role="group">
            <button aria-pressed={activeCategory === "All"} className={activeCategory === "All" ? "category-tab category-tab--active" : "category-tab"} onClick={() => setActiveCategory("All")} type="button">All</button>
            {categories.map((category) => <button aria-pressed={activeCategory === category} className={activeCategory === category ? "category-tab category-tab--active" : "category-tab"} key={category} onClick={() => setActiveCategory(category)} type="button">{category}</button>)}
          </div>
          <div className="order-product-grid">
            {displayedProducts.map((product) => (
              <article className="order-product" key={product.id}>
                <div className="order-product__image"><Image alt={product.name} fill sizes="(max-width: 540px) 45vw, (max-width: 900px) 30vw, 18vw" src={product.image} />{cart[product.id] ? <span className="order-product__quantity">{cart[product.id]} in order</span> : null}</div>
                <div className="order-product__info"><span className="product-card__category">{product.category}</span><h2>{product.name}</h2><p>{product.description}</p><div className="order-product__bottom"><strong>${product.price.toFixed(2)}</strong><button aria-label={`Add ${product.name} to order`} className="add-button" onClick={() => updateQuantity(product.id, 1)} type="button"><Plus aria-hidden="true" size={16} /><span>Add</span></button></div></div>
              </article>
            ))}
          </div>
        </section>

        <aside aria-label="Your order" className="cart-panel">
          <div className="cart-panel__heading"><div><p className="eyebrow">Your little list</p><h2>Your order <span>{itemCount}</span></h2></div><ShoppingBag aria-hidden="true" size={21} /></div>
          {cartItems.length === 0 ? <div className="cart-empty"><span><ShoppingBag aria-hidden="true" size={23} /></span><p>Your order is waiting<br />for something good.</p></div> : (
            <div className="cart-lines">{cartItems.map((product) => (
              <div className="cart-line" key={product.id}>
                <div className="cart-line__text"><strong>{product.name}</strong><span>${(product.price * cart[product.id]).toFixed(2)}</span></div>
                <div aria-label={`${product.name} quantity`} className="quantity-control">
                  <button aria-label={`Remove one ${product.name}`} onClick={() => updateQuantity(product.id, -1)} type="button"><Minus size={13} /></button><span>{cart[product.id]}</span>
                  <button aria-label={`Add one ${product.name}`} onClick={() => updateQuantity(product.id, 1)} type="button"><Plus size={13} /></button>
                  <button aria-label={`Remove ${product.name}`} className="remove-button" onClick={() => updateQuantity(product.id, -cart[product.id])} type="button"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}</div>
          )}
          <div className="cart-total"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div>
          <form className="checkout-form" onSubmit={placeOrder}>
            <label htmlFor="customer-name">Name</label><input autoComplete="name" id="customer-name" name="name" placeholder="Your name" required />
            <label htmlFor="order-type">Enjoy it</label><select defaultValue="Pickup" id="order-type" name="orderType"><option>Pickup</option><option>Dine in</option></select>
            <button className="button button--dark checkout-button" disabled={itemCount === 0} type="submit">Place order <ArrowUpRight aria-hidden="true" size={16} /></button>
            {orderPlaced ? <p aria-live="polite" className="order-confirmation">Order noted, {confirmationName}. We’ll have it ready soon.</p> : null}
            <p className="checkout-note">Payment is taken at the cafe.</p>
          </form>
        </aside>
      </div>
      <footer className="site-footer site-footer--order"><Link className="brand brand--footer" href="/"><span className="brand__mark">N</span><span className="brand__name">NÉST <small>coffee</small></span></Link><p>Good things, made slowly.</p><span>© 2026 NÉST Coffee · La Union</span></footer>
    </main>
  );
}