import { useEffect, useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { handleError, updatePaymentStatus } from '../../../utils/function';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { stripeIntentGenerator } from '../../../constant/apiRoutes';

// --- Checkout Form ---
function CheckoutForm({ code, token }) {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!stripe) return;

    const clientSecret = new URLSearchParams(window.location.search).get(
      'payment_intent_client_secret'
    );
    if (!clientSecret) return;

    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      switch (paymentIntent.status) {
        case 'succeeded':
          setMessage('Payment succeeded!');
          updatePaymentStatus({ code, transaction_id: clientSecret, token });
          break;
        case 'processing':
          setMessage('Your payment is processing.');
          break;
        case 'requires_payment_method':
          setMessage('Your payment was not successful, please try again.');
          break;
        default:
          setMessage('Something went wrong.');
          break;
      }
    });
  }, [code, stripe, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    try {
      setIsLoading(true);

      const res = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: import.meta.env.PROD
            ? `https://viewnshop.com/order/${code}/payment`
            : `http://localhost:5173/order/${code}/payment`,
        },
      });

      if (res?.error?.type === 'card_error' || res?.error?.type === 'validation_error') {
        setMessage(res.error.message);
      } else {
        setMessage('An unexpected error occurred.');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg p-4 shadow-md">
      <form id="payment-form" onSubmit={handleSubmit} className="space-y-4">
        <PaymentElement id="payment-element" options={{ layout: 'auto' }} />
        <button
          disabled={isLoading || !stripe || !elements}
          id="submit"
          className="w-full bg-[#FAA525] text-white py-2 rounded-lg hover:bg-[#FAA525]/90 transition"
        >
          {isLoading ? 'Processing...' : 'Pay now'}
        </button>
        {message && <div id="payment-message" className="text-red-500">{message}</div>}
      </form>
    </div>
  );
}

// --- Dummy Checkout (Fallback when API fails) ---
function DummyCheckout() {
  return (
    <div className="bg-white rounded-lg p-6 shadow-md max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Payment Method</h2>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Card Number"
          className="w-full border rounded-md px-3 py-2 text-sm focus:ring focus:ring-blue-200"
          disabled
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="MM/YY"
            className="w-full border rounded-md px-3 py-2 text-sm focus:ring focus:ring-blue-200"
            disabled
          />
          <input
            type="text"
            placeholder="CVC"
            className="w-full border rounded-md px-3 py-2 text-sm focus:ring focus:ring-blue-200"
            disabled
          />
        </div>
        <button
          className="w-full bg-[#FAA525] text-white py-2 rounded-lg cursor-not-allowed"
          disabled
        >
          Pay now
        </button>
      </div>
      <p className="text-gray-500 text-sm mt-4">
        Payment service is currently unavailable. Please try again later.
      </p>
    </div>
  );
}

// --- Stripe Wrapper ---
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);

