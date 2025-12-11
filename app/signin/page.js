"use client";
import { useState } from "react";
import { loginWithEmail } from "../corelogic/auth";
import {User} from '../corelogic/userStore';

import { useRouter } from "next/navigation";
 
export default function SignInPage() {
    const setemail=User(
        (state)=>state.setemail
    )
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 const router = useRouter();
  return (
    <>
       <div className=" flex justify-center items-center ">
         <div className= "flex flex-col  p-10  w-[500px]">
        <h1 className="text-3xl font-bold text-center  mb-6">
        Sign In
        </h1> 
        <input 
          type="email"
          placeholder="abc@gmail.com"
          className="p-4 "
          onChange={(event) => setEmail(event.target.value)}
        />
        <input
          type="password"
          placeholder="*******"
          className=" p-4"
          onChange={(event) => setPassword(event.target.value)}
        />

         <button className="bg-blue-800 p-3 my-3 text-white w-[200px] mx-auto rounded-2xl"
        onClick={async () => {
          try {
            await loginWithEmail(email, password);
            alert(" logged in!");
            setemail(email);
            router.push("/dashboard");
          } catch (error) {
            alert(" login unsuccessful. Check your credentials.");
          }
        }}
       
      >
        Sign In
      </button>
      </div>
      </div>
    </>
  );
}