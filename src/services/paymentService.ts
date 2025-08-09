import Stripe from 'stripe';

const stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });

class PaymentService {
  async createCharge(amount: number, currency: string, source: string): Promise<Stripe.Charge> {
    try {
      return await stripe.charges.create({
        amount,
        currency,
        source,
      });
    } catch (error) {
      console.error('Error creating charge:', error);
      throw error;
    }
  }

  async refundCharge(chargeId: string): Promise<Stripe.Refund> {
    try {
      return await stripe.refunds.create({ charge: chargeId });
    } catch (error) {
      console.error('Error refunding charge:', error);
      throw error;
    }
  }
}

export default new PaymentService();