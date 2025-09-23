"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
type ProductType = {
  id: number;
  product: string;
  image: string;
  description: string;
  mrp: number;
  price: number;
};
export default function Product() {
  const params = useParams();
  const storedToken = localStorage.getItem("authToken");
  const id = params.id as string;
  const [data, setData] = useState<ProductType | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>("");
  async function apiCall() {
    try {
      const res = await fetch(`http://simple-app-env.eba-eascfdjn.ap-south-1.elasticbeanstalk.com/groceries/product/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${storedToken}`,
        },
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error("Failed to fetch protected data");
      }
      const result = await res.json();
      setData(result);
    } catch (err: unknown) {
      if (err instanceof Error) {
      } else {
        // error = "Something went wrong";
      }
    }
  }

  async function getImage(fileName: string) {
    try {
      const res = await fetch(
        `http://simple-app-env.eba-eascfdjn.ap-south-1.elasticbeanstalk.com/groceries/image/${fileName}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${storedToken}`,
          },
          cache: "no-store",
        }
      );

      if (!res.ok) {
        throw new Error("Failed to fetch image URL");
      }
      console.log("image url getsddd");

      const result = await res.text();
      if (result) {
        setImageUrl(result); // assuming the response is { url: "..." }
      } else {
        throw new Error("Image URL not found in response");
      }
    } catch (err) {
      console.error("Error fetching image URL", err);
    }
  }

  useEffect(() => {
    apiCall();
  }, [id]);

  useEffect(() => {
    if (data && data.image) {
      getImage(data.image);
    }
  }, [data]);
  const addToCartHandler=()=>{
    console.log("addded in to cart")
    redirect("/cart");

  }
  console.log(data);
  return (
    <>
      {data && (
        <div>
          <div className="flex mt-20">
            <div className="w-1/2 bg-blue-200 p-4">
              {imageUrl ? (
                <Image
                  src={imageUrl.trim()}
                  alt={data.description}
                  width={200}
                  height={300}
                  style={{ objectFit: "contain" }} // or 'cover' if you want cropping
                  className="w-full h-48"
                />
              ) : (
                <div className="text-gray-500">Loading image...</div>
              )}
            </div>
            <div className="w-1/2 bg-green-200 p-4 rounded-md shadow-md">
              <h2 className="text-lg font-bold text-gray-800 mb-1">Item</h2>
              <div className="text-xl font-medium text-gray-600 mb-4">
                {data.product}
              </div>

              <h2 className="text-xl font-semibold mb-1">Description</h2>
              <div className="mb-4 text-gray-700">{data.description}</div>

              <div className="flex items-center space-x-4">
                <div className="text-2xl font-bold text-red-600">
                  ₹{data.price.toFixed(2)}
                </div>
                <div className="text-lg line-through text-gray-500">
                  ₹{data.mrp.toFixed(2)}
                </div>
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded shadow-md transition duration-300"　onClick={addToCartHandler}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
