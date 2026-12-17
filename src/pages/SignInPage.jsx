import { SignIn } from "@clerk/react";
import { useLocation } from "react-router-dom";

function SignInPage() {
 
  

  return (
    <div className="flex justify-center py-10">
      <SignIn
        forceRedirectUrl="/onboarding"
        signUpForceRedirectUrl="/onboarding"
      />
    </div>
  );
}

export default SignInPage;
