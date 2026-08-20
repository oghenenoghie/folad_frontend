"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { ApiError, api, clearToken, getToken, setToken } from "@/lib/api";
import type { ApiResource, User } from "@/types";

type LoginResponse = {
  token: string;
  user: Pick<User, "id" | "name" | "email" | "school_id" | "roles">;
};

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // No stored token means there's nothing to authenticate with, so skip
  // straight to "logged out" instead of a loading state nothing will resolve.
  const [loading, setLoading] = useState(() => !!getToken());

  const refresh = useCallback(async () => {
    try {
      const { data } = await api.get<ApiResource<User>>("/api/user");
      setUser(data);
    } catch {
      clearToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!getToken()) return;

    let ignore = false;

    api
      .get<ApiResource<User>>("/api/user")
      .then((res) => {
        if (!ignore) setUser(res.data);
      })
      .catch(() => {
        if (!ignore) {
          clearToken();
          setUser(null);
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const response = await api.post<LoginResponse>("/api/login", { email, password });
    setToken(response.token);
    await refresh();
  }, [refresh]);

  const logout = useCallback(async () => {
    try {
      await api.post("/api/logout");
    } catch (error) {
      // A 401 here just means the session already lapsed — either way we
      // still want to clear local state and send the user to /login.
      if (!(error instanceof ApiError) || error.status !== 401) throw error;
    } finally {
      clearToken();
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
