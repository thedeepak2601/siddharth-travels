import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const now = new Date();

  const staticPages = [
    "/", "/flights", "/trains", "/buses", "/hotels", "/holidays",
    "/auth/login", "/auth/signup", "/about", "/contact", "/terms", "/privacy",
  ].map(url => ({
    url: `${base}${url}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: url === "/" ? 1 : 0.8,
  }));

  const destinations = ["Mumbai", "Delhi", "Goa", "Jaipur", "Kerala", "Manali"].map(city => ({
    url: `${base}/hotels?city=${city}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...destinations];
}
