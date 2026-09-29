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



const [step,setStep]=useState(1);

const [loading,setLoading]=useState(false);

const [showLogin,setShowLogin]=useState(false);


const [shipping,setShipping]=useState<any>(null);

const [order,setOrder]=useState<any>(null);

const [reservationIds, setReservationIds] = useState<string[]>([]);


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

const fetchShipping=async()=>{


if(!address.pincode){


toast.error(
"Enter pincode"
);


return;


}




try{


setLoading(true);



// SERVICEABILITY

const service =
await fetch(

`${API}/shipping/serviceability`,

{

method:"POST",

headers:{

"Content-Type":
"application/json"

},

body:JSON.stringify({

ppincode:400078,

dpincode:Number(address.pincode)

})

}

);



const serviceData =
await service.json();

console.log(serviceData);

if(!serviceData.success){


toast.error(
"Delivery not available"
);


return;


}







// BEST RATE


const rate =
await fetch(

`${API}/shipping/best-rate`,

{

method:"POST",

headers:{

"Content-Type":
"application/json"

},


body:JSON.stringify({


ppincode:400078,

dpincode:Number(address.pincode),


paymentMode:
"prepaid",



dimmension:

cart.map(item=>({


length:22,

width:18,

height:8,

weight:0.8,

qty:item.qty || 1


})),



productCode:15,


invoiceValue:total,


insurance:false,


appointment:false



})


}


);



const rateData =
await rate.json();
console.log(
"BEST RATE RESPONSE",
JSON.stringify(rateData,null,2)
);

if(!rateData.success){


toast.error(
"Shipping unavailable"
);


return;


}



setShipping(
rateData.result.recommended
);



setStep(3);



}


catch(err){


console.log(err);


toast.error(
"Shipping error"
);


}



finally{


setLoading(false);


}



};










const verifyPaymentAndCreateOrder = async (
  razorpayResponse: any,
  token: string,
  orderReference: string,
  reservationIdsToConfirm: string[]
) => {
  try {
    setLoading(true);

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

pickupId:1,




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






shipment:{


shipmentType:
"Forward",


paymentMode:
"prepaid",

orderReference:
`ORD${Date.now().toString().slice(-12)}`,

invoiceVal:
total,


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

// const placeOrder = async () => {

//   try {

//     setLoading(true);


//     /*
//     ==========================================
//     GET USER TOKEN
//     ==========================================
//     */

//     const token =
//       (
//         await supabase.auth.getSession()
//       )
//         .data
//         .session
//         ?.access_token;


//     if (!token) {

//       toast.error(
//         "Please login again"
//       );

//       setLoading(false);

//       return;

//     }


//     /*
//     ==========================================
//     LOAD RAZORPAY
//     ==========================================
//     */
// const shippingCharge =
//   Number(shipping?.total || 0);

// const payableTotal =
//   total + shippingCharge;

// console.log("Razorpay Subtotal:", total);
// console.log("Razorpay Shipping:", shippingCharge);
// console.log("Razorpay Final Total:", payableTotal);
//     const razorpayLoaded =
//       await loadRazorpay();


//     if (!razorpayLoaded) {

//       toast.error(
//         "Unable to load Razorpay"
//       );

//       setLoading(false);

//       return;

//     }


//     /*
//     ==========================================
//     CREATE RAZORPAY ORDER
//     ==========================================
//     */

//     const orderReference =
//       `ORD${Date.now()
//         .toString()
//         .slice(-12)}`;


//     const razorpayResponse =
//       await fetch(
//         `${API}/payment/create-order`,
//         {

//           method: "POST",

//           headers: {

//             "Content-Type":
//               "application/json",

//             "Authorization":
//               `Bearer ${token}`

//           },

//           body:
//             JSON.stringify({

//               amount:
//                 payableTotal,

//               receipt:
//                 orderReference

//             })

//         }
//       );


//     const razorpayData =
//       await razorpayResponse.json();


//     if (
//       !razorpayResponse.ok ||
//       !razorpayData.success
//     ) {

//       toast.error(
//         razorpayData.message ||
//         "Unable to start payment"
//       );

//       setLoading(false);

//       return;

//     }


//     /*
//     ==========================================
//     RAZORPAY CHECKOUT
//     ==========================================
//     */

//     const options = {

//       key:
//         process.env
//           .NEXT_PUBLIC_RAZORPAY_KEY_ID,

//       amount:
//         razorpayData.order.amount,

//       currency:
//         razorpayData.order.currency,

//       name:
//         "NX Sports Gear",

//       description:
//         `Order ${orderReference}`,

//       order:
//         razorpayData.order.id,

//       prefill: {

//         name:
//           address.name,

//         email:
//           address.email,

//         contact:
//           address.mobile

//       },

//       notes: {

//         orderReference

//       },

//       theme: {

//         color:
//           "#000000"

//       },


//       /*
//       ==========================================
//       PAYMENT SUCCESS CALLBACK
//       ==========================================
//       */

//       handler:
//         async (
//           response: any
//         ) => {

//           await verifyPaymentAndCreateOrder(
//             response,
//             token,
//             orderReference
//           );

//         },


//       /*
//       ==========================================
//       USER CLOSES RAZORPAY
//       ==========================================
//       */

//       modal: {

//         ondismiss: () => {

//           setLoading(false);

//           toast.error(
//             "Payment cancelled"
//           );

//         }

//       }

//     };


//     const razorpay =
//       new window.Razorpay(
//         options
//       );


//     /*
//     ==========================================
//     PAYMENT FAILURE
//     ==========================================
//     */

//     razorpay.on(
//       "payment.failed",
//       (response: any) => {

//         console.log(
//           "RAZORPAY PAYMENT FAILED:",
//           response
//         );


//         setLoading(false);


//         toast.error(
//           response.error
//             ?.description ||
//           "Payment failed"
//         );

//       }
//     );


//     /*
//     ==========================================
//     OPEN RAZORPAY
//     ==========================================
//     */

//     razorpay.open();


//   } catch (error) {

//     console.error(
//       "PLACE ORDER ERROR:",
//       error
//     );


//     setLoading(false);


//     toast.error(
//       "Unable to start payment"
//     );

//   }

// };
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


    const payableTotal =
      total + shippingCharge;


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


      order:
        razorpayData.order.id,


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

goRegister



};




}
