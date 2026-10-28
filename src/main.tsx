import React, { Component, ErrorInfo, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class RootErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by RootErrorBoundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFF3E2] text-[#30251D] flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white p-8 rounded-xl border border-[#E9D7BC] shadow-lg">
            <h1 className="font-serif text-2xl font-bold text-[#B77A16] mb-3">
              Neeladri Bhakta Niwas
            </h1>
            <p className="text-sm text-[#30251D]/80 mb-6">
              Welcome to Neeladri Bhakta Niwas, Puri. Please tap below to reload or contact us directly on WhatsApp for room bookings.
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => window.location.reload()}
                className="w-full py-3 px-4 rounded-md bg-[#B77A16] text-white text-sm font-semibold tracking-wide uppercase hover:bg-[#986510] transition-colors"
              >
                Reload Page
              </button>
              <a
                href="https://wa.me/918409734586?text=Hello%20Neeladri%20Bhakta%20Niwas,%20I%20want%20to%20book%20a%20room."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-md border border-[#B77A16] text-[#B77A16] text-sm font-semibold tracking-wide uppercase hover:bg-[#B77A16] hover:text-white transition-colors"
              >
                WhatsApp Booking (+91 84097 34586)
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <RootErrorBoundary>
        <App />
      </RootErrorBoundary>
    </React.StrictMode>
  );
} else {
  console.error('Fatal error: Root element with id "root" not found in document.');
}
