export async function apiCall(url, { method = "GET", body, headers = {}, query } = {}) {
    try {
        // Handle query params (for GET requests etc.)
        if (query && typeof query === "object") {
            const queryString = new URLSearchParams(query).toString();
            url += (url.includes("?") ? "&" : "?") + queryString;
        }

        // Base options
        const options = {
            method,
            headers: {
                "Content-Type": "application/json",
                ...headers,
            },
        };

        // Auto-stringify body (if not GET/HEAD)
        if (body && method !== "GET" && method !== "HEAD") {
            options.body = typeof body === "string" ? body : JSON.stringify(body);
        }

        // Attach token if available
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
        if (token) {
            options.headers["Authorization"] = `Bearer ${token}`;
        }

        // API Call
        const res = await fetch(url, options);

        // Handle errors
        if (!res.ok) {
            const errorData = await res.json().catch(() => ({}));
            throw new Error(errorData.message || `API request failed (${res.status})`);
        }

        // Try JSON, fallback to text
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
            return await res.json();
        }
        return await res.text();
    } catch (err) {
        console.error("API Error:", err.message);
        throw err;
    }
}
