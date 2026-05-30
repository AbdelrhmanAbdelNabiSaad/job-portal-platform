import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ThemeContextProvider from "./Context/ThemeContext.jsx";
import AuthContextProvider from "./Context/AuthContext.jsx";
import { BrowserRouter } from "react-router-dom";
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 10,
      retry: 2,
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeContextProvider>
        <AuthContextProvider>
          <BrowserRouter basename="/job-portal-platform">
            <App />
          </BrowserRouter>
        </AuthContextProvider>
      </ThemeContextProvider>
    </QueryClientProvider>
  </StrictMode>,
);
