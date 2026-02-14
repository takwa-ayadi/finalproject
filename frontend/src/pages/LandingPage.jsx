import { Link } from "react-router";

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-5xl font-bold text-primary font-mono tracking-tight mb-4">
        ThinkBoard
      </h1>
      <p className="text-lg text-base-content/80 mb-8 text-center max-w-md">
        Your personal notes app. Sign in to create and manage your notes.
      </p>
      <div className="flex gap-4">
        <Link to="/login" className="btn btn-primary">
          Login
        </Link>
        <Link to="/signup" className="btn btn-outline btn-primary">
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
