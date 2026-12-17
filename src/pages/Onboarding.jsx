import { useEffect, useState } from "react";
import { BarLoader } from "react-spinners";
import { useUser , useAuth } from "@clerk/react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";


function Onboarding() {
  const { user, isLoaded } = useUser();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedRole, setSavedRole] = useState("");
  const { getToken } = useAuth();


  const SUPABASE_FUNCTION_URL = "https://pfoqhgipoiuqavyjbnbm.supabase.co/functions/v1/assign-role"

 async function handleRoleSelection(role) {
  if (!user) {
    setError("You must be signed in.");
    return;
  }

  setIsSaving(true);
  setError("");

  try {
    const token = await getToken();

    const response = await fetch(SUPABASE_FUNCTION_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ role }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to save role.");
    }

    await user.reload();

    navigate(role === "recruiter" ? "/post-job" : "/jobs");
  } catch (error) {
    setError(error.message || "Something went wrong.");
  } finally {
    setIsSaving(false);
  }
}

useEffect(() => {
  const role = user?.publicMetadata?.role;
  if (role) {
    navigate(role === "recruiter" ? "/post-job" : "/jobs");
  }
}, [user, navigate]);

  

  if (!isLoaded) {
    return <BarLoader className="mb-4" width="100%" color="#36d7b7" />;
  }

  return (
    <div className="flex flex-col items-center justify-center mt-40">
      <h2 className="gradient-title font-extrabold text-7xl sm:text-8xl tracking-tighter">
        I am a...
      </h2>
      <div className="mt-16 grid grid-cols-2 gap-4 w-full md:px-40">
        <Button
          variant="blue"
          className="h-36 text-2xl"
          disabled={isSaving}
          onClick={() => handleRoleSelection("candidate")}
        >
          Candidate
        </Button>
        <Button
          variant="destructive"
          className="h-36 text-2xl"
          disabled={isSaving}
          onClick={() => handleRoleSelection("recruiter")}
        >
          Recruiter
        </Button>
      </div>
      {isSaving && <p className="mt-4" role="status">Saving your role...</p>}
      {savedRole && (
        <p className="mt-4" role="status">
          Your role was saved as {savedRole}.
        </p>
      )}
      {error && <p className="mt-4 text-red-500" role="alert">{error}</p>}
    </div>
  );
}

export default Onboarding;