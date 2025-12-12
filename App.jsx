// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";

import Dashboard from "./pages/Dashboard";
import CreateGroup from "./pages/CreateGroup";
import GroupSummary from "./pages/GroupSummary";
import AddExpense from "./pages/AddExpense";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

function useAuthStateLocal() {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);
  return { user, loading };
}

function Nav({ user, onSignOut }) {
  return (
    <header className="bg-transparent">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center text-white font-bold">GS</div>
          <div>
            <h1 className="text-lg font-semibold">Group Split</h1>
            <p className="text-xs text-gray-500">Split bills, share expenses</p>
          </div>
        </Link>

        <nav className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/dashboard" className="btn">Dashboard</Link>
              <Link to="/groups/create" className="btn">New group</Link>
              <Link to="/expenses/add" className="btn">Add expense</Link>
              <button onClick={onSignOut} className="btn border">Sign out</button>
            </>
          ) : (
            <>
              <Link to="/signin" className="btn">Sign in</Link>
              <Link to="/signup" className="btn">Get started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  const { user } = useAuthStateLocal();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("signout error", err);
    }
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-900 text-white">
        <Nav user={user} onSignOut={handleSignOut} />
        <main className="container mx-auto py-8 px-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/groups/create" element={<CreateGroup />} />
            <Route path="/groups/summary/:id" element={<GroupSummary />} />
            <Route path="/expenses/add" element={<AddExpense />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
