"use client";

// import { useState, useEffect } from "react";
//import { useRouter } from "next/navigation";

export default function AddProductPage() {
  // const [token, setToken] = useState<string | null>(null);
  // const [message, setMessage] = useState("");
  // //const router = useRouter();

  // useEffect(() => {
  //   const storedToken = localStorage.getItem("authToken");
  //   setToken(storedToken);
  // }, []);

  // async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  //   event.preventDefault();

  //   if (!token) {
  //     setMessage("No token found. Please log in.");
  //     return;
  //   }

  //   const formData = new FormData(event.currentTarget);
  //   const file = formData.get("image");

  //   if (!file || !(file instanceof File)) {
  //     setMessage("Please select an image file.");
  //     return;
  //   }

  //   const data = new FormData();
  //   data.append("image", file);
  //   data.append("product", formData.get("product")?.toString() ?? "");
  //   data.append("description", formData.get("description")?.toString() ?? "");
  //   data.append("mrp", formData.get("mrp")?.toString() ?? "");
  //   data.append("price", formData.get("price")?.toString() ?? "");

  //   try {
  //     const res = await fetch(
  //       "http://simple-app-env.eba-eascfdjn.ap-south-1.elasticbeanstalk.com/groceries/addItem",
  //       {
  //         method: "POST",
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //         body: data,
  //         cache: "no-store",
  //       }
  //     );

  //     if (!res.ok) {
  //       setMessage("Failed to add product. Please try again.");
  //       return;
  //     }

  //    // router.push("/home");
  //   } catch (error) {
  //     setMessage("An error occurred. Please try again.");
  //     console.error(error);
  //   }
  // }

  // if (token === null) {
  //   // Show loading or blank while token is being fetched from localStorage
  //   return <div className="p-4">Loading...</div>;
  // }

  // if (!token) {
  //   return (
  //     <div className="p-4 text-red-500 font-semibold">
  //       No token found. Please log in.
  //     </div>
  //   );
  // }

  return (
    <>commented code 
    </>
    // <div className="min-h-screen flex items-center justify-center bg-gray-100">
    //   <form
    //     onSubmit={handleSubmit}
    //     className="bg-white p-8 rounded shadow-md w-full max-w-md space-y-4"
    //   >
    //     <h2 className="text-2xl font-bold mb-4 text-center">Add Product</h2>

    //     <input
    //       type="file"
    //       name="image"
    //       accept="image/*"
    //       required
    //       className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
    //     />
    //     <input
    //       type="text"
    //       name="product"
    //       placeholder="Product Name"
    //       required
    //       className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
    //     />

    //     <input
    //       name="description"
    //       placeholder="Description"
    //       required
    //       className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
    //     />

    //     <input
    //       type="number"
    //       name="mrp"
    //       placeholder="MRP"
    //       required
    //       className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
    //     />
    //     <input
    //       type="number"
    //       name="price"
    //       placeholder="Price"
    //       required
    //       className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
    //     />

    //     <button
    //       type="submit"
    //       className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
    //     >
    //       Submit Product
    //     </button>

    //     {message && (
    //       <p className="text-center text-sm text-red-500 mt-2">{message}</p>
    //     )}
    //   </form>
   // </div>
  );
}
