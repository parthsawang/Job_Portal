
import { Link } from "react-router-dom";
import { Show, UserButton } from "@clerk/react";
import { Heart, PenBox, BriefcaseBusiness } from "lucide-react";
import { Button } from "../components/ui/button";

function Header() {
  return (
    <>
      <nav className="py-4 flex justify-between items-center">
        <Link to="/">
          <img src="/logo.png" alt="logo" className="h-20" />
        </Link>

        <div className="flex gap-8">
          <Show when="signed-out">
            <Button asChild variant="outline">
              <Link to="/sign-in">Login</Link>
            </Button>
          </Show>

          <Show when="signed-in">
            <Link to="/post-job">
              <Button variant="destructive" className="rounded-full">
                <PenBox size={20} className="mr-2" />
                Post a Job
              </Button>
            </Link>

            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-15 h-15",
                },
              }}
            >
              <UserButton.MenuItems>
                <UserButton.Link
                  label="My Jobs"
                  labelIcon={<BriefcaseBusiness size={15} />}
                  href="/my-jobs"
                />

                <UserButton.Link
                  label="Saved Jobs"
                  labelIcon={<Heart size={15} />}
                  href="/saved-jobs"
                />
              </UserButton.MenuItems>
            </UserButton>
          </Show>
        </div>
      </nav>
    </>
  );
}

export default Header;
