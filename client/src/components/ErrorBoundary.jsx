import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-shell grid place-items-center p-6">
          <div className="card max-w-lg text-center">
            <h1 className="text-2xl font-extrabold">Something went wrong</h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Refresh the page or try again in a moment.</p>
            <button className="btn-primary mt-5" onClick={() => window.location.reload()}>Reload</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
