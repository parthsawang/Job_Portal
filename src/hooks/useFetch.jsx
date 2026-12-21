import { useCallback, useState } from "react";
import { useAuth } from "@clerk/react";

export default function useFetch() {
  const { getToken, isLoaded, isSignedIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWithToken = useCallback(
    async (request, ...args) => {
      setIsLoading(true);
      setError(null);

      try {
        if (!isLoaded) {
          throw new Error("Authentication is still loading.");
        }

        if (!isSignedIn) {
          throw new Error("You must be signed in to make this request.");
        }

        const accessToken = await getToken({ template: "supabase" });
        if (!accessToken) {
          throw new Error("Unable to retrieve a Supabase access token.");
        }

        return await request(accessToken, ...args);
      } catch (requestError) {
        const normalizedError =
          requestError instanceof Error
            ? requestError
            : new Error(String(requestError));
        setError(normalizedError);
        throw normalizedError;
      } finally {
        setIsLoading(false);
      }
    },
    [getToken, isLoaded, isSignedIn],
  );

  return { fetchWithToken, isLoading, error };
}