import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_VIEW, parseView, withView } from './viewState';

const ViewContext = createContext({ view: DEFAULT_VIEW, setView: () => {} });

const readView = () =>
  typeof window === 'undefined' ? DEFAULT_VIEW : parseView(window.location.search);

export function ViewProvider({ children }) {
  const [view, setViewState] = useState(readView);

  useEffect(() => {
    const onPop = () => setViewState(readView());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const setView = useCallback((next) => {
    const { pathname, search, hash } = window.location;
    window.history.replaceState(null, '', `${pathname}${withView(search, next)}${hash}`);
    setViewState(next);
  }, []);

  return <ViewContext.Provider value={{ view, setView }}>{children}</ViewContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useView = () => useContext(ViewContext);
