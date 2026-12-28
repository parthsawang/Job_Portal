import { useEffect } from "react";
import { useUser } from "@clerk/react";
import useFetch from "../../hooks/useFetch";
import { getJobs } from "../../api/apijobs";


const JobListing = () => {
  const { isLoaded, isSignedIn, user } = useUser();
  const {
    fetchWithToken: fnJobs, 
    isLoading: loadingJobs,
    data: dataJobs
  }  = useFetch(getJobs, {});

  useEffect(() => {
    if (isLoaded) {
      console.log("Current Clerk user:", isSignedIn && user ? [user] : []);
    }
  }, [isLoaded, isSignedIn, user]);

  console.log(dataJobs);
  useEffect( () => {
    fnJobs();
  },[])

  return <div>JobListing</div>
}

export default JobListing;