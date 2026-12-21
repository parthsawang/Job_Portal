import { useEffect, useState } from "react";
import useFetch from "../../hooks/useFetch";
import { getJobs } from "../../api/apijobs";

function JobListing() {
  const { fetchWithToken, isLoading, error } = useFetch();
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    let isActive = true;

    fetchWithToken(getJobs)
      .then((result) => {
        if (isActive) {
          setJobs(result);
        }
      })
      .catch(() => {
        // The hook exposes request errors through its error state.
      });

    return () => {
      isActive = false;
    };
  }, [fetchWithToken]);

  return (
    <div>
      {isLoading && <p role="status">Loading jobs...</p>}
      {error && <p role="alert">{error.message}</p>}
      {!isLoading && !error && <p>{jobs.length} jobs found.</p>}
    </div>
  );
}

export default JobListing;