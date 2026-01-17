"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import Link from "next/link";
import items from "@/data/items.json";
import ItemCard from "@/components/ItemCard";

export default function Home() {
  // Featured product IDs
  const featuredIds = [1, 2, 3, 4, 6, 7, 8, 12];
  const featuredItems = items.filter(item =>
    featuredIds.includes(item.id)
  );

  return (
    <main className="space-y-8 bg-base-200">

      {/* ================= HERO SECTION (SWIPER) ================= */}
      <section>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4000 }}
          loop
          pagination={{ clickable: true }}
          className="h-[70vh]"
        >

          {/* SLIDE 1 */}
          <SwiperSlide>
            <div
              className="h-[70vh] bg-cover bg-center relative"
              style={{
                backgroundImage:
                  "url(https://i.ibb.co/8hQbjmW/Midjourney-Harmony-between-humans-and-nature-emphasizing-environmentalism-and-sustainability.jpg)",
              }}
            >
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <div className="text-center text-white px-6">
                  <h1 className="text-5xl font-bold mb-4">
                    Shop Smart. Live Green
                  </h1>
                  <p className="max-w-xl mx-auto mb-6">
                    Discover eco-friendly products that reduce waste
                    and protect the planet.
                  </p>
                  <Link href="/items" className="btn btn-primary">
                    Browse Products
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 2 */}
          <SwiperSlide>
            <div
              className="h-[70vh] bg-cover bg-center relative"
              style={{
                backgroundImage:
                  "url(https://i.ibb.co/Csn8PzsQ/Ideogram.jpg)",
              }}
            >
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <div className="text-center text-white px-6">
                  <h1 className="text-5xl font-bold mb-4">
                    Sustainable Living Made Easy
                  </h1>
                  <p className="max-w-xl mx-auto mb-6">
                    Choose products that are good for your home
                    and kind to the environment.
                  </p>
                  <Link href="/items" className="btn btn-primary">
                    Explore Eco Products
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 3 */}
          <SwiperSlide>
            <div
              className="h-[70vh] bg-cover bg-center relative"
              style={{
                backgroundImage:
                  "url(https://i.ibb.co/4QJxQkC/Intelligent-waste-recycling-processes-solid-color-background-Premium-AI-generated-image.jpg)",
              }}
            >
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <div className="text-center text-white px-6">
                  <h1 className="text-5xl font-bold mb-4">
                    Small Choices. Big Impact.
                  </h1>
                  <p className="max-w-xl mx-auto mb-6">
                    Every eco-friendly decision helps build
                    a cleaner, greener future.
                  </p>
                  <Link href="/items" className="btn btn-primary">
                    Start Shopping
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>

        </Swiper>
      </section>

      {/* ================= WHY ECO FRIENDLY ================= */}
      <section className="max-w-7xl mx-auto px-12 mb-14">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Eco-Friendly?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Card 1 */}
          <div className="card bg-base-100 p-6 text-center shadow-lg 
                    hover:shadow-xl hover:-translate-y-2 
                    transition-all duration-300">
            <div className="text-5xl mb-4">🌍</div>
            <h3 className="text-xl font-semibold mb-2">
              Protect the Planet
            </h3>
            <p className="text-gray-600">
              Eco-friendly products help reduce pollution and protect
              Earth’s natural ecosystems.
            </p>
          </div>

          {/* Card 2 */}
          <div className="card bg-base-100 p-6 text-center shadow-md 
                    hover:shadow-xl hover:-translate-y-2 
                    transition-all duration-300">
            <div className="text-5xl mb-4">♻️</div>
            <h3 className="text-xl font-semibold mb-2">
              Reduce Waste
            </h3>
            <p className="text-gray-600">
              Reusable and biodegradable products significantly reduce
              plastic and household waste.
            </p>
          </div>

          {/* Card 3 */}
          <div className="card bg-base-100 p-6 text-center shadow-md 
                    hover:shadow-xl hover:-translate-y-2 
                    transition-all duration-300">
            <div className="text-5xl mb-4">💚</div>
            <h3 className="text-xl font-semibold mb-2">
              Healthier Living
            </h3>
            <p className="text-gray-600">
              Free from harmful chemicals, eco products are safer for
              your family and home.
            </p>
          </div>

          {/* Card 4 */}
          <div className="card bg-base-100 p-6 text-center shadow-md 
                    hover:shadow-xl hover:-translate-y-2 
                    transition-all duration-300">
            <div className="text-5xl mb-4">🌱</div>
            <h3 className="text-xl font-semibold mb-2">
              Sustainable Future
            </h3>
            <p className="text-gray-600">
              Supporting eco-friendly brands helps build a greener and
              more sustainable future.
            </p>
          </div>

        </div>
      </section>



      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="max-w-7xl mx-auto px-10">
        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/items" className="btn btn-outline btn-primary">
            Show All Products
          </Link>
        </div>
      </section>

      {/* ================= ENVIRONMENTAL IMPACT ================= */}
      <section className="px-10 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">
            Our Environmental Impact
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card bg-base-100 p-6 shadow-md">
              <h3 className="text-4xl font-bold text-primary">50K+</h3>
              <p className="mt-2 text-gray-600">
                Plastic items reduced through sustainable alternatives.
              </p>
            </div>

            <div className="card bg-base-100 p-6 shadow-md">
              <h3 className="text-4xl font-bold text-primary">30%</h3>
              <p className="mt-2 text-gray-600">
                Lower carbon footprint achieved by our eco-conscious products.
              </p>
            </div>

            <div className="card bg-base-100 p-6 shadow-md">
              <h3 className="text-4xl font-bold text-primary">10K+</h3>
              <p className="mt-2 text-gray-600">
                Customers actively supporting sustainable living.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* ================= CUSTOMER REVIEWS ================= */}
      <section className="py-6 overflow-hidden">
        <div className="max-w-6xl mx-auto px-10">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Our Customers Say
          </h2>

          {/* Marquee */}
          <div className="flex gap-4 animate-marquee">

            {/* Card 1 */}
            <div className="card bg-base-100 p-6 shadow-md min-w-[320px]">
              <div className="text-4xl text-primary mb-4">“</div>
              <p className="text-gray-600 mb-6">
                EcoMart has completely changed the way I shop. High-quality
                products and a real commitment to sustainability.
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="https://i.pravatar.cc/100?img=1"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">Sarah M.</h4>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <span className="text-yellow-400">⭐</span> 5/5
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="card bg-base-100 p-6 shadow-md min-w-[320px]">
              <div className="text-4xl text-primary mb-4">“</div>
              <p className="text-gray-600 mb-6">
                Affordable pricing and eco-friendly packaging. I’m very
                happy with my experience.
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="https://i.pravatar.cc/100?img=2"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">Ahmed R.</h4>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <span className="text-yellow-400">⭐</span> 4.5/5
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="card bg-base-100 p-6 shadow-md min-w-[320px]">
              <div className="text-4xl text-primary mb-4">“</div>
              <p className="text-gray-600 mb-6">
                Sustainable products that actually work. EcoMart makes
                green living simple.
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="https://i.pravatar.cc/100?img=3"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">Lina K.</h4>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <span className="text-yellow-400">⭐</span> 5/5
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="card bg-base-100 p-6 shadow-md min-w-[320px]">
              <div className="text-4xl text-primary mb-4">“</div>
              <p className="text-gray-600 mb-6">
                Great variety of eco-friendly items. Delivery was fast
                and packaging was sustainable.
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="https://i.pravatar.cc/100?img=4"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">David T.</h4>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <span className="text-yellow-400">⭐</span> 4.5/5
                  </div>
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div className="card bg-base-100 p-6 shadow-md min-w-[320px]">
              <div className="text-4xl text-primary mb-4">“</div>
              <p className="text-gray-600 mb-6">
                EcoMart is my go-to store for sustainable products.
                Highly recommended!
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="https://i.pravatar.cc/100?img=5"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">Nina P.</h4>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <span className="text-yellow-400">⭐</span> 5/5
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>



      {/* ================= PRICING ================= */}
