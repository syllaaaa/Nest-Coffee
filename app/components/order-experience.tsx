"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { categories, products, type CafeProduct, type Category } from "../menu-data";
import SiteHeader from "./site-header";

type DrinkSize = "12oz" | "16oz";
type DrinkTemp = "Hot" | "Cold";
type PaymentMethod = "GCash" | "Cash";
type CartItem = {
  productId: string;
  quantity: number;
  size?: DrinkSize;
  temp?: DrinkTemp;
};
type Cart = Record<string, CartItem>;

const sizeOptions: DrinkSize[] = ["12oz", "16oz"];
const tempOptions: DrinkTemp[] = ["Hot", "Cold"];

function hasDrinkOptions(product: CafeProduct) {
  return product.category === "Coffee" || product.category === "Matcha";
}

function getProductPrice(product: CafeProduct, size?: DrinkSize) {
  if (hasDrinkOptions(product)) return size === "16oz" ? 200 : 100;
  return product.price;
}

export default function OrderExperience() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [cart, setCart] = useState<Cart>({});
  const [selectedOptions, setSelectedOptions] = useState<Record<string, { size: DrinkSize; temp: DrinkTemp }>>({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [confirmationName, setConfirmationName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Cash");
  const [confirmationPayment, setConfirmationPayment] = useState<PaymentMethod>("Cash");
  const displayedProducts = activeCategory === "All" ? products : products.filter((product) => product.category === activeCategory);
  const cartItems = Object.entries(cart).flatMap(([key, cartItem]) => {
    const product = products.find((item) => item.id === cartItem.productId);
    return product ? [{ key, product, cartItem }] : [];
  });
  const itemCount = cartItems.reduce((sum, item) => sum + item.cartItem.quantity, 0);
  const total = cartItems.reduce((sum, item) => sum + getProductPrice(item.product, item.cartItem.size) * item.cartItem.quantity, 0);

  function getProductOptions(productId: string) {
    return selectedOptions[productId] ?? { size: "12oz" as DrinkSize, temp: "Hot" as DrinkTemp };
  }

  function updateProductOption(productId: string, next: { size?: DrinkSize; temp?: DrinkTemp }) {
    setSelectedOptions((current) => ({
      ...current,
      [productId]: {
        size: next.size ?? current[productId]?.size ?? "12oz",
        temp: next.temp ?? current[productId]?.temp ?? "Hot",
      },
    }));
  }

  function updateQuantity(cartKey: string, change: number) {
    setCart((currentCart) => {
      const currentItem = currentCart[cartKey];
      if (!currentItem) return currentCart;
      const nextQuantity = currentItem.quantity + change;
      const nextCart = { ...currentCart };
      if (nextQuantity <= 0) delete nextCart[cartKey];
      else nextCart[cartKey] = { ...currentItem, quantity: nextQuantity };
      return nextCart;
    });
    setOrderPlaced(false);
  }

  function addToCart(productId: string) {
    const nextOptions = getProductOptions(productId);
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    const cartKey = hasDrinkOptions(product) ? `${productId}:${nextOptions.size}:${nextOptions.temp}` : productId;
    setCart((currentCart) => {
      const existing = currentCart[cartKey];
      return {
        ...currentCart,
        [cartKey]: {
          productId,
          quantity: (existing?.quantity ?? 0) + 1,
          ...(hasDrinkOptions(product) ? nextOptions : {}),
        },
      };
    });
    setOrderPlaced(false);
  }

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (itemCount === 0) return;
    const formData = new FormData(event.currentTarget);
    setConfirmationName(String(formData.get("name") ?? "friend"));
    setConfirmationPayment(paymentMethod);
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
            {displayedProducts.map((product) => {
              const productOptions = getProductOptions(product.id);
              const productQuantity = cartItems.filter((item) => item.product.id === product.id).reduce((sum, item) => sum + item.cartItem.quantity, 0);
              return (
                <article className="order-product" key={product.id}>
                  <div className="order-product__image"><Image alt={product.name} fill sizes="(max-width: 540px) 45vw, (max-width: 900px) 30vw, 18vw" src={product.image} />{productQuantity ? <span className="order-product__quantity">{productQuantity} in order</span> : null}</div>
                  <div className="order-product__info">
                    <span className="product-card__category">{product.category}</span>
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    {hasDrinkOptions(product) ? (
                      <div className="order-product__options">
                        <div className="option-group" aria-label={`${product.name} size`}>
                          {sizeOptions.map((size) => (
                            <button aria-pressed={productOptions.size === size} className={productOptions.size === size ? "option-chip option-chip--active" : "option-chip"} key={size} onClick={() => updateProductOption(product.id, { size })} type="button">{size}</button>
                          ))}
                        </div>
                        <div className="option-group" aria-label={`${product.name} temperature`}>
                          {tempOptions.map((temp) => (
                            <button aria-pressed={productOptions.temp === temp} className={productOptions.temp === temp ? "option-chip option-chip--active" : "option-chip"} key={temp} onClick={() => updateProductOption(product.id, { temp })} type="button">{temp}</button>
                          ))}
                        </div>
                      </div>
                    ) : null}
                    <div className="order-product__bottom"><strong>₱{getProductPrice(product, productOptions.size).toFixed(2)}</strong><button aria-label={`Add ${product.name} to order`} className="add-button" onClick={() => addToCart(product.id)} type="button"><Plus aria-hidden="true" size={16} /><span>Add</span></button></div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <aside aria-label="Your order" className="cart-panel">
          <div className="cart-panel__heading"><div><p className="eyebrow">Your little list</p><h2>Your order <span>{itemCount}</span></h2></div><ShoppingBag aria-hidden="true" size={21} /></div>
          {cartItems.length === 0 ? <div className="cart-empty"><span><ShoppingBag aria-hidden="true" size={23} /></span><p>Your order is waiting<br />for something good.</p></div> : (
            <div className="cart-lines">{cartItems.map(({ key, product, cartItem }) => {
              return (
                <div className="cart-line" key={key}>
                  <div className="cart-line__text"><strong>{product.name}</strong><span>₱{(getProductPrice(product, cartItem.size) * cartItem.quantity).toFixed(2)}</span></div>
                  {hasDrinkOptions(product) ? <div className="cart-line__meta">{cartItem.size ?? "12oz"} · {cartItem.temp ?? "Hot"}</div> : null}
                  <div aria-label={`${product.name} quantity`} className="quantity-control">
                    <button aria-label={`Remove one ${product.name}`} onClick={() => updateQuantity(key, -1)} type="button"><Minus size={13} /></button><span>{cartItem.quantity}</span>
                    <button aria-label={`Add one ${product.name}`} onClick={() => updateQuantity(key, 1)} type="button"><Plus size={13} /></button>
                    <button aria-label={`Remove ${product.name}`} className="remove-button" onClick={() => updateQuantity(key, -cartItem.quantity)} type="button"><Trash2 size={14} /></button>
                  </div>
                </div>
              );
            })}</div>
          )}
          <div className="cart-total"><span>Subtotal</span><strong>₱{total.toFixed(2)}</strong></div>
          <form className="checkout-form" onSubmit={placeOrder}>
            <label htmlFor="customer-name">Name</label><input autoComplete="name" id="customer-name" name="name" placeholder="Your name" required />
            <label htmlFor="order-type">Enjoy it</label><select defaultValue="Pickup" id="order-type" name="orderType"><option>Pickup</option><option>Dine in</option></select>
            <fieldset className="payment-method">
              <legend>Payment method</legend>
              <div className="payment-method__options">
                {(["GCash", "Cash"] as const).map((method) => (
                  <label className={paymentMethod === method ? "payment-method__option payment-method__option--active" : "payment-method__option"} key={method}>
                    <input checked={paymentMethod === method} name="paymentMethod" onChange={() => setPaymentMethod(method)} type="radio" value={method} />
                    <span>{method}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button className="button button--dark checkout-button" disabled={itemCount === 0} type="submit">Place order <ArrowUpRight aria-hidden="true" size={16} /></button>
            {orderPlaced ? <p aria-live="polite" className="order-confirmation">Order noted, {confirmationName}. Payment: {confirmationPayment}. We’ll have it ready soon.</p> : null}
            <p className="checkout-note">Pay at the cafe using GCash or cash.</p>
          </form>
        </aside>
      </div>
      <footer className="site-footer site-footer--order"><Link className="brand brand--footer" href="/"><span className="brand__mark">N</span><span className="brand__name">NÉST <small>coffee</small></span></Link><p>Good things, made slowly.</p><span>© 2026 NÉST Coffee</span></footer>
    </main>
  );
}