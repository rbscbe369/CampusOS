"use client";

if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  if (!(window as any).__fetchPatched) {
    (window as any).__fetchPatched = true;
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
      try {
        const response = await originalFetch(...args);
        if (!response.ok) throw new Error("API Connection Failed");
        return response;
      } catch (error) {
        console.warn("Intercepted fetch failure in Student Portal Demo Mode:", args[0]);
        // Mock successful login response if hitting auth endpoint
        if (typeof args[0] === 'string' && args[0].includes('/auth/login')) {
           return new Response(JSON.stringify({ token: "student-demo-token" }), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
        if (typeof args[0] === 'string' && args[0].includes('/auth/me')) {
           return new Response(JSON.stringify({ success: true, data: { email: "student@campusos.in" } }), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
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