<section className="py-6">
  <div className="max-w-6xl mx-auto px-6">

    <h2 className="text-3xl font-bold text-center mb-16">
      Affordable Green Pricing
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

      {/* LEFT: Image */}
      <div>
        <img
          src="https://i.ibb.co/prBD0N81/Business-opportunity-passive-income.jpg"
          alt="Affordable Pricing"
          className="rounded-2xl shadow-md w-full object-cover"
        />
      </div>

      {/* RIGHT: Bullet Points */}
      <div className="space-y-6">

        <div className="flex gap-4">
          <span className="text-2xl text-primary">✔</span>
          <div>
            <h3 className="text-xl font-semibold">
              Fair & Transparent Prices
            </h3>
            <p className="text-gray-600">
              Our eco-friendly products are priced fairly, making sustainable
              living affordable for everyone.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <span className="text-2xl text-primary">✔</span>
          <div>
            <h3 className="text-xl font-semibold">
              No Hidden Costs
            </h3>
            <p className="text-gray-600">
              What you see is what you pay. We believe in honest pricing with
              zero hidden charges.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <span className="text-2xl text-primary">✔</span>
          <div>
            <h3 className="text-xl font-semibold">
              Value for Impact
            </h3>
            <p className="text-gray-600">
              Every purchase contributes directly to reducing environmental
              damage and supporting sustainability.
            </p>
          </div>
        </div>

      </div>
    </div>

  </div>
</section>


      {/* ================= COMMUNITY ================= */}
<section className="py-6 px-6">
  <div
    className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden bg-cover bg-center"
    style={{
      backgroundImage:
        "url(https://i.ibb.co/0pMzhynW/Global-Unity-Environmental-Protection-Paper-People-Holding-Hands-Around-Earth.jpg)",
    }}
  >
    {/* Overlay */}
    <div className="absolute inset-0 bg-black/70"></div>

    {/* Content */}
    <div className="relative p-16 text-center">

      <h2 className="text-4xl font-bold mb-4 text-base-100">
        Join Our Green Community
      </h2>

      <p className="text-gray-300 max-w-3xl mx-auto mb-8">
        Subscribe to our newsletter and be the first to discover
        eco-friendly products, sustainability tips, and exclusive offers.
      </p>

      {/* Email Form */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto">
        <input
          type="email"
          placeholder="Enter your email address"
          className="input input-bordered w-full"
        />
        <button className="btn btn-primary">
          Subscribe
        </button>
      </div>

      <p className="text-xs text-gray-400 mt-4">
        We respect your privacy. No spam, unsubscribe anytime.
      </p>

    </div>
  </div>
</section>




    </main>
  );
}
