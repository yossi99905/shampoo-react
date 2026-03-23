import { lazy } from 'react';

const delayImport = <T,>(importPromise: Promise<T>, ms: number): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(importPromise);
    }, ms);
  });
};

export const LazyPageComponent = lazy(() => 
  delayImport(
    import('./LazyPage').then(module => ({ default: module.LazyPage })), 
    2000
  )
);