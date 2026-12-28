const localApi = process.env.NODE_ENV === "development" ? "http://localhost:4000" : "";
export const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? localApi).replace(/\/$/, "");
