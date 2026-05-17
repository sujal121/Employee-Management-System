import React, { createContext, useState } from 'react';

export const MyContext = createContext();

export default function MyContextProvider({ children }) {
  const [user, setUser] = useState(null);

  const initialState = {user,setUser};
  return (
    <MyContext.Provider value={initialState}>{children}</MyContext.Provider>
  );
}