import { useEffect, useState } from "react";

export type RoutePath = "/" | "/planner" | "/products" | "/process" | "/about" | "/contact";

const VALID_ROUTES: readonly RoutePath[] = [
  "/",
  "/planner",
  "/products",
  "/process",
  "/about",
  "/contact",
];

export const ROUTE_TITLES: Record<RoutePath, string> = {
  "/": "PDN Elevators | Passenger and Goods Lifts, Chennai",
  "/planner": "Lift Options | PDN Elevators",
  "/products": "Products & Services | PDN Elevators",
  "/process": "Services | PDN Elevators",
  "/about": "About Us | PDN Elevators",
  "/contact": "Quotation on Request | PDN Elevators",
};

function readRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const path = raw.split("?")[0] as RoutePath;
  return VALID_ROUTES.includes(path) ? path : "/";
}

export function routeHref(path: RoutePath): string {
  return `#${path}`;
}

export function navigate(path: RoutePath) {
  if (readRoute() === path) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.location.hash = path;
}

export function useRoute(): RoutePath {
  const [route, setRoute] = useState<RoutePath>(readRoute);

  useEffect(() => {
    const sync = () => {
      const next = readRoute();
      setRoute(next);
      document.title = ROUTE_TITLES[next];
      window.scrollTo({ top: 0, behavior: "auto" });
      window.dispatchEvent(new Event("tonechange"));
    };
    document.title = ROUTE_TITLES[readRoute()];
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return route;
}
