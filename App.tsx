import React, { useState } from "react";
import HomeScreen from "./src/components/HomeScreen";
import LoginScreen from "./src/components/loginScreen";
import UserScreen from "./src/components/user";

type User = {
  email: string;
  password: string;
};

export default function App() {
  const [screen, setScreen] = useState<"login" | "register" | "home">("login");
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState("");

  const handleRegister = (email: string, password: string) => {
    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      alert("This account already exists.");
      return;
    }

    setUsers([...users, { email, password }]);
    alert("Account created successfully!");
    setScreen("login");
  };

  const handleLogin = (email: string, password: string) => {
    const foundUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (!foundUser) {
      alert("Invalid email or password.");
      return;
    }

    setCurrentUser(email);
    setScreen("home");
  };

  return (
    <>
      {screen === "login" && (
        <LoginScreen
          onLogin={handleLogin}
          onCreateAccount={() => setScreen("register")}
        />
      )}

      {screen === "register" && (
        <UserScreen
          onRegister={handleRegister}
          onBackToLogin={() => setScreen("login")}
        />
      )}

      {screen === "home" && <HomeScreen userEmail={currentUser} />}
    </>
  );
}