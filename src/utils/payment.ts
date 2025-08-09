import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'your_stripe_secret_key', {
  apiVersion: '2020-08-27'
});

export const createPaymentIntent = async (amount: number, currency: string = 'usd') => {
  return stripe.paymentIntents.create({
    amount,
    currency
  });
};

export const retrievePaymentIntent = async (id: string) => {
  return stripe.paymentIntents.retrieve(id);
};