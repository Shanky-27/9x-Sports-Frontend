"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { supabase } from "@/src/lib/supabase";
import { useCart } from "@/src/context/CartContext";

declare global {
  interface Window {
    Razorpay: any;
  }
}
export function useCheckout() {


const router = useRouter();


const {
 cart,
 addToCart,
 decreaseQty,
 removeFromCart,
 clearCart
}=useCart();



const API =
process.env.NEXT_PUBLIC_API_URL;

const [pickupAddresses, setPickupAddresses] = useState<any[]>([]);
const [selectedPickup, setSelectedPickup] = useState<any>(null);
const [pickupLoading, setPickupLoading] = useState(false);

const [step,setStep]=useState(1);

const [loading,setLoading]=useState(false);

const [showLogin,setShowLogin]=useState(false);


const [shipping,setShipping]=useState<any>(null);

const [order,setOrder]=useState<any>(null);

const [reservationIds, setReservationIds] = useState<string[]>([]);

const [couponCode, setCouponCode] = useState("");
const [discount, setDiscount] = useState(0);

const applyCoupon = (code: string): boolean => {
  if (code.trim().toUpperCase() !== "NXELITE") {
    return false;
  }

  setCouponCode("NXELITE");
  setDiscount(Math.round(total * 0.10 * 100) / 100);

  return true;
};

const removeCoupon = () => {
  setCouponCode("");
  setDiscount(0);
};
const [address,setAddress]=useState({

name:"",
email:"",
mobile:"",
line1:"",
line2:"",
line3:"",
pincode:""

});





// USER LOAD

useEffect(()=>{


const loadUser=async()=>{


const {
data:{
user
}
}=await supabase.auth.getUser();



if(user){


setAddress(prev=>({

...prev,

email:user.email || "",

name:
user.user_metadata?.name || "",

mobile:
user.user_metadata?.phone || ""

}));


}



};


loadUser();



},[]);
useEffect(() => {
  fetchPickupAddresses();
}, []);


const fetchPickupAddresses = async () => {
  try {
    setPickupLoading(true);

    if (!API) {
      throw new Error("API URL is missing");
    }

    const response = await fetch(`${API}/shipping/pickups/1`);
    const data = await response.json();

    console.log("PICKUP API RESPONSE:", data);

    if (!response.ok || !data.success) {
      throw new Error("Unable to fetch pickup addresses");
    }

    // Handle actual ShipLive response structure
    const pickups = Array.isArray(data.pickups?.data?.data)
      ? data.pickups.data.data
      : Array.isArray(data.pickups?.data)
        ? data.pickups.data
        : Array.isArray(data.pickups)
          ? data.pickups
          : [];

    console.log("EXTRACTED PICKUPS:", pickups);

    if (pickups.length === 0) {
      throw new Error("No warehouse pickup address found");
    }

    const activePickup =
      pickups.find((item: any) => item.is_active === true) ||
      pickups[0];

    console.log("SELECTED PICKUP:", activePickup);

    setPickupAddresses(pickups);
    setSelectedPickup(activePickup);

  } catch (error: any) {
    console.error("PICKUP FETCH ERROR:", error);
    toast.error(error.message || "Unable to load pickup addresses");
  } finally {
    setPickupLoading(false);
  }
};
// PAYMENT ABD RAZORPAY
const loadRazorpay = () => {

  return new Promise<boolean>((resolve) => {

    if (window.Razorpay) {

      resolve(true);

      return;

    }


    const script =
      document.createElement("script");


    script.src =
      "https://checkout.razorpay.com/v1/checkout.js";


    script.onload = () => {

      resolve(true);

    };


    script.onerror = () => {

      resolve(false);

    };


    document.body.appendChild(script);

  });

};


// PRICE FORMAT

const getPrice=(price:any)=>{


if(typeof price==="number")
return price;



return Number(
String(price)
.replace(/[^0-9]/g,"")
)||0;


};




const total =
cart.reduce(
(sum,item)=>{

return (
sum+
getPrice(item.price)*
(item.qty || 1)
);

},
0);

useEffect(() => {
  if (couponCode === "NXELITE") {
    setDiscount(Math.round(total * 0.10 * 100) / 100);
  }
}, [total, couponCode]);






// LOGIN CHECK

const startCheckout = async () => {


/* CART CHECK */

if(!cart || cart.length === 0){

toast.error(
"Please add products to cart first"
);

return;

}



/* LOGIN CHECK */

const {
data:{
user
}
}=await supabase.auth.getUser();



if(!user){

setShowLogin(true);

return;

}



setStep(2);


};







const goLogin=()=>{


router.push(
"/auth/login?redirect=/cart"
);


};



const goRegister=()=>{


router.push(
"/auth/register?redirect=/cart"
);


};









// SHIPPING API

const fetchShipping = async () => {
  console.log("FETCH SHIPPING STARTED");

  console.log("SELECTED PICKUP:", selectedPickup);
  console.log("DELIVERY ADDRESS:", address);

  if (!address.pincode) {
    toast.error("Enter pincode");
    return;
  }

  if (!selectedPickup) {
    toast.error("Pickup address not available");
    return;
  }

  try {
    setLoading(true);

    // Use the actual ShipLive warehouse pincode
    const pickupPincode = Number(
      selectedPickup.ppincode || selectedPickup.pincode
    );

    const deliveryPincode = Number(address.pincode);

    if (!pickupPincode || !deliveryPincode) {
      throw new Error("Invalid pickup or delivery pincode");
    }

    console.log("PICKUP PINCODE:", pickupPincode);
    console.log("DELIVERY PINCODE:", deliveryPincode);

    // STEP 1: CHECK SERVICEABILITY
    const service = await fetch(
      `${API}/shipping/serviceability`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ppincode: pickupPincode,
          dpincode: deliveryPincode
        })
      }
    );

    const serviceData = await service.json();

    console.log("SERVICEABILITY RESPONSE:", serviceData);

    if (!service.ok || !serviceData.success) {
      throw new Error(
        serviceData.message || "Delivery not available"
      );
    }

    // STEP 2: GET BEST SHIPPING RATE
    const rate = await fetch(
      `${API}/shipping/best-rate`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ppincode: pickupPincode,
          dpincode: deliveryPincode,
          paymentMode: "prepaid",

          dimmension: cart.map((item: any) => ({
            length: 22,
            width: 18,
            height: 8,
            weight: 0.8,
            qty: item.qty || 1
          })),

          productCode: 15,
          invoiceValue: total,
          insurance: false,
          appointment: false
        })
      }
    );

    const rateData = await rate.json();

    console.log(
      "BEST RATE RESPONSE:",
      rateData
    );

    if (!rate.ok || !rateData.success) {
      throw new Error(
        rateData.message || "Shipping unavailable"
      );
    }

    const recommended = rateData.result?.recommended;

    if (!recommended) {
      throw new Error("Recommended shipping rate not found");
    }

    // STEP 3: SAVE SHIPPING AND MOVE TO STEP 3
    setShipping(recommended);

    console.log("SHIPPING SAVED:", recommended);
    console.log("MOVING CHECKOUT TO STEP 3");

    setStep(3);

  } catch (error: any) {
    console.error("FETCH SHIPPING ERROR:", error);

    toast.error(
      error.message || "Shipping calculation failed"
    );

  } finally {
    setLoading(false);
  }
};



