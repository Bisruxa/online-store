import axios from "axios";

function apiBaseURL() {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}/api/`;
  return "http://localhost:3000/api/";
}

const req = axios.create({ baseURL: apiBaseURL() });

export const Get = req.get;
export const Post = req.post;
export const Put = req.put;
export const Delete = req.delete;
