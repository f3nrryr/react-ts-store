import React from 'react';

const Offer: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Public Offer Agreement</h1>
        
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. General Provisions</h2>
            <p className="mb-4">
              This Public Offer Agreement (hereinafter referred to as the "Agreement") defines the terms and conditions for the sale of goods through the online store.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Terms and Definitions</h2>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li><strong>Online Store</strong> - a website where the Seller presents the Goods offered for purchase.</li>
              <li><strong>Buyer</strong> - an individual who places an Order for the purchase of Goods.</li>
              <li><strong>Goods</strong> - products presented in the Online Store catalog.</li>
              <li><strong>Order</strong> - a duly formatted request from the Buyer for the purchase and delivery of Goods.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Order Placement and Execution</h2>
            <p className="mb-4">
              The Buyer places an Order through the Online Store website. The Seller confirms the Order and agrees on the delivery details with the Buyer.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Delivery and Payment</h2>
            <p className="mb-4">
              Delivery of Goods is carried out by the Seller or a third-party delivery service. Payment can be made online or in cash upon delivery.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Return of Goods</h2>
            <p className="mb-4">
              The Buyer has the right to return the Goods of proper quality within 14 days from the date of receipt. The Goods must be preserved in their original condition.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Contact Information</h2>
            <p className="mb-2"><strong>Email:</strong> info@store.com</p>
            <p className="mb-2"><strong>Phone:</strong> +1 234 567 890</p>
            <p><strong>Address:</strong> 123 Street Name, City, Country</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Offer;