"use client";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "../src/store";
import Profile from "../Components/Profile";
// import { increment, decrement } from '../store/slices/counterSlice';
export const HeaderPage = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  console.log("count", count);
  const router = useRouter();

  const handleLogin = async () => {
    router.push("/login");
  };
 
  const redirectToHome = () => {
    router.push("/home");
  };

  const orderHandler = () => {
    router.push("/order");
  };
  const addToCart = () => {
    router.push("/cart");
  };
 
  const handleLogout = async () => {
    localStorage.removeItem("authToken");
    router.push("/login");
  };

  const addProduct = async () => {
    router.push("/addProduct");
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo / Title */}
            <div
              className="text-xl font-bold text-gray-800 cursor-pointer"
              onClick={redirectToHome}
            >
              GroceryApp
            </div>

            {/* Navigation Links */}
            <nav className="flex space-x-6 text-gray-700 font-medium">
              {/* <div
                className="hover:text-blue-600 cursor-pointer transition duration-200"
                onClick={addProduct}
              >
                Add Product
              </div> */}
              <div
                className="hover:text-blue-600 cursor-pointer transition duration-200"
                onClick={orderHandler}
              >
                Orders
              </div>
              <div
                className="hover:text-blue-600 cursor-pointer transition duration-200"
                onClick={addToCart}
              >
                Cart
              </div>
              {/* <div
                className="hover:text-blue-600 cursor-pointer transition duration-200"
                onClick={handleHome}
              >
                Login
              </div>
              <div
                className="hover:text-blue-600 cursor-pointer transition duration-200"
                onClick={handleLogout}
              >
                Logout
              </div> */}
              <Profile
                isLoggedIn={true}
                handleLogout={handleLogout}
                handleLogin={handleLogin}
                addProduct={addProduct}
              />
            </nav>
          </div>
        </div>
      </header>
    </>
  );
};
