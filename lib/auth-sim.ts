// lib/auth-sim.ts

export type UserRole = "Admin" | "Sales" | "Operations" | "Finance";

export interface SimUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

const DEFAULT_USERS: Record<UserRole, SimUser> = {
  Admin: {
    id: "u-admin",
    name: "Alex Rivers",
    email: "alex.rivers@novaera.sg",
    role: "Admin",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100"
  },
  Sales: {
    id: "u-sales",
    name: "Benjamin Scott",
    email: "ben.scott@novaera.sg",
    role: "Sales",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
  },
  Operations: {
    id: "u-ops",
    name: "Sara Tan",
    email: "sara.tan@novaera.sg",
    role: "Operations",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100"
  },
  Finance: {
    id: "u-finance",
    name: "Elise Chen",
    email: "elise.chen@novaera.sg",
    role: "Finance",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
  }
};

class AuthSimulator {
  private isBrowser: boolean;

  constructor() {
    this.isBrowser = typeof window !== "undefined";
  }

  // Returns true if Clerk is fully configured
  hasClerkKeys(): boolean {
    return !!(
      process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL
    );
  }

  // Gets the currently logged in simulation user
  getCurrentUser(): SimUser | null {
    if (!this.isBrowser) return DEFAULT_USERS.Admin; // Fallback during SSR

    const stored = localStorage.getItem("novaera_sim_user");
    if (!stored) {
      // Default to Admin simulation
      this.setUser("Admin");
      return DEFAULT_USERS.Admin;
    }
    try {
      return JSON.parse(stored);
    } catch {
      return DEFAULT_USERS.Admin;
    }
  }

  // Switches the current simulation role
  setUser(role: UserRole): SimUser {
    const user = DEFAULT_USERS[role];
    if (this.isBrowser) {
      localStorage.setItem("novaera_sim_user", JSON.stringify(user));
      window.dispatchEvent(new Event("auth_state_change"));
    }
    return user;
  }

  // Logs out
  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem("novaera_sim_user");
      window.dispatchEvent(new Event("auth_state_change"));
    }
  }
}

export const authSim = new AuthSimulator();
