import { useEffect } from 'react';

export const useBeforeUnload = (shouldAlert: boolean) => {
  useEffect(() => {
    const alertUser = (e: any) => {
      if (shouldAlert) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', alertUser);

    return () => {
      window.removeEventListener('beforeunload', alertUser);
    };
  }, [shouldAlert]);
};
