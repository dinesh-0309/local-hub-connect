import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Wrench, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

const roles = [
  { value: "customer", label: "Customer", desc: "Book services for your home" },
  { value: "provider", label: "Service Provider", desc: "Offer your professional services" },
];

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) { toast.error("Please fill in all fields"); return; }
    toast.success("Account created successfully!");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-border bg-card shadow-card">
        <CardContent className="p-8">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary">
              <Wrench className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">ServiBook</span>
          </div>
          <h1 className="text-xl font-bold text-foreground text-center">Create an account</h1>
          <p className="mt-1 text-sm text-muted-foreground text-center mb-6">Join ServiBook today</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>I am a</Label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {roles.map((r) => (
                  <button type="button" key={r.value} onClick={() => setRole(r.value)}
                    className={`rounded-lg border p-3 text-left transition-colors ${role === r.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                    <span className={`text-sm font-medium ${role === r.value ? "text-primary" : "text-foreground"}`}>{r.label}</span>
                    <p className="text-xs text-muted-foreground mt-0.5">{r.desc}</p>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label htmlFor="rname">Full Name</Label>
              <Input id="rname" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="remail">Email</Label>
              <Input id="remail" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="rpassword">Password</Label>
              <div className="relative mt-1.5">
                <Input id="rpassword" type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <Button type="submit" className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-button">
              Create Account
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterPage;
