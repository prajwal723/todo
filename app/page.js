"use client";
import { useState } from "react";
import { createAccount } from "./corelogic/auth";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
 const router = useRouter();
  return (
    <>
      
        <div className=" flex justify-center items-center">
      <div className=" flex flex-col   p-10   ">
        <h1 className="text-3xl font-bold text-center  mb-6">
        Sign Up
        </h1>
 <input
          type="email"
          placeholder="cvbn@gmail.com"
          className="  p-4"
          onChange={(event) => setEmail(event.target.value)}  
           required
       />
        <input
          type="password"
          placeholder="******"
          className=" p-4 "
          onChange={(event) => setPassword(event.target.value)} 
              required
        />

        <button
          onClick={ async (event) => {
            await createAccount(email, password);
            alert("Account created.");
            router.push("/signin");
          }}
          className=" p-3 my-3 bg-blue-800 text-white w-[200px] rounded-2xl"
        >
          Sign Up
        </button>
        </div>
      </div>
    </>
  );
}