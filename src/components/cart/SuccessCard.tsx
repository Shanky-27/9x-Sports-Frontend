import { useRouter } from "next/navigation";
interface Props {

order:any;

}



export default function SuccessCard({

order

}:Props){


const router = useRouter();


return (

<div className="success-card">


<div className="success-icon">

✓

</div>



<h1>

Order Placed 🎉

</h1>



<p>

Your shipment has been created successfully.

</p>



<div className="order-info">


<div>

<span>
AWB (Tracking Code)
</span>

<strong>
{order?.awb || "-"}
</strong>

</div>



<div>

<span>
Carrier
</span>

<strong>
{order?.carrier || "-"}
</strong>

</div>




{/* <div>

<span>
Service
</span>

<strong>
{order?.serviceType || "-"}
</strong>

</div>
 */}


</div>





<button
  className="primary-btn"
  // onClick={() => router.push(`/tracking/${order.awb}`)}
>
  Track Shipment
</button>



</div>

);


}