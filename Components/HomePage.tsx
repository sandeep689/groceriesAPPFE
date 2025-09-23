"use client";

import { useEffect, useState } from "react";
import GroceryList from "../Components/GroceryList";

type GroceryItem = {
  id: number;
  product: string;
  description: string;
  image: string;
};

export default function HomePage() {
  const [data, setData] = useState<GroceryItem[]>([]);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const waitForTokenAndFetch = async () => {
      let storedToken = localStorage.getItem("authToken");
      // Wait for token if it's not available immediately
      let retries = 5;
      while (!storedToken && retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, 500)); // 500ms delay
        storedToken = localStorage.getItem("authToken");
        retries--;
      }

      if (!storedToken) {
        setError("No token found. Please log in.");
        setLoading(false);
        return;
      }
      console.log("storedToken"+storedToken);
      try {
        const res = await fetch(
          "http://simple-app-env.eba-eascfdjn.ap-south-1.elasticbeanstalk.com/groceries/groceryItems",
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
          throw new Error(`Failed to fetch data: ${res.status}`);
        }

        const result = await res.json();
        setData(result);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    waitForTokenAndFetch();
  }, []);

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500 font-semibold">{error}</div>;
  }

  return (
    <div className="p-4 mt-15">
      <GroceryList items={data} />
    </div>
  );
}
