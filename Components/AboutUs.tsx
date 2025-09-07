


export default async function AboutUsPage() {


  return (
    <>
    <header className="bg-green-600 text-white py-6 shadow">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold">About FreshMart Grocery</h1>
        <p className="text-lg mt-2">Your Local Source for Fresh & Organic Groceries</p>
      </div>
    </header>
  
    <main className="container mx-auto px-6 py-10">
      
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-green-700 mb-4">Who We Are</h2>
        <p className="text-gray-700 leading-relaxed">
          At FreshMart Grocery, we believe everyone deserves access to fresh, healthy, and affordable food.
          Since opening our doors in 2010, we’ve proudly served our community with high-quality groceries, sourced locally whenever possible.
        </p>
      </section>
  
      
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-green-700 mb-4">Our Mission</h2>
        <p className="text-gray-700 leading-relaxed">
          To make nutritious food available and accessible while supporting local farmers and creating a sustainable shopping experience.
        </p>
      </section>
  
      
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-green-700 mb-4">Our Vision</h2>
        <p className="text-gray-700 leading-relaxed">
          To become the leading community-driven grocery store that values people, the planet, and purpose over profit.
        </p>
      </section>
  

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-green-700 mb-6">Meet Our Team</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-bold">Sandeep Chauhan</h3>
            <p className="text-sm text-gray-600">Founder & CEO</p>
            <p className="mt-2">Sandeep is passionate about organic food and sustainable living.</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-bold">Sandeep Chauhan</h3>
            <p className="text-sm text-gray-600">Store Manager</p>
            <p className="mt-2">Sandeep ensures every customer leaves with a smile and a full basket.</p>
          </div>
        </div>
      </section>
  
      
      <section>
        <h2 className="text-2xl font-semibold text-green-700 mb-4">Contact Us</h2>
        <p>Email: <a href="mailto:support@freshmart.com" className="text-green-600 underline">chauhansndp689@gmail.com</a></p>
        <p>Phone: 9205919037</p>
        <p>Address: Dwarka , Delhi, India</p>
      </section>
    </main>
  
   
    <footer className="bg-gray-800 text-white text-center py-4 mt-10">
      &copy; 2025 FreshMart Grocery. All rights reserved.
    </footer>
    </>
  );
}
