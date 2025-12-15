import axios from "axios";

type TokenCache = {
  token: string;
  expiresAt: number;
};

let tokenCache: TokenCache | null = null;

const AMADEUS_AUTH_URL = "https://api.amadeus.com/v1/security/oauth2/token";

function isValidTokenCache(cache: TokenCache | null): cache is TokenCache {
  return cache !== null && cache.expiresAt > Date.now();
}

export const getAmadeusAccessToken = async (): Promise<string> => {
  if (isValidTokenCache(tokenCache)) return tokenCache.token;

  try {
    const response = await axios.post(
      AMADEUS_AUTH_URL,
      new URLSearchParams({
        grant_type: "client_credentials",
        client_id: process.env.AMADEUS_CLIENT_ID!,
        client_secret: process.env.AMADEUS_CLIENT_SECRET!,
      }),
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    const { access_token, expires_in } = response.data;

    if (!access_token || !expires_in) {
      throw new Error("Amadeus response missing access_token or expires_in.");
    }

    tokenCache = {
      token: access_token,
      expiresAt: Date.now() + expires_in * 1000,
    };

    return tokenCache.token;
  } catch (error: any) {
    const message =
      error.response?.data?.error_description ||
      error.message ||
      "Unknown error";
    throw new Error(`Failed to fetch Amadeus Access Token: ${message}`);
  }
};