const getCostBreakdown = () => {
  const itemsSubtotal = Number(total || 0);
  const discountAmount = Number(discount || 0);
  const shippingAmount = Number(shipping?.total || 0);

  // Future charges: keep 0 until actually applicable
  const handling = 0;
  const packaging = 0;
  const paymentGateway = 0;
  const otherCharges: {
    label: string;
    amount: number;
  }[] = [];

  const otherTotal = otherCharges.reduce(
    (sum, charge) => sum + Number(charge.amount || 0),
    0
  );

  const grandTotal =
    Math.max(0, itemsSubtotal - discountAmount) +
    shippingAmount +
    handling +
    packaging +
    paymentGateway +
    otherTotal;

  return {
    itemsSubtotal,
    discount: discountAmount,
    shipping: shippingAmount,
    handling,
    packaging,
    paymentGateway,
    otherCharges,
    grandTotal,
    amountPaid: grandTotal,
    balanceDue: 0,
  };
};

const verifyPaymentAndCreateOrder = async (
  razorpayResponse: any,
  token: string,
  orderReference: string,
  reservationIdsToConfirm: string[]
  
) => {
  try {
    setLoading(true);
const costBreakdown = getCostBreakdown();
    const response =
await fetch(

`${API}/shipping/create-order`,

{

method:"POST",

headers:{

"Content-Type":
"application/json",
  "Authorization":`Bearer ${token}`
},


body:JSON.stringify({
cart:cart,

pickupId: selectedPickup?.id,

      razorpay_payment_id:
        razorpayResponse.razorpay_payment_id,

      razorpay_order_id:
        razorpayResponse.razorpay_order_id,

      razorpay_signature:
        razorpayResponse.razorpay_signature,



delivery:{


name:address.name,


email:address.email,


mobile:address.mobile,


address:{


line1:address.line1,

line2:address.line2,

line3:address.line3

},


pincode:
Number(address.pincode),


isSaved:false


},



costBreakdown: costBreakdown,


shipment:{


shipmentType:
"Forward",


paymentMode:
"prepaid",

orderReference:
`ORD${Date.now().toString().slice(-12)}`,

invoiceVal: Math.max(0, total - discount),


subProductCategory:
"Footwear",


productCode:25,


partnerId:shipping?.partnerId,


insurance:false,


appointment:false


},






dimensions:


cart.map(item=>({


length:22,

width:18,

height:8,

weight:0.8,

qty:item.qty || 1


})),





taxDetails:{


gst:"",

hsnCode:"",

ewayBill:""


}





})


}

);




    const data = await response.json();

    console.log(
      "VERIFY + CREATE ORDER RESPONSE:",
      data
    );

    if (response.ok && data.success) {

  console.log(
    "ORDER CREATED SUCCESSFULLY"
  );

  console.log(
    "CONFIRMING RESERVATIONS:",
    reservationIdsToConfirm
  );


  try {

    await confirmReservations(
      reservationIdsToConfirm
    );

    console.log(
      "INVENTORY CONFIRMED SUCCESSFULLY"
    );

  } catch (inventoryError) {

    console.error(
      "INVENTORY CONFIRMATION FAILED:",
      inventoryError
    );

    toast.error(
      "Payment successful, but inventory update failed. Please contact support."
    );

    return;

  }


  setOrder(
    data.shipment
  );


  clearCart();


  setReservationIds([]);


  setStep(4);


  return;
}


    /*
     * Payment succeeded but ShipLive failed
     */
    if (data.paymentSuccessful) {

      console.error(
        "PAYMENT SUCCESS BUT SHIPMENT FAILED:",
        data
      );

      toast.error(
        "Payment successful, but order creation failed. Please contact support."
      );

      return;
    }

    toast.error(
      data.message ||
      "Payment verification failed"
    );

  } catch (error) {

    console.error(
      "VERIFY PAYMENT ERROR:",
      error
    );

    toast.error(
      "Payment verification failed"
    );

  } finally {

    setLoading(false);

  }
};

