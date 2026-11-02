"use client";

import { useCheckout } from "@/src/app/hooks/useCheckout";
import { useRouter } from "next/navigation";
import CheckoutSteps from "@/src/components/cart/CheckoutSteps";
import CartItem from "@/src/components/cart/CartItem";
import OrderSummary from "@/src/components/cart/OrderSummary";
import AddressForm from "@/src/components/cart/AddressForm";
import ShippingCard from "@/src/components/cart/ShippingCard";
import SuccessCard from "@/src/components/cart/SuccessCard";
import LoginModal from "@/src/components/cart/LoginModal";

export default function CartPage() {
const checkout = useCheckout();
const router = useRouter();

if(checkout.step === 4){
return (
<section className="checkout-page">
<LoginModal
open={checkout.showLogin}
onLogin={checkout.goLogin}
onRegister={checkout.goRegister}
/>
<div className="success-center">
<SuccessCard
order={checkout.order}
/>
</div>
</section>
);
}

return (  
<section className="checkout-page">
<LoginModal
open={checkout.showLogin}
onLogin={checkout.goLogin}
onRegister={checkout.goRegister}
/>
<div className="checkout-container">
<CheckoutSteps step={checkout.step} />
<div className="checkout-grid">
<div className="checkout-left">
{checkout.step === 1 && (
<>
<h1>Your Cart</h1>
{
checkout.cart.length === 0 ?
<div className="empty-cart">

<button
className="btn-ghost"
onClick={()=>router.push("/")}
>
Continue Shopping
</button>

</div>

:

checkout.cart.map((item:any)=>(

<CartItem
key={item.id + item.size}
item={item}
onIncrease={()=>checkout.add(item)}
onDecrease={()=>
checkout.decrease(item.id,item.size)
}
onRemove={()=>
checkout.remove(item.id,item.size)
}
/>
))
}
</>
)}
{checkout.step === 2 && (
  <AddressForm
    address={checkout.address}
    setAddress={checkout.setAddress}
    onBack={() => checkout.setStep(1)}

    setPickupAddress={checkout.setSelectedPickup}

    onNext={(pickup) => {
      console.log("WAREHOUSE RECEIVED:", pickup);

      checkout.setSelectedPickup(pickup);

      checkout.fetchShipping();
    }}

    loading={checkout.loading}
  />
)}
{checkout.step === 3 && (
<ShippingCard
shipping={checkout.shipping}
loading={checkout.loading}
onBack={()=>checkout.setStep(2)}
onPlace={checkout.placeOrder}
/>
)}
</div>
<OrderSummary
  cart={checkout.cart}
  total={checkout.total}
  shipping={checkout.shipping}
  step={checkout.step}
  onCheckout={checkout.startCheckout}
  discount={checkout.discount}
  couponCode={checkout.couponCode}
  applyCoupon={checkout.applyCoupon}
  removeCoupon={checkout.removeCoupon}
/>
</div>

</div>

</section>
);
}