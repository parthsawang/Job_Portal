import { useEffect, useState } from "react";
import { useUser } from "@clerk/react";
import useFetch from "../../hooks/useFetch";
import { getJobs } from "../../api/apijobs";
import { BarLoader } from "react-spinners";

const JobListing = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [company_id, setCompany_id] = useState("");

  const { isLoaded, isSignedIn, user } = useUser();
  const {
    fetchWithToken: fnJobs,
    isLoading: loadingJobs,
    data: jobs,
  } = useFetch(getJobs, {
    location,
    company_id,
    searchQuery,
  });

  useEffect(() => {
    if (isLoaded) {
      console.log("Current Clerk user:", isSignedIn && user ? [user] : []);
    }
  }, [isLoaded, isSignedIn, user]);

  useEffect(() => {
    if (isLoaded) {
      fnJobs();
    }
  }, [isLoaded, location, company_id, searchQuery, fnJobs]);

  if (!isLoaded) {
    return <BarLoader className="mb-4" width="100%" color="#36d7b7" />;
  }

  return (
    <div>
      <div className="gradient-title font-extrabold text-6xl sm:text-7xl text-center pb-8">
        <h1>Latest jobs</h1>

        {/* Add filters here */}

        {loadingJobs && (
          <BarLoader className="mt-4" width="100%" color="#36d7b7" />
        )}
      </div>

      {!loadingJobs && (
        <div>
          {jobs?.length ? (
            jobs.map((job) => (
              <span key={job.id ?? job.title}>{job.title}</span>
            ))
          ) : (
            <p>No jobs found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default JobListing;