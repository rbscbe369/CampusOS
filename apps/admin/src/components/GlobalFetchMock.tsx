"use client";

// Execute synchronously when the browser parses this file,
// guaranteeing it intercepts fetches before ANY React component mounts!
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  // Only patch once
  if (!(window as any).__fetchPatched) {
    (window as any).__fetchPatched = true;
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
      try {
        const response = await originalFetch(...args);
        if (!response.ok) {
          throw new Error("API Connection Failed");
        }
        return response;
      } catch (error) {
        console.warn("Intercepted fetch failure in Demo Mode:", args[0]);
        // Return a mock successful response with empty array
        return new Response(JSON.stringify([]), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    };
  }
}

export function GlobalFetchMock() {
  return null;
}
