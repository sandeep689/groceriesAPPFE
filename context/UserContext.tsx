// 'use client'
// import { createContext, useContext, useState } from "react";

// type UserContextType = {
//     user: boolean; // replace `any` with a proper type if available
//     setUser: React.Dispatch<React.SetStateAction<boolean>>;
//   };
  
// const UserContext = createContext<UserContextType | undefined>(undefined);

// export const useUser = () => {
//   const context = useContext(UserContext);
//   if (!context) {
//     throw new Error("useUser must be used within a UserProvider");
//   }
//   return context;
// };

// export function UserProvider({ children }: { children: React.ReactNode }) {
//   const [user, setUser] = useState<boolean>(false); // or a better type
//   return (
//     <UserContext.Provider value={{ user, setUser }}>
//       {children}
//     </UserContext.Provider>
//   );
// }
