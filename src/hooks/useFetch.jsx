
import { useCallback, useState } from "react";
import { useAuth } from "@clerk/react";

export default function useFetch() {
  const { getToken, isLoaded, isSignedIn } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const fetchWithToken = useCallback(
    async (request, ...args) => {
      setIsLoading(true);
      setError(null);

      try {
        if (!isLoaded) {
          throw new Error("Authentication is still loading.");
        }

        if (!isSignedIn) {
          throw new Error("You must be signed in.");
        }

        const accessToken = await getToken({
          template: "supabase",
        });

        if (!accessToken) {
          throw new Error("Unable to retrieve Supabase access token.");
        }

        const result = await request(accessToken, ...args);
        setData(result);
        return result;
      } catch (err) {
        const errorMessage =
          typeof err === "object" &&
          err !== null &&
          "message" in err &&
          typeof err.message === "string"
            ? err.message
            : String(err);
        const normalizedError =
          err instanceof Error ? err : new Error(errorMessage);

        setData(null);
        setError(normalizedError);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [getToken, isLoaded, isSignedIn],
  );

  return {
    fetchWithToken,
    isLoading,
    error,
    data,
  };
}
