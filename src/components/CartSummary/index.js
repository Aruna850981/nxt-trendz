import React, {useState} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => {
  const [paymentMethod, setPaymentMethod] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value

        let total = 0
        cartList.forEach(eachCartItem => {
          total += eachCartItem.price * eachCartItem.quantity
        })

        return (
          <div className="cart-summary-container">
            <h1 className="order-total-value">
              <span className="order-total-label">Order Total:</span> Rs {total}
              /-
            </h1>
            <p className="total-items">{cartList.length} Items in cart</p>

            <Popup
              modal
              trigger={
                <button type="button" className="checkout-button">
                  Checkout
                </button>
              }
            >
              {close => (
                <div className="payment-popup">
                  <h1>Payment Method</h1>

                  <label>
                    <input type="radio" disabled />
                    Card
                  </label>

                  <label>
                    <input type="radio" disabled />
                    Net Banking
                  </label>

                  <label>
                    <input type="radio" disabled />
                    UPI
                  </label>

                  <label>
                    <input type="radio" disabled />
                    Wallet
                  </label>

                  <label>
                    <input
                      type="radio"
                      name="payment"
                      value="COD"
                      checked={paymentMethod === 'COD'}
                      onChange={e => setPaymentMethod(e.target.value)}
                    />
                    Cash on Delivery
                  </label>

                  <hr />

                  <p>Total Items: {cartList.length}</p>
                  <p>Total Price: Rs {total}/-</p>

                  <button
                    type="button"
                    disabled={paymentMethod !== 'COD'}
                    onClick={() => setOrderPlaced(true)}
                  >
                    Confirm Order
                  </button>

                  {orderPlaced && (
                    <p className="success-msg">
                      Your order has been placed successfully
                    </p>
                  )}

                  <button type="button" onClick={close}>
                    Close
                  </button>
                </div>
              )}
            </Popup>
          </div>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartSummary
