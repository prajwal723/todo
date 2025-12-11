import { auth } from "./firebase";
import {signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendEmailVerification,
    signOut} from 'firebase/auth';

export async function loginWithEmail(email,password){
    try {
   const result =  await signInWithEmailAndPassword(auth,email,password);
    console.log(JSON.stringify(result))
    } catch(exception){
            console.log(JSON.stringify(exception))

    }
}

export async function createAccount(email,password){
    try{
        const result = await createUserWithEmailAndPassword(auth,email,password);
        console.log(JSON.stringify(result))
    }catch(exception){
        console.log(JSON.stringify(exception))

    }
}