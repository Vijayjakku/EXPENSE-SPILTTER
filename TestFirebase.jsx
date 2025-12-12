// src/TestFirebase.jsx
import React from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";


function TestFirebase() {
  
    
    const testAuth = async () => {
    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        "test" + Math.floor(Math.random() * 1000) + "@example.com",
        "password123"
      );
      console.log("Auth OK →", res.user.uid);
    } catch (err) {
      console.error("Auth ERROR →", err.message);
    }
  };

  return (
    <div>
      <button
        onClick={testAuth}
        className="p-3 bg-blue-600 text-white rounded"
      >
        Test Firebase Auth
      </button>
    </div>
  );
}

export default TestFirebase;