function Payment() {
  const { code } = useParams();
  const { token } = useSelector((state) => state.auth);
  const [clientSecret, setClientSecret] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await axios.post(
          stripeIntentGenerator,
          { code },
          { headers: { Authorization: token } }
        );
        if (data.error === false) {
          setClientSecret(data.clientSecret);
        } else {
          setError(true);
        }
      } catch (err) {
        setError(true);
        handleError(err);
      }
    };
    getData();
  }, [code, token]);

  return (
    <div className="container py-10 grid md:grid-cols-2 gap-10">
      {/* Stripe Checkout / Dummy */}
      <div>
        {clientSecret ? (
          <Elements
            options={{ clientSecret, appearance: { theme: "stripe" } }}
            stripe={stripePromise}
          >
            <CheckoutForm code={code} token={token} />
          </Elements>
        ) : error ? (
          <DummyCheckout />
        ) : (
          <p className="text-gray-500 text-center">Loading payment form...</p>
        )}
      </div>

      {/* Payment Methods */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Method Type</h2>

        <div className="space-y-4 max-w-md">
          {/* Bank Transfer */}
          <div className="flex items-center gap-4 bg-white border rounded-lg p-4 hover:shadow-md transition">
            <img
              src="https://static.vecteezy.com/system/resources/previews/046/302/674/non_2x/bank-logo-icon-illustration-vector.jpg"
              alt="Bank"
              className="w-10 h-10 object-contain"
            />
            <span className="font-medium text-gray-700">Bank Transfer</span>
          </div>

          {/* Mobile Transfer */}
          <div className="flex items-center gap-4 bg-white border rounded-lg p-4 hover:shadow-md transition">
            <img
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAh1BMVEX+/v4iIiL///8AAAALCwvt7e3z8/MfHx8ICAikpKSrq6vo6OguLi4mJiYXFxcaGhpvb29fX18YGBjQ0NASEhKCgoL39/d5eXnZ2dlMTEzi4uLCwsKRkZFkZGRCQkKxsbE1NTWVlZVFRUU6OjqSkpKAgICenp7Gxsa4uLhWVlZgYGBzc3NpaWn9pVMkAAAKT0lEQVR4nO2diZKiOhSG8QQICoJLWMS1ddxG3//5LiGoqEBCj31JuvJP1VR1D1B8k+XkLAmGoaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaXVSvB5Zc/smqqk7GXsT0sqQrAWO/Rprb4saRAh2SDc+7Sws0lkQbSHwcf5qCZeJAciLBzeuwZ+UCXebc6XJIRDXhcNZn/H7/o74yFiTwpCsE1uW9QYBMQjNKXopmBxO+m3CYktByG3DYPlqEpL7kA0VSHMZpoqTbj3qUP4XUlGiD8oKQkDPPycClspFWFwTt3PKWW2UipCc/BR36lvSkfoDD75Mprwf1U7QhDza9UlBHsgtNRUlhCiMzr9ZkKIxiaJRfqpooQQ/TV7wer3tiEYY5Ou7dzf2oZgLPML0fyXEoIxYg4vWfxOQjAuRSggOOfx7Ge9Xa4cIRjxzYvEnpURWcn0OF9nOs2nifWGqRwhQPyIyUzCy3YYEMdB2R8qEnizcJ2UIVUjzFqwHHTy/eDh5DLfOSAImcu1dYNUjBAg5EXVck4foeXJzhnVIgRYiACyHoy8hUtnIpUI2wDSljSHYdZZ+0gZQoA/bQAZYx+ML5rOUoEQ4KslIGVE2xQSj2AFCAEO7QEzBWgA9thRgbABMLMRvk+oqPl4a8Y4yoyo9ITFhPEO55sI4dV5FIfhIgzj63ljInPyhOmMbdhLkehuIISkOvuNN/FhnlrRY3lq2Nb0MMKIlK4iMyn4mgnt0ET+OyTevS642Y/RcU/QIyFFdpEU9RhNhJmOF+y8QVaNLzDyEprT9sHobw3JCY0cMjpdh+h5jDV4wQDzrXPPzIxkaESBVRu462VQ6n6NXnD2X9If3sYjOqhAaDDIwRg5N8hg1uhMQjou5mBMpt0jCvr4mdLDFpG8A2JsNz/TuK1lg233xQotoolgJF/DHNLhNA3AujA0qPuamlYx70zT0HMIf3zBnBSIadeIbXNP1OzF1HtovKif3BD9q2qEeUs2D0NKGKSwZlYDdV3A9638IbeP9tHOKjxLf6QiIfehfZOcDRj7ucXoeCS2JBRLkdI4jROCnXtVZsfTabsMaVWAu+o6GonK1nZz2k+DXfSvL/lPamUt+tfRVexCmqYaRjCi6zee9fxhtSLcIx+FwpkZM4SUho6JyC0/p1aEIRF7XUaIUQR/TLqM7XTp9oOENJpo0Qpkp9PZ9IcJ4YvOOWslCOk0SgkXAvNpidDKRiKJFSDMXvV42K9wD6/C/tTmMJYIYU86HoiC/mESe8jM19KYILQL00bGUmYGkswmTroMnAr5+FFIyFPG0AwWTYvTcu4JtkG3q2+RDKm9equUxujc0POeCNeoJ1ZJ9UMSyJAaK/IKSF//XN9Rnwgt1DM5/uSPSoDwvm0I071A997aEKB4IoTlRKhE5afEjyamRUQYI387Xp69W1wR+7XlUU85YBg4fpfmgk/4hw1CfzNwaZjePp6LUWnWtswzYYr8pcSEYLCqdGrToCgWurJxiVd1k80zYTQjZ5kJXba3rRQzg6gwHaTOCDxXKkDoCFU0/pC4hAlrML9k/2DBflebv3ghnKNdhwkMPiEbdaiUDYQpcvLNvnVG4IXQJRuZCVNmH8rFwRD116f5cTqtm0xfCKOV1L3U3rFB51zSu1NRW5R4u+m5YghckbLbnxLfWlx9ZhwIWc4jRiXuPRU/S+09sYAZM/EIjfuJwXcQlar6ynhmpb2UgYO8+CTuH37+hVtLYF36UpKROYjDeCrqH3YvEe/p9Fp1golzbgqCKkcIJ9PvvWjifIl5T51LrM7bvSLy2o4NsWEFCQGSePhaPVS7pFGQMGe0TpcdckqVNTioi/SqSJhXPIGdHJb40ZRmWDMUlSRkF9OmnMdmEbfBmxoEtQhfVqA55LVY5tRFCaUgvC+ieXVt2YWRO50+//ZSOIg1CQkZCO/LfV4l+2l09jJncPMUsICUNWJdAlsCQoDdjHkIvDbso9w/fC78gchjTmNNLEoKQi9wBQipO89a61CeNsFm24KkbkMPHYUIrR4r1huW3xaOjBvV3SUD4c5ZCBHCkvlOZjmKYWwD6edS2NKSHkMginG6WYbwHryIxkR+ewjniekKEd7iND1zu3btKLLT/qaw+LVBbykIRz4zZnyLP7hFMQJEdrPZBt3quDGWeV0KIfHzOnM+oXF+JNdwKffUUMUtBeHBxEV6jxvFsIZv/m9+y7I25iYFIc3MroUIs/XPznzbV4LRsuHpMhAmiJXcfyuP3wvMXlMhtBSEFIwuxQR9/CTc3GoxfIKc7ZfbFGyTgjBa4by+SdjHt6eHkNbT7C7hIOHsaJKB0IDYz5dirWuiQoEiUzkI6d5Csy9OaBjfqWv79xf9tvJaJezZv5iQDsSec6DlLr+T0KAlddlIdCEmwoR7Z9KiRrhzwtzHIzHzZsUID+PlWKS8SRLCaJOHJ465f/Qrz2tjFRW0oj42hQnF9r3KQpjmq01yhWjm/85TBYsAReYEpZu6iEvp6jZPloUwKeJoJ0j4bRgJjsH8ybIQsq1XPTw5wpS3Lj144VS4pkIWwnsjYp+7bwf+IGLuFkmLfU9SEN6KYzE68aorjg4t70abQyoAKQ1hZhN3QYF4aJ5KwGIBmgxy1nd5kPIQZk1zq1FH10af1oDVfTe+g5brZkiJCI3HIUnEWzcZdLrqvmuChqOTVQ8pFaGxvL05dmbHhgKS09NZNdh3vMuxztWXiZAOxXusMHBm8zoHHtzX03iwj4b7aeXlUhEaYG8e4dAA4cX0rTSPZSu8ipNqSHZ9RbG3XIRZ65R3jGQv7cX9afkEIYjs9HjYVxDms3BF/kkqQrBdcG/7C+5jDPmr8WUfLhaLML6Mt0NUhBLfVVk2JBehO0zAvrwNMhywg7zoSV5vR3mVACsDw3IRWmiyztP1tRQNqknOSEZoYnS1IVk59S1VCyhvHv+hPJpI8AmMA37Pv3AA/0icP7yLxUsxynqquw9aMaJF3RpIQkIap6EHJYVD8fGI6rfcSUpIfwBrfUYO/ytAFLAhcCovoXE71gshelhwGQhj7JdTwajpgH2ZCQ0WE50O4tXQNx2UH/ec/U2C4Wq0fyA6jV8QkJzQKBaihpsc5+tBJnpot0u7cA/fARsdZvkJ2b+8yTgX05Bz4UQE1CCsuLbwgp0RJ3qqKiEUXrD5lxceVpXQgJRW6vMBFSaEHc4A+cd4KEtIq+HIWOCcEoUJ1+gs8tYKE9p9oZdWl1CxHDCT/u7a9x4qJ+EnJSFhcHatz0nGb1j2gp73OfUk/A7pZ78le6vul4uwQcQxK1R1eNSzlCE0B9Mq9fk3KkNYM2FyP1+iEGHljcoQ2lxCVBHQyBTxCbs/cp4Kerw4N15Vfj1+xb3PkwLQgAW3EXHl1+O5CQCn+zP1c4Hd+1ZijavAk6OT0t0i3jcSazxhZ9P1cfMPgbXw0Ke1WUjyqaBc+eeMPiu727Oh3vVR14mpayQtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0t5fQfEM20FR/M2v0AAAAASUVORK5CYII="
              alt="Mobile"
              className="w-10 h-10 object-contain"
            />
            <span className="font-medium text-gray-700">Mobile Transfer</span>
          </div>

          {/* Cash on Delivery */}
          <div className="flex items-center gap-6 bg-white border rounded-lg p-4 hover:shadow-md transition">
            <img
              src="https://static.vecteezy.com/system/resources/previews/006/566/274/non_2x/cash-on-delivery-icon-design-illustration-in-flat-design-free-vector.jpg"
              alt="Bank"
              className="w-8 h-8 object-contain"
            />
            <span className="font-medium text-gray-700">Cash on Delivery</span>
          </div>
        </div>
      </div>
    </div>

  );
}

export default Payment;