const confirmReservations = async (
  ids: string[]
) => {

  console.log(
    "CONFIRMING RESERVATIONS:",
    ids
  );

  for (const id of ids) {

    const {
      data,
      error
    } = await supabase.rpc(
      "confirm_inventory_reservation",
      {
        p_reservation_id: id
      }
    );

    console.log(
      "CONFIRM INVENTORY RESPONSE:",
      {
        id,
        data,
        error
      }
    );

    if (error) {
      throw error;
    }
  }
};

const releaseReservations = async (
  ids: string[]
) => {

  if (!ids || ids.length === 0) {
    return;
  }

  for (const reservationId of ids) {

    const { error } =
      await supabase.rpc(
        "release_reservation",
        {
          p_reservation_id:
            reservationId
        }
      );

    if (error) {

      console.error(
        "Failed to release reservation:",
        error
      );

    }

  }

};

const reserveInventory = async (
  orderReference: string
) => {

  const {
    data: {
      user
    }
  } = await supabase.auth.getUser();


  if (!user) {

    toast.error(
      "Please login again"
    );

    return null;

  }


  const createdReservationIds: string[] = [];


  try {

    /*
     * Reserve every cart item
     */

    for (const item of cart) {

      const {
        data,
        error
      } = await supabase.rpc(
        "reserve_inventory",
        {

          p_user_id:
            user.id,

          p_product_id:
            Number(item.id),

          p_size:
            String(item.size),

          p_quantity:
            Number(item.qty || 1),

          p_order_reference:
            orderReference,

          p_expiry_minutes:
            10

        }
      );


      if (error) {

        console.error(
          "Inventory reservation failed:",
          error
        );

        throw error;

      }


      if (!data) {

        throw new Error(
          "Unable to create inventory reservation"
        );

      }


      createdReservationIds.push(
        data
      );

    }


    /*
     * Save reservation IDs
     */

    setReservationIds(
      createdReservationIds
    );


    return createdReservationIds;


  } catch (error: any) {

    console.error(
      "RESERVATION ERROR:",
      error
    );


    /*
     * If one item failed,
     * release reservations already created.
     */

    await releaseReservations(
      createdReservationIds
    );


    setReservationIds([]);


    /*
     * Show friendly message
     */

    const message =
      error?.message ||
      "One or more products are no longer available.";


    toast.error(
      message
        .replace("Error:", "")
        .trim()
    );


    return null;

  }

};
const placeOrder = async () => {
  let activeReservationIds: string[] = [];

  try {

    setLoading(true);


    /*
    ==========================================
    1. CHECK USER SESSION
    ==========================================
    */

    const {
      data: {
        session
      }
    } =
      await supabase.auth.getSession();


    const token =
      session?.access_token;


    if (!token) {

      toast.error(
        "Please login again"
      );

      setLoading(false);

      return;

    }


    /*
    ==========================================
    2. CHECK CART
    ==========================================
    */

    if (
      !cart ||
      cart.length === 0
    ) {

      toast.error(
        "Your cart is empty"
      );

      setLoading(false);

      return;

    }


    /*
    ==========================================
    3. CREATE ORDER REFERENCE
    ==========================================
    */

    const orderReference =
      `ORD${Date.now()
        .toString()
        .slice(-12)}`;


    /*
    ==========================================
    4. RESERVE INVENTORY
    ==========================================
    */

  const reservations =
  await reserveInventory(
    orderReference
  );

if (
  !reservations ||
  reservations.length === 0
) {

  setLoading(false);

  return;

}

activeReservationIds =
  reservations;



    /*
     * If reservation failed,
     * STOP EVERYTHING.
     */

    // if (
    //   !reservations ||
    //   reservations.length === 0
    // ) {

    //   setLoading(false);

    //   return;

    // }


    console.log(
      "INVENTORY RESERVED:",
      reservations
    );


    /*
    ==========================================
    5. LOAD RAZORPAY
    ==========================================
    */

    const razorpayLoaded =
      await loadRazorpay();


    if (!razorpayLoaded) {

      await releaseReservations(
        reservations
      );

      setReservationIds([]);


      toast.error(
        "Unable to load Razorpay"
      );


      setLoading(false);

      return;

    }


    /*
    ==========================================
    6. CALCULATE FINAL AMOUNT
    ==========================================
    */

    const shippingCharge =
      Number(
        shipping?.total || 0
      );

const discountedSubtotal = Math.max(0, total - discount);

const payableTotal =
  discountedSubtotal + shippingCharge;


    console.log(
      "Razorpay Subtotal:",
      total
    );


    console.log(
      "Razorpay Shipping:",
      shippingCharge
    );


    console.log(
      "Razorpay Final Total:",
      payableTotal
    );


    /*
    ==========================================
    7. CREATE RAZORPAY ORDER
    ==========================================
    */

    const razorpayResponse =
      await fetch(
        `${API}/payment/create-order`,
        {

          method: "POST",

          headers: {

            "Content-Type":
              "application/json",

            "Authorization":
              `Bearer ${token}`

          },

          body:
            JSON.stringify({

              amount:
                payableTotal,

              receipt:
                orderReference

            })

        }
      );


    const razorpayData =
      await razorpayResponse.json();


    /*
    ==========================================
    8. RAZORPAY ORDER FAILED
    ==========================================
    */

    if (
      !razorpayResponse.ok ||
      !razorpayData.success
    ) {

      await releaseReservations(
        reservations
      );

      setReservationIds([]);


      toast.error(
        razorpayData.message ||
        "Unable to start payment"
      );


      setLoading(false);

      return;

    }


    /*
    ==========================================
    9. RAZORPAY OPTIONS
    ==========================================
    */

    const options = {

      key:
        process.env
          .NEXT_PUBLIC_RAZORPAY_KEY_ID,


      amount:
        razorpayData.order.amount,


      currency:
        razorpayData.order.currency,


      name:
        "NX Sports Gear",


      description:
        `Order ${orderReference}`,


order_id: razorpayData.order.id,

      prefill: {

        name:
          address.name,

        email:
          address.email,

        contact:
          address.mobile

      },


      notes: {

        orderReference

      },


      theme: {

        color:
          "#000000"

      },


      /*
      ==========================================
      10. PAYMENT SUCCESS
      ==========================================
      */

      handler:
        async (
          response: any
        ) => {

          console.log(
            "RAZORPAY SUCCESS:",
            response
          );


          await verifyPaymentAndCreateOrder(
            response,
            token,
            orderReference,
            reservations
          );

        },


      /*
      ==========================================
      11. USER CLOSES RAZORPAY
      ==========================================
      */

      modal: {

        ondismiss:
          async () => {

            console.log(
              "PAYMENT CANCELLED"
            );


            await releaseReservations(
              reservations
            );


            setReservationIds([]);


            setLoading(false);


            toast.error(
              "Payment cancelled"
            );

          }

      }

    };


    /*
    ==========================================
    12. CREATE RAZORPAY INSTANCE
    ==========================================
    */

    const razorpay =
      new window.Razorpay(
        options
      );


    /*
    ==========================================
    13. PAYMENT FAILED
    ==========================================
    */

    razorpay.on(
      "payment.failed",
      async (
        response: any
      ) => {

        console.log(
          "RAZORPAY PAYMENT FAILED:",
          response
        );


        await releaseReservations(
          reservations
        );


        setReservationIds([]);


        setLoading(false);


        toast.error(
          response.error
            ?.description ||
          "Payment failed"
        );

      }
    );


    /*
    ==========================================
    14. OPEN RAZORPAY
    ==========================================
    */

    razorpay.open();


  }  catch (error: any) {

  console.error(
    "PLACE ORDER ERROR:",
    error
  );


  if (
    activeReservationIds.length > 0
  ) {

    await releaseReservations(
      activeReservationIds
    );

    setReservationIds([]);

  }


  setLoading(false);


  if (
    error?.code === "P0001" &&
    error?.message?.includes(
      "available for size"
    )
  ) {

    toast.error(
      "Sorry, this size is no longer available."
    );

    return;

  }


  toast.error(
    "Unable to start payment"
  );

}

};




return {


cart,

 couponCode,
  discount,
  applyCoupon,
removeCoupon,
add:addToCart,

decrease:decreaseQty,

remove:removeFromCart,


clearCart,


step,

setStep,


loading,


showLogin,


setShowLogin,



address,

setAddress,



shipping,


order,


total,



startCheckout,


fetchShipping,


placeOrder,



goLogin,

goRegister,
pickupAddresses,
selectedPickup,
setSelectedPickup,
pickupLoading,
fetchPickupAddresses,


};




}
