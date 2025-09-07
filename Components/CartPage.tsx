export default function CartPage() {
    return (
      <>
   <div className="container mx-auto p-6">
  <div className="flex flex-col lg:flex-row gap-6 items-start">

    {/* Left: Product Card */}
    <div className="flex flex-col md:flex-row items-start gap-6 bg-white shadow-md rounded-md w-full lg:w-2/3 p-6">
      {/* Product Image */}
      <div className="w-28 h-28 flex-shrink-0">
        <img
          src="https://rukminim2.flixcart.com/image/224/224/xif0q/mobile/g/r/b/-original-imahd872ftjsb6xh.jpeg?q=90"
          alt="Vivo T4 Lite"
          className="w-full h-full object-cover rounded-md"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1">
        <a
          href="/vivo-t4-lite-5g-charger-box-titanium-gold-128-gb/p/itm9886d6e522c4b"
          className="text-lg font-semibold text-blue-700 hover:underline"
        >
          vivo T4 Lite 5G Charger in the Box (Titanium Gold, 128 GB)
        </a>
        <div className="text-sm text-gray-600 mt-1">4 GB RAM</div>
        <div className="text-sm text-gray-600 mt-1 flex items-center gap-1">
          Seller: Flashstar Commerce
          <img
            src="//static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_9e47c1.png"
            alt="FA Assured"
            className="w-4 h-4"
          />
        </div>

        <div className="flex items-center gap-3 mt-2">
          <span className="line-through text-gray-500 text-sm">₹13,999</span>
          <span className="text-xl font-bold text-green-600">₹9,999</span>
          <span className="text-sm text-green-500 font-medium">28% Off</span>
        </div>

        <div className="text-sm mt-2 text-gray-700">
          + ₹29 Protect Promise Fee
        </div>

        <div className="text-sm text-gray-600 mt-2">
          Delivery by <span className="font-medium">Thu Aug 28</span>
        </div>

        {/* Protection Plan */}
        <div className="flex items-start gap-4 mt-4">
          <div className="w-16 h-16">
            <img
              src="https://rukminim2.flixcart.com/image/144/144/xif0q/damage-protection-plan/d/0/h/-original-imagksgfefawgqfs.jpeg?q=90"
              alt="Protection Plan"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="text-sm font-medium">Complete Mobile Protection</div>
            <div className="text-sm text-gray-600">1 Year</div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-green-600 font-semibold">₹299</span>
              <span className="line-through text-sm text-gray-500">₹599</span>
              <span className="text-sm text-green-500">50% off</span>
            </div>
            <div className="text-xs text-gray-500 mt-1 max-w-xs">
              Get brand authorised repairs for all phone damages with free pickup
              and drop. If we can not repair it, we will replace it!{" "}
              <a
                href="/mobile-complete-protection-bbd--9033-6702-store"
                className="text-blue-600 hover:underline"
                target="_blank"
              >
                Know More
              </a>
            </div>
            <button className="mt-2 px-4 py-1 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">
              Add Item
            </button>
          </div>
        </div>

        {/* Quantity & Actions */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <button
              className="px-2 py-1 border rounded text-gray-500"
              disabled
            >
              -
            </button>
            <input
              type="text"
              defaultValue="1"
              className="w-10 text-center border rounded"
            />
            <button className="px-2 py-1 border rounded text-gray-700">+</button>
          </div>
          <div className="flex gap-4 text-sm text-blue-600">
            <button className="hover:underline">Save for later</button>
            <button className="hover:underline">Remove</button>
          </div>
        </div>
      </div>
    </div>

    {/* Right: Price Details */}
    <div className="w-full lg:w-1/3 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-lg font-semibold mb-4">Price details</h2>

      <div className="flex justify-between mb-2">
        <span>Price (1 item)</span>
        <span className="font-medium">₹13,999</span>
      </div>

      <div className="flex justify-between mb-2">
        <span>Discount</span>
        <span className="text-green-600 font-medium">− ₹4,000</span>
      </div>

      <div className="flex justify-between mb-2">
        <span>Protect Promise Fee</span>
        <span className="font-medium">₹29</span>
      </div>

      <div className="border-t border-gray-300 my-4"></div>

      <div className="flex justify-between text-lg font-semibold mb-2">
        <span>Total Amount</span>
        <span>₹10,028</span>
      </div>

      <div className="text-green-600 text-sm mt-2">
        You will save ₹3,971 on this order
      </div>
    </div>
  </div>
</div>

<div className="fixed bottom-0 left-0 w-full bg-white shadow-t z-50">
  <div className="max-w-4xl mx-auto px-4 py-3">
    <form method="post" action="https://www.flipkart.com/checkout/init?view=FLIPKART&loginFlow=true">
      <input type="hidden" name="domain" value="physical"/>
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md text-center"
      >
        Place Order
      </button>
    </form>
  </div>
</div>


      </>
    );
  }
  