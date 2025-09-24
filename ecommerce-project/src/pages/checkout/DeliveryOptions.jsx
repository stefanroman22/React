import axios from "axios";
import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";

function DeliveryOptions({ deliveryOptions, cartItem, loadCart }) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deliveryOption) => {
        const updateDeliveryOption = async () => {
          await axios.put(`/api/cart-items/${cartItem.productId}`, {
            deliveryOptionId: deliveryOption.id,
          });
          await loadCart();
        };
        return (
          <div
            className="delivery-option"
            key={deliveryOption.id}
            onClick={updateDeliveryOption}
          >
            <input
              type="radio"
              checked={deliveryOption.id === cartItem.deliveryOptionId}
              className="delivery-option-input"
              onChange={() => {}}
              name={`delivery-option-${cartItem.productId}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM D"
                )}
              </div>
              <div className="delivery-option-price">
                {deliveryOption.priceCents === 0
                  ? "Free Shipping"
                  : formatMoney(deliveryOption.priceCents)}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DeliveryOptions;
