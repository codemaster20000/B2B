export type AuthContext = {
  userId: string | null;
  roles: string[];
};

export function requireAuth(context: AuthContext): asserts context is AuthContext & { userId: string } {
  if (!context.userId) {
    throw new Error("Unauthorized");
  }
}
