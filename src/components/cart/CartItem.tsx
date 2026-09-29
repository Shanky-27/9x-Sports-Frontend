import { Trash2 } from "lucide-react";
interface Props {
  item: any;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: Props) {
  return (
    <div className="cart-card">

      <img
        src={item.image|| "/hero.png"}
        alt={item.name}
        className="cart-image"
      />

      <div className="cart-content">

        <h3>{item.name}</h3>

        <p>Size : {item.size}</p>

        <h4>₹{item.price}</h4>

        <div className="qty">

          <button onClick={onDecrease}>
            −
          </button>

          <span>{item.qty}</span>

          <button onClick={onIncrease}>
            +
          </button>

        </div>

      </div>

      <button
  className="remove-btn"
  onClick={onRemove}
  aria-label="Remove item"
>
  <Trash2 size={20} />
</button>

    </div>
  );
}