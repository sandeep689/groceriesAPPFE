
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
type GroceryItem = {
    id: number;
    product: string;
    description: string;
    image: string;
  };
  
 
  interface Props {
    items: GroceryItem[];
  }

export default function GroceryList({ items }: Props) {
    const router = useRouter();
  const productDetails = (item: GroceryItem) => {
    console.log("Clicked item:", item);
    router.push(`/product/${item.id}`);
   
  };
console.log("items",items);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {items.length > 0 ? (
        items.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg overflow-hidden cursor-pointer"
            onClick={() => productDetails(item)}
          >
            <Image
              src={item.image}
              alt={item.product}
              width={200}
              height={300}
              className="w-full h-48 "
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{item.product}</h2>
              <p className="text-gray-600">{item.description}</p>
            </div>
          </div>
        ))
      ) : (
        <p>No grocery items found.</p>
      )}
    </div>
  );
}
