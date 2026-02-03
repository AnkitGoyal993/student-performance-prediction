"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

/* ================= TYPES ================= */

interface User {
  id: string;
  name: string;
  email: string;
}

interface Prediction {
  id: string;
  date: string;
  predictedMarks: number;
  status: "Excellent" | "Average" | "Needs Improvement";
  formData: Record<string, unknown>;
}

interface AuthContextType {
  user: User | null;
  predictions: Prediction[];
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (name: string, email: string, password: string) => Promise<boolean>;
  signOut: () => void;
  addPrediction: (prediction: Omit<Prediction, "id">) => void;
}

/* ================= CONTEXT ================= */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/* ================= PROVIDER ================= */

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  /* ---------- restore session ---------- */
  useEffect(() => {
    const storedUser = localStorage.getItem("edupredict_user");
    const storedPredictions = localStorage.getItem("edupredict_predictions");

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedPredictions) setPredictions(JSON.parse(storedPredictions));

    setIsLoading(false);
  }, []);

  /* ================= SIGN IN (REAL BACKEND) ================= */

  const signIn = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch("http://127.0.0.1:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          username: email, // ⚠️ FastAPI expects "username"
          password: password,
        }),
      });

      if (!response.ok) {
        return false;
      }

      const data = await response.json();

      // 🔑 SAVE JWT TOKEN (THIS FIXES 401 ERROR)
      localStorage.setItem("access_token", data.access_token);

      const newUser: User = {
        id: email,
        name: email.split("@")[0],
        email,
      };

      setUser(newUser);
      localStorage.setItem("edupredict_user", JSON.stringify(newUser));

      return true;
    } catch (error) {
      console.error("Login failed:", error);
      return false;
    }
  };

  /* ================= SIGN UP (OPTIONAL) ================= */
  // ⚠️ अगर backend signup API है तो बाद में connect करेंगे
  const signUp = async (
  name: string,
  email: string,
  password: string
): Promise<boolean> => {
  try {
    const response = await fetch("http://127.0.0.1:8000/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        email: email,
        password: password,
      }),
    });

    if (!response.ok) {
      return false;
    }

    // signup success → auto login
    return await signIn(email, password);
  } catch (error) {
    console.error("Signup failed:", error);
    return false;
  }
};

    


  /* ================= SIGN OUT ================= */

  const signOut = () => {
    setUser(null);
    localStorage.removeItem("edupredict_user");
    localStorage.removeItem("access_token");
  };

  /* ================= PREDICTION HISTORY ================= */

  const addPrediction = (prediction: Omit<Prediction, "id">) => {
    const newPrediction = {
      ...prediction,
      id: crypto.randomUUID(),
    };

    const updated = [newPrediction, ...predictions];
    setPredictions(updated);
    localStorage.setItem(
      "edupredict_predictions",
      JSON.stringify(updated)
    );
  };

  /* ================= PROVIDER VALUE ================= */

  return (
    <AuthContext.Provider
      value={{
        user,
        predictions,
        isLoading,
        signIn,
        signUp,
        signOut,
        addPrediction,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/* ================= HOOK ================= */

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
