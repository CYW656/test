import axios from "axios";
import type { LoginRequest, LoginUser } from "../types/auth";

const client = axios.create({
  baseURL: "/api",
  timeout: 10000
});

export async function login(payload: LoginRequest) {
  const { data } = await client.post<LoginUser>("/auth/login", payload);
  return data;
}
