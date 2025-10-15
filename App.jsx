import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Heart, Users, ShoppingBag, CreditCard, QrCode, IndianRupee } from "lucide-react";

export default function ShareBite() {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <HeroSection />
      {/* About Section */}
      <AboutSection />
      {/* How It Works */}
      <HowItWorks />
      {/* Impact Section */}
      <ImpactSection />
      {/* Get Involved + Donation */}
      <GetInvolvedAndDonate />
      {/* Contact Section */}
      <ContactSection />
      {/* Footer */}
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-green-500 to-lime-400 text-white py-20 text-center">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold mb-6"
      >
        ShareBite – Feeding Hope, Reducing Waste
      </motion.h1>
      <p className="text-lg mb-6 max-w-2xl mx-auto">
        Connecting food donors with communities in need. Together, we fight hunger and save surplus food.
      </p>
      <div className="flex gap-4 justify-center">
        <a href="#donate">
          <Button className="bg-white text-green-600 font-semibold px-6 py-3 rounded-2xl shadow-lg hover:bg-gray-100">
            Donate Now
          </Button>
        </a>
        <a href="#get-involved">
          <Button variant="outline" className="bg-transparent border-white text-white font-semibold px-6 py-3 rounded-2xl shadow-lg hover:bg-white/10">
            Become a Partner
          </Button>
        </a>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="py-16 max-w-5xl mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-8">About Us</h2>
      <p className="text-center max-w-3xl mx-auto">
        ShareBite is on a mission to reduce food waste and fight hunger by redistributing surplus food from restaurants, households, and events to those in need. We believe in a sustainable and compassionate future where no meal goes to waste.
      </p>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-gray-100 py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <Card className="rounded-2xl shadow-md">
          <CardContent className="text-center p-6">
            <ShoppingBag className="mx-auto text-green-500 mb-4" size={40} />
            <h3 className="font-semibold text-xl mb-2">1. Donate Food</h3>
            <p>Restaurants, events, and households share their surplus meals with ShareBite.</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-md">
          <CardContent className="text-center p-6">
            <Users className="mx-auto text-green-500 mb-4" size={40} />
            <h3 className="font-semibold text-xl mb-2">2. Connect & Distribute</h3>
            <p>We match food donors with nearby NGOs, shelters, and communities.</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-md">
          <CardContent className="text-center p-6">
            <Heart className="mx-auto text-green-500 mb-4" size={40} />
            <h3 className="font-semibold text-xl mb-2">3. Feed with Love</h3>
            <p>Nutritious meals reach people in need, reducing hunger and waste.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="py-16 text-center">
      <h2 className="text-3xl font-bold mb-10">Our Impact</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
        <div>
          <h3 className="text-4xl font-bold text-green-500">50,000+</h3>
          <p>Meals Donated</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-green-500">200+</h3>
          <p>Partner Organizations</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-green-500">15,000+</h3>
          <p>Families Supported</p>
        </div>
      </div>
    </section>
  );
}

function GetInvolvedAndDonate() {
  return (
    <>
      <section id="get-involved" className="bg-green-50 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">Get Involved</h2>
        <p className="max-w-2xl mx-auto mb-6">
          Join us as a food donor, community partner, or volunteer. Every contribution makes a difference.
        </p>
        <div className="flex justify-center gap-6 flex-wrap">
          <a href="#donate">
            <Button className="bg-green-500 text-white px-6 py-3 rounded-2xl shadow-md hover:bg-green-600">
              Donate Food
            </Button>
          </a>
          <Button className="bg-green-500 text-white px-6 py-3 rounded-2xl shadow-md hover:bg-green-600">
            Partner With Us
          </Button>
          <Button className="bg-green-500 text-white px-6 py-3 rounded-2xl shadow-md hover:bg-green-600">
            Volunteer
          </Button>
        </div>
      </section>

      <DonationSection />
    </>
  );
}

function DonationSection() {
  const [amount, setAmount] = useState(200);
  const [method, setMethod] = useState("UPI");

  const preset = [100, 200, 500, 1000];

  const handlePay = () => {
    window.alert(`Mock Payment Successful!

Amount: ₹${amount}
Method: ${method}

(Prototype only – no real charge.)`);
  };

  return (
    <section id="donate" className="py-16 px-6 bg-white">
      <h2 className="text-3xl font-bold text-center mb-10">Donate / Sponsor a Pickup (Prototype)</h2>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h3 className="font-semibold text-xl mb-4 flex items-center gap-2"><IndianRupee /> Choose an Amount</h3>
            <div className="flex flex-wrap gap-3 mb-4">
              {preset.map((p) => (
                <button
                  key={p}
                  onClick={() => setAmount(p)}
                  className={`px-4 py-2 rounded-xl border ${amount === p ? "bg-green-500 text-white border-green-500" : "border-gray-300"}`}
                >
                  ₹{p}
                </button>
              ))}
            </div>
            <div className="mb-6">
              <label className="block text-sm mb-2">Custom Amount (₹)</label>
              <input
                type="number"
                min={50}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full border rounded-xl px-4 py-2"
              />
            </div>
            <h3 className="font-semibold text-xl mb-3 flex items-center gap-2"><CreditCard /> Payment Method</h3>
            <div className="flex gap-3 mb-6">
              {['UPI', 'Card', 'NetBanking'].map((m) => (
                <button
                  key={m}
                  onClick={() => setMethod(m)}
                  className={`px-4 py-2 rounded-xl border ${method === m ? "bg-green-500 text-white border-green-500" : "border-gray-300"}`}
                >
                  {m}
                </button>
              ))}
            </div>
            <Button onClick={handlePay} className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl">Proceed to Pay (Mock)</Button>
            <p className="text-xs text-gray-500 mt-3">Prototype only: This simulates a payment flow for demos. No real transactions occur.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h3 className="font-semibold text-xl mb-4 flex items-center gap-2"><QrCode /> UPI / QR Preview</h3>
            <div className="border rounded-2xl p-6 flex items-center justify-center h-56 mb-4 bg-gray-50">
              <div className="text-center">
                <div className="w-32 h-32 bg-gray-200 mx-auto mb-3 rounded" />
                <p className="text-sm text-gray-600">Scan (demo) to sponsor a pickup</p>
              </div>
            </div>
            <div className="bg-green-50 rounded-2xl p-4">
              <h4 className="font-semibold mb-2">Order Summary</h4>
              <ul className="text-sm space-y-1">
                <li className="flex justify-between"><span>Donation amount</span><span>₹{amount}</span></li>
                <li className="flex justify-between"><span>Processing (demo)</span><span>₹0</span></li>
                <li className="flex justify-between font-semibold"><span>Total</span><span>₹{amount}</span></li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="py-16 px-6 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <p className="mb-6">Have questions or want to collaborate? Reach out to us.</p>
      <div className="flex justify-center items-center gap-3">
        <Mail className="text-green-600" />
        <span>contact@sharebite.org</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-green-600 text-white py-6 text-center">
      <p>© {new Date().getFullYear()} ShareBite. All rights reserved.</p>
    </footer>
  );
}
