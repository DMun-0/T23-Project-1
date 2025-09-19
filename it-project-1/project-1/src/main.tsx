// main.tsx

// Import React StrictMode for highlighting potential problems
import { StrictMode } from "react";

// Import React DOM createRoot API
import { createRoot } from "react-dom/client";

// Import global and component-specific styles
import "./styles/index.css";
import "./styles/App.css"; // App-specific styles

// Import the root App component
import App from "./App.tsx";

// ✅ TanStack Query imports
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// 🛠️ (Optional but recommended): Devtools for React Query
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// ✅ Create a single instance of QueryClient
const queryClient = new QueryClient();

// 🎯 Mount the React application to the DOM
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Provide React Query context to the whole app */}
    <QueryClientProvider client={queryClient}>
      <App />

      {/* 🧰 React Query Devtools (only show in development) */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>
);
