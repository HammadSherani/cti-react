/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { handleError, updatePlanPaymentStatus } from '../../../utils/function';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { generatePlanIntent } from '../../../constant/apiRoutes';
import { useNavigate, useSearchParams } from 'react-router-dom';
function CheckoutForm({ token, userType }) {
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!stripe) {
      return;
    }

    const clientSecret = new URLSearchParams(window.location.search).get('payment_intent_client_secret');
    if (!clientSecret) {
      return;
    }
    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      switch (paymentIntent.status) {
        case 'succeeded':
          setMessage('Payment succeeded!');
          updatePlanPaymentStatus({ transaction_id: clientSecret, token, navigate, userType });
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
  }, [stripe, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!stripe || !elements) {
        // Stripe.js hasn't yet loaded.
        // Make sure to disable form submission until Stripe.js has loaded.
        return;
      }
      setIsLoading(true);

      const res = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: import.meta.env.PROD ? `https://viewnshop.com/plan/payment` : `http://localhost:5173/plan/payment`,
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

  const paymentElementOptions = {
    layout: 'auto',
  };

  return (
    <>
      <div className="bg-white rounded-lg p-4">
        <form id="payment-form" className="flex flex-col" onSubmit={handleSubmit}>
          <PaymentElement id="payment-element" options={paymentElementOptions} />
          <div className="w-full flex justify-end">
            <button disabled={isLoading || !stripe || !elements} id="submit" className="mt-5 btn btn-primary">
              <span id="button-text">{isLoading ? 'Processing' : 'Pay now'}</span>
            </button>
          </div>
          {/* Show any error or success messages */}
          {message && <div id="payment-message">{message}</div>}
        </form>
      </div>
    </>
  );
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);

function PlanPayment() {
  const { token, userType } = useSelector((state) => state.auth);
  const [searchParams] = useSearchParams();

  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    const clientSecret = new URLSearchParams(window.location.search).get('payment_intent_client_secret');
    if (clientSecret) {
      setClientSecret(clientSecret);
      return;
    }

    const getData = async () => {
      try {
        const { data } = await axios.post(generatePlanIntent, { plan_id: searchParams.get('plan') }, { headers: { Authorization: token } });
        if (data.error === false) {
          setClientSecret(data.clientSecret);
        }
      } catch (error) {
        handleError(error);
      }
    };
    getData();
  }, [token, searchParams]);

  const appearance = {
    theme: 'stripe',
  };
  const options = {
    clientSecret,
    appearance,
  };

  return (
    <div className="sm:container mx-4 sm:mx-auto py-10 md:py-28  ">
      <div className="w-[100] md:w-[60%] lg:w-[50%] xl:w-[40%] mx-auto">
        {clientSecret && (
          <Elements options={options} stripe={stripePromise}>
            <CheckoutForm token={token} userType={userType} />
          </Elements>
        )}
      </div>
    </div>
  );
}

export default PlanPayment;
