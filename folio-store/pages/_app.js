import React from 'react';
import { Toaster } from 'react-hot-toast';
import { StateContextProvider } from '../context/StateContext';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <StateContextProvider>
      <Toaster
        toastOptions={{
          style: {
            background: '#2b2a28',
            color: '#f2efe9',
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: '13px',
          },
        }}
      />
      <Component {...pageProps} />
    </StateContextProvider>
  );
}
