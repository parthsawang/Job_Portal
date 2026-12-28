import { useEffect, useState } from "react";
import { useUser } from "@clerk/react";
import useFetch from "../../hooks/useFetch";
import { getJobs } from "../../api/apijobs";
import { BarLoader } from "react-spinners";

const JobListing = () => {

  const [searchQuery,setSearchQuery] = useState('')
   const [location , setLocation ] = useState('')
    const [company_id , setCompany_id] = useState('')
     


  const { isLoaded, isSignedIn, user } = useUser();
  const {
    fetchWithToken: fnJobs, 
    isLoading: loadingJobs,
    data: dataJobs
  }  = useFetch(getJobs, {
    location,
    company_id,
    searchQuery
  });

  useEffect(() => {
    if (isLoaded) {
      console.log("Current Clerk user:", isSignedIn && user ? [user] : []);
    }
  }, [isLoaded, isSignedIn, user]);

  if (!isLoaded) {
    return <BarLoader className="mb-4" width="100%" color="#36d7b7" />;
  }


  console.log(dataJobs);
  useEffect( () => {
    if(isLoaded)fnJobs();
  },[isLoaded , location , company_id , searchQuery])

  return <div className="gradient-title font-extrabold text-6xl sm:text-7xl text-center pb-8"> 
    <h1>
     Latest jobs
    </h1>

  {/* { add filter here} */}

  {loadingJobs && (
     <BarLoader className="mt-4" width="100%" color="#36d7b7" />
  )}
  </div>
}

export default JobListing;