import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <ShieldAlert className="w-16 h-16 mx-auto text-destructive mb-4" />
        <h1 className="text-4xl font-bold text-foreground mb-2">403</h1>
        <p className="text-muted-foreground mb-6">You don't have permission to access this page.</p>
        <Link to="/" className="px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm inline-block">
          Go Home
        </Link>
      </div>
    </div>
  );
}
