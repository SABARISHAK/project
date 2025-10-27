import React from 'react'
import './Threepage.css'
import { Truck, Wallet, Gift, Headphones } from "lucide-react";
import { FaTruck, FaWallet, FaGift, FaHeadphones } from "react-icons/fa";
import { FaTruckFast } from "react-icons/fa6";
const features = [
  {
    icon: <FaTruck />,
    title: "FREE SHIPPING",
    description: "On order over $150",
  },
  {
    icon: <FaWallet />,
    title: "CASH ON DELIVERY",
    description: "100% money back guarantee",
  },
  {
    icon: <FaGift />,
    title: "SPECIAL GIFT CARD",
    description: "Offer special bonuses with gift",
  },
  {
    icon: <FaHeadphones />,
    title: "24/7 CUSTOMER SERVICE",
    description: "Call us 7418166975",
  },
];
const Threepage = () => {
  return (
    <div>
       <section className="features">
      {features.map((feature, index) => (
        <div key={index} className="feature-card">
          <div className="icon">{feature.icon}</div>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      ))}
    </section>
    </div>
  )
}

export default Threepage