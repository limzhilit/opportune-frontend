
export const apiFetch = async (url, options = {}) => {
    // Prepare initial request headers
    const token = localStorage.getItem("token");
    const headers = {
        ...options.headers,
        ...(token && { "Authorization": `Bearer ${token}` }),
    };
    const credentials = "include";

    // Send the request
    let response = await fetch(url, { ...options, headers, credentials });

    // If the Gateway successfully refreshed our token, update it locally
    const newToken = response.headers.get("X-New-Access-Token");
    if (newToken) {
        console.log("Saving new updated access token from Gateway");
        localStorage.setItem("token", newToken);
    }

    return response;
};
