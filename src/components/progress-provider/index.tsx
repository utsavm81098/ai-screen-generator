'use client';
import { ReactNode } from 'react';
import { ProgressProvider as BProgressProvider } from '@bprogress/next/app';

interface ProgressProviderProps {
  children: ReactNode;
}

const ProgressProvider = ({ children }: ProgressProviderProps) => {
  return (
    <BProgressProvider
      height='2px'
      color='#111'
      options={{ showSpinner: false }}
      shallowRouting
    >
      {children}
    </BProgressProvider>
  );
};

export default ProgressProvider;
