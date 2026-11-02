
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
interface Props {
  address: any;
  setAddress: (value: any) => void;
  onBack: () => void;
  onNext: (pickup: any) => void;
  setPickupAddress: (pickup: any) => void;
  loading: boolean;
}
export default function AddressForm({
  address,
  setAddress,
  onBack,
  onNext,
  setPickupAddress,
  loading
}: Props) {
  const API = process.env.NEXT_PUBLIC_API_URL;

  const [pickup, setPickup] = useState<any>(null);
  const [pickupLoading, setPickupLoading] = useState(false);
  const [pickupError, setPickupError] = useState(false);


  // ==========================================
  // FETCH SHIPLIVE WAREHOUSE PICKUP ADDRESS
  // ==========================================

  const fetchPickup = async () => {

    try {

      setPickupLoading(true);
      setPickupError(false);

      if (!API) {
        throw new Error("API URL is missing");
      }

      const response = await fetch(
        `${API}/shipping/pickups/1`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          },
          cache: "no-store"
        }
      );

      const data = await response.json();

      console.log(
        "SHIPLIVE PICKUP RESPONSE:",
        JSON.stringify(data, null, 2)
      );

      if (!response.ok || !data.success) {
        throw new Error(
          data.error?.message ||
          "Unable to fetch pickup address"
        );
      }

      // ACTUAL SHIPLIVE RESPONSE STRUCTURE:
      // data.pickups.data.data

      const pickups = Array.isArray(
        data.pickups?.data?.data
      )
        ? data.pickups.data.data
        : [];

      console.log(
        "EXTRACTED PICKUP ADDRESSES:",
        pickups
      );

      if (pickups.length === 0) {
        throw new Error(
          "No warehouse pickup address found"
        );
      }

      // PREFER ACTIVE WAREHOUSE
      const activePickup =
        pickups.find(
          (item: any) => item.is_active === true
        ) || pickups[0];

      console.log(
        "SELECTED WAREHOUSE:",
        JSON.stringify(activePickup, null, 2)
      );

      // VALIDATE REQUIRED FIELDS
      if (
        !activePickup.id ||
        !activePickup.ppincode
      ) {
        throw new Error(
          "Warehouse pickup ID or pincode is missing"
        );
      }

      setPickup(activePickup);

// SEND WAREHOUSE ADDRESS TO PARENT
setPickupAddress(activePickup);

    } catch (error: any) {

      console.error(
        "PICKUP FETCH ERROR:",
        error
      );

      setPickup(null);
      setPickupError(true);

      toast.error(
        error.message ||
        "Unable to load warehouse address"
      );

    } finally {

      setPickupLoading(false);

    }

  };


  // LOAD PICKUP ADDRESS ON COMPONENT MOUNT
  useEffect(() => {

    fetchPickup();

  }, []);


  // ==========================================
  // UPDATE DELIVERY ADDRESS
  // ==========================================

  const update = (
    key: string,
    value: string
  ) => {

    setAddress({
      ...address,
      [key]: value
    });

  };


  // ==========================================
  // VALIDATE DELIVERY ADDRESS
  // ==========================================

  
const handleContinue = () => {
  if (!address.name?.trim()) {
    return toast.error("Enter your full name");
  }

  if (!/^[0-9]{10}$/.test(address.mobile || "")) {
    return toast.error("Enter a valid 10-digit mobile number");
  }

  if (
    !address.email?.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email)
  ) {
    return toast.error("Enter a valid email address");
  }

  if (!address.line1?.trim()) {
    return toast.error("Address Line 1 is required");
  }

  if ((address.line1 || "").length > 30) {
    return toast.error("Address Line 1 can be maximum 30 characters");
  }

  if ((address.line2 || "").length > 30) {
    return toast.error("Address Line 2 can be maximum 30 characters");
  }

  if ((address.line3 || "").length > 30) {
    return toast.error("Address Line 3 can be maximum 30 characters");
  }

  if (!/^[0-9]{6}$/.test(address.pincode || "")) {
    return toast.error("Enter a valid 6-digit pincode");
  }

  if (!pickup?.id || !pickup?.ppincode) {
    return toast.error("Warehouse pickup address is unavailable");
  }

  console.log("Address validation successful");
  console.log("Calling onNext");

// UPDATE PARENT WAREHOUSE STATE
setPickupAddress(pickup);

// CALL SHIPPING FUNCTION WITH PICKUP
onNext(pickup);
};


  // ==========================================
  // UI
  // ==========================================

  return (

    <div className="form-card">

      <h2>
        Delivery Address
      </h2>


      {/* CUSTOMER DELIVERY ADDRESS */}

      <div className="form-grid">

        <input
          type="text"
          placeholder="Full Name"
          value={address.name || ""}
          onChange={(e) =>
            update("name", e.target.value)
          }
        />


        <input
          type="tel"
          placeholder="Mobile Number"
          maxLength={10}
          value={address.mobile || ""}
          onChange={(e) =>
            update(
              "mobile",
              e.target.value.replace(/\D/g, "")
            )
          }
        />


        <input
          type="email"
          className="full"
          placeholder="Email"
          value={address.email || ""}
          onChange={(e) =>
            update("email", e.target.value)
          }
        />


        <input
          className="full"
          placeholder="Address Line 1"
          maxLength={30}
          value={address.line1 || ""}
          onChange={(e) =>
            update("line1", e.target.value)
          }
        />


        <input
          className="full"
          placeholder="Address Line 2"
          maxLength={30}
          value={address.line2 || ""}
          onChange={(e) =>
            update("line2", e.target.value)
          }
        />


        <input
          placeholder="Address Line 3"
          maxLength={30}
          value={address.line3 || ""}
          onChange={(e) =>
            update("line3", e.target.value)
          }
        />


        <input
          type="text"
          placeholder="Pincode"
          maxLength={6}
          value={address.pincode || ""}
          onChange={(e) =>
            update(
              "pincode",
              e.target.value.replace(/\D/g, "")
            )
          }
        />

      </div>
      {/* ======================================
          FORM ACTIONS
      ====================================== */}

      <div className="form-actions">

        <button
          type="button"
          className="secondary-btn"
          onClick={onBack}
        >
          Back
        </button>


       
<button
  type="button"
  className="primary-btn"
  onClick={() => {
    console.log("Continue button clicked");
    handleContinue();
  }}
  disabled={loading}
>
  Continue
</button>


      </div>

    </div>

  );

}
