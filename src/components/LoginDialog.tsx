import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const LoginDialog = () => {
  const [isGuest, setIsGuest] = useState(false);

  const handleGuestLogin = () => {
    setIsGuest(true);
    toast.success("Welcome! You're browsing as a guest.");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Login functionality will be added soon!");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <User className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Welcome to GreenLife</DialogTitle>
          <DialogDescription>
            Sign in to your account or continue as a guest
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="your@email.com" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" />
          </div>

          <div className="flex flex-col gap-3">
            <Button type="submit" className="w-full">
              Sign In
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              onClick={handleGuestLogin}
            >
              Continue as Guest
            </Button>
          </div>
        </form>

        <div className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <button className="text-primary hover:underline">Sign up</button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LoginDialog;
