export function requireRole(userRoles: string[], requiredRole: string) {
  if (!userRoles.includes(requiredRole)) {
    throw new Error("Forbidden");
  }
}
