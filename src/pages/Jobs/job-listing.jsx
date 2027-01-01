import { useEffect } from "react";
import { useUser } from "@clerk/react";
import useFetch from "../../hooks/useFetch";
import { getJobs } from "../../api/apijobs";
import { BarLoader } from "react-spinners";
import  JobCard from "../../components/Job-card"

const JobListing = () => {
  const { isLoaded } = useUser();
  const {
    fetchWithToken: fnJobs,
    isLoading: loadingJobs,
    data: jobs,
    error: jobsError,
  } = useFetch();

  useEffect(() => {
    if (isLoaded) {
      fnJobs(getJobs);
    }
  }, [isLoaded, fnJobs]);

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

      {!loadingJobs && jobsError && (
        <p role="alert">Unable to load jobs: {jobsError.message}</p>
      )}

      {!loadingJobs && !jobsError && (
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 xl:grid-cols-3">
          {jobs?.length ? (
            jobs.map((job) => {
              return <JobCard key={job.id} job={job} />
            })
          ) : (
            <p>No jobs found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default JobListing;