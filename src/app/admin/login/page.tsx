"use client";

import { login } from "@/app/actions/auth";
import { useFormState, useFormStatus } from "react-dom";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button 
      type="submit" 
      disabled={pending}
      className={`mt-6 bg-primary text-primary-foreground font-black uppercase tracking-widest py-4 rounded-xl hover:bg-primary/90 transition-all w-full shadow-lg shadow-primary/20 ${pending ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {pending ? 'Authenticating...' : 'Authenticate'}
    </button>
  );
}

export default function AdminLogin() {
  const [state, formAction] = useFormState(login, null);

  return (
    <div className="flex-1 w-full bg-background flex flex-col items-center justify-center min-vh-screen min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <GridPattern
          width={40}
          height={40}
          x={-1}
          y={-1}
          strokeDasharray={"4 2"}
          className={cn(
             "fill-primary/5 stroke-primary/10 [mask-image:radial-gradient(400px_circle_at_center,white,transparent)]",
          )}
        />
      </div>

      <div className="w-full max-w-md p-10 bg-card border border-border rounded-2xl relative z-20 shadow-2xl shadow-primary/5 backdrop-blur-sm">
        <div className="flex flex-col items-center mb-10 text-center gap-2">
          <h1 className="text-4xl font-serif font-black text-foreground tracking-widest uppercase">KAWANAWA</h1>
          <p className="text-primary text-[10px] font-bold uppercase tracking-[0.4em]">Administrative Portal</p>
        </div>
        
        {state?.error && (
          <div className="bg-destructive/10 border border-destructive/50 text-destructive p-4 rounded-xl mb-8 text-sm text-center font-bold">
            {state.error}
          </div>
        )}

        <form action={formAction} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-muted-foreground text-[10px] font-black tracking-widest uppercase">Registry ID</label>
            <input 
              name="username" 
              type="text" 
              required
              placeholder="Username"
              className="bg-muted/30 border border-border rounded-xl px-5 py-4 text-foreground focus:outline-none focus:border-primary transition-all placeholder:text-muted-foreground/30 font-mono"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-muted-foreground text-[10px] font-black tracking-widest uppercase">Access Key</label>
            <input 
              name="password" 
              type="password" 
              required
              placeholder="••••••••"
              className="bg-muted/30 border border-border rounded-xl px-5 py-4 text-foreground focus:outline-none focus:border-primary transition-all placeholder:text-muted-foreground/30 font-mono"
            />
          </div>
          <SubmitButton />
        </form>
      </div>

      {/* Decorative Brand Text */}
      <div className="absolute bottom-10 left-0 right-0 text-center pointer-events-none opacity-5">
        <span className="text-9xl font-serif font-black tracking-[0.5em] text-foreground select-none">KAWANAWA</span>
      </div>
    </div>
  );
}
