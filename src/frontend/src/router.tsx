import type React from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type Params = Record<string, string>;
type SearchParams = Record<string, string>;

interface RouterState {
  path: string;
  params: Params;
  searchParams: SearchParams;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterState>({
  path: "/",
  params: {},
  searchParams: {},
  navigate: () => {},
});

function parseHash(): { path: string; search: string } {
  const hash = window.location.hash.slice(1) || "/";
  const [path, search = ""] = hash.split("?");
  return { path: path || "/", search };
}

function parseSearch(search: string): SearchParams {
  if (!search) return {};
  const params: SearchParams = {};
  new URLSearchParams(search).forEach((v, k) => {
    params[k] = v;
  });
  return params;
}

function matchRoute(pattern: string, path: string): Params | null {
  const patternParts = pattern.split("/").filter(Boolean);
  const pathParts = path.split("/").filter(Boolean);
  if (patternParts.length !== pathParts.length) return null;
  const params: Params = {};
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(":")) {
      params[patternParts[i].slice(1)] = pathParts[i];
    } else if (patternParts[i] !== pathParts[i]) {
      return null;
    }
  }
  return params;
}

interface RouteConfig {
  path: string;
  element: React.ReactNode;
}

export function HashRouter({ routes }: { routes: RouteConfig[] }) {
  const [hash, setHash] = useState(parseHash);

  useEffect(() => {
    const handler = () => {
      setHash(parseHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  const navigate = useCallback((to: string) => {
    window.location.hash = to;
  }, []);

  const searchParams = parseSearch(hash.search);

  let matchedElement: React.ReactNode = null;
  let matchedParams: Params = {};

  for (const route of routes) {
    const params = matchRoute(route.path, hash.path);
    if (params !== null) {
      matchedParams = params;
      matchedElement = route.element;
      break;
    }
  }

  return (
    <RouterContext.Provider
      value={{ path: hash.path, params: matchedParams, searchParams, navigate }}
    >
      {matchedElement}
    </RouterContext.Provider>
  );
}

export function useNavigate() {
  const { navigate } = useContext(RouterContext);
  return navigate;
}

export function useParams() {
  const { params } = useContext(RouterContext);
  return params;
}

export function useSearchParams(): [
  SearchParams,
  (params: SearchParams) => void,
] {
  const { searchParams, path } = useContext(RouterContext);
  const setSearchParams = useCallback(
    (newParams: SearchParams) => {
      const qs = new URLSearchParams(newParams).toString();
      window.location.hash = qs ? `${path}?${qs}` : path;
    },
    [path],
  );
  return [searchParams, setSearchParams];
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: React.ReactNode;
}

export function Link({ to, children, onClick, ...props }: LinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.location.hash = to;
    if (onClick) onClick(e);
  };
  return (
    <a href={`#${to}`} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

export function Navigate({
  to,
  replace: _replace,
}: { to: string; replace?: boolean }) {
  useEffect(() => {
    window.location.hash = to;
  }, [to]);
  return null;
}
