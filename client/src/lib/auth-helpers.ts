import { forbidden, unauthorized } from "next/navigation";
import { getServerSession } from "./get-session";

// Role constants
export const ROLES = {
  ADMIN: "ADMIN",
  INSTRUCTOR: "INSTRUCTOR",
  STUDENT: "STUDENT",
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];

// Require authentication
export async function requireAuth() {
  const session = await getServerSession();

  if (!session?.user) {
    unauthorized();
  }

  return session.user;
}

// Require specific role(s)
export async function requireRole(allowedRoles: UserRole[]) {
  const user = await requireAuth();

  const userRole = (user.role || ROLES.STUDENT) as UserRole;

  if (!allowedRoles.includes(userRole)) {
    forbidden();
  }

  return user;
}

// Require admin role
export async function requireAdmin() {
  return requireRole([ROLES.ADMIN]);
}

// Require instructor or admin role
export async function requireInstructor() {
  return requireRole([ROLES.ADMIN, ROLES.INSTRUCTOR]);
}

// Require any authenticated user (student, instructor, or admin)
export async function requireStudent() {
  return requireRole([ROLES.ADMIN, ROLES.INSTRUCTOR, ROLES.STUDENT]);
}

// Check if user has a specific role 
export async function hasRole(role: UserRole): Promise<boolean> {
  const session = await getServerSession();

  if (!session?.user) {
    return false;
  }

  const userRole = (session.user.role || ROLES.STUDENT) as UserRole;
  return userRole === role;
}

// Check if user has any of the specified roles
export async function hasAnyRole(roles: UserRole[]): Promise<boolean> {
  const session = await getServerSession();

  if (!session?.user) {
    return false;
  }

  const userRole = (session.user.role || ROLES.STUDENT) as UserRole;
  return roles.includes(userRole);
}

// Check if user is admin
export async function isAdmin(): Promise<boolean> {
  return hasRole(ROLES.ADMIN);
}

// Check if user is instructor (or admin)
export async function isInstructor(): Promise<boolean> {
  return hasAnyRole([ROLES.ADMIN, ROLES.INSTRUCTOR]);
}

// Get current user's role
export async function getCurrentRole(): Promise<UserRole | null> {
  const session = await getServerSession();

  if (!session?.user) {
    return null;
  }

  return (session.user.role || ROLES.STUDENT) as UserRole;
}

// Check if user owns a resource
export async function isResourceOwner(resourceOwnerId: string): Promise<boolean> {
  const session = await getServerSession();

  if (!session?.user) {
    return false;
  }

  return session.user.id === resourceOwnerId;
}

// Check if user can access a resource (owner or admin)
export async function canAccessResource(resourceOwnerId: string): Promise<boolean> {
  const session = await getServerSession();

  if (!session?.user) {
    return false;
  }

  const userRole = (session.user.role || ROLES.STUDENT) as UserRole;

  return session.user.id === resourceOwnerId || userRole === ROLES.ADMIN;
}

// Require resource ownership or admin role
export async function requireResourceAccess(resourceOwnerId: string) {
  const user = await requireAuth();

  const userRole = (user.role || ROLES.STUDENT) as UserRole;

  if (user.id !== resourceOwnerId && userRole !== ROLES.ADMIN) {
    forbidden();
  }

  return user;
}
