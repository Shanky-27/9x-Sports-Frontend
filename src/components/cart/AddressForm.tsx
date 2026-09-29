import toast from "react-hot-toast";

interface Props {

address:any;

setAddress:(value:any)=>void;

onBack:()=>void;

onNext:()=>void;

loading:boolean;

}



export default function AddressForm({

address,

setAddress,

onBack,

onNext,

loading

}:Props){

const handleContinue = () => {

  if (!address.name.trim()) {
    return toast.error("Enter your full name");
  }

  if (!address.mobile || address.mobile.length !== 10) {
    return toast.error("Enter a valid mobile number");
  }

  if (!address.email.trim()) {
    return toast.error("Enter your email");
  }

  if (!address.line1.trim()) {
    return toast.error("Address Line 1 is required");
  }

  if (address.line1.length > 30) {
    return toast.error("Address Line 1 can be maximum 30 characters");
  }

  if (address.line2.length > 30) {
    return toast.error("Address Line 2 can be maximum 30 characters");
  }

  if (address.line3.length > 30) {
    return toast.error("Address Line 3 can be maximum 30 characters");
  }

  if (!address.pincode || address.pincode.length !== 6) {
    return toast.error("Enter a valid 6-digit pincode");
  }

  onNext();
};

const update=(key:string,value:string)=>{


setAddress({

...address,

[key]:value

});


};



return (

<div className="form-card">


<h2>
Delivery Address
</h2>



<div className="form-grid">


<input

placeholder="Full Name"

value={address.name}

onChange={(e)=>
update("name",e.target.value)
}

/>



<input
  placeholder="Mobile Number"
  maxLength={10}
  value={address.mobile}
  onChange={(e)=>
    update(
      "mobile",
      e.target.value.replace(/\D/g,"")
    )
  }
/>


<input

className="full"

placeholder="Email"

value={address.email}

onChange={(e)=>
update("email",e.target.value)
}

/>




<input
  className="full"
  placeholder="Address Line 1"
  maxLength={30}
  value={address.line1}
  onChange={(e)=>update("line1",e.target.value)}
/>

<input
  className="full"
  placeholder="Address Line 2"
  maxLength={30}
  value={address.line2}
  onChange={(e)=>update("line2",e.target.value)}
/>

<input
  placeholder="Address Line 3"
  maxLength={30}
  value={address.line3}
  onChange={(e)=>update("line3",e.target.value)}
/>


<input
  placeholder="Pincode"
  maxLength={6}
  value={address.pincode}
  onChange={(e)=>
    update(
      "pincode",
      e.target.value.replace(/\D/g,"")
    )
  }
/>


</div>





<div className="form-actions">


<button

className="secondary-btn"

onClick={onBack}

>

Back

</button>



<button

className="primary-btn"

onClick={handleContinue}

>

{
loading
?
"Checking..."
:
"Continue"
}


</button>



</div>



</div>

);


}