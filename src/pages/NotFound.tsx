import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <FileQuestion className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h1 className="text-4xl font-bold text-foreground mb-2">404</h1>
        <p className="text-muted-foreground mb-6">The page you're looking for doesn't exist.</p>
        <Link to="/" className="px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm inline-block">
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
