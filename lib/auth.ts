// Authentication utilities for the marketplace platform

export type UserRole = "client" | "worker" | "admin"

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  role: UserRole
  createdAt: Date
}

// Mock user storage (in production, use a real database)
const users: User[] = []

export function login(email: string, password: string, role?: UserRole): User | null {
  // Check admin login
  const ADMIN_EMAIL = "hamzazekhnini4@gmail.com"
  const ADMIN_PASSWORD = "Hamza-Ze0102"

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const adminUser: User = {
      id: "admin-001",
      email: ADMIN_EMAIL,
      name: "Admin",
      role: "admin",
      createdAt: new Date(),
    }
    if (typeof window !== "undefined") {
      localStorage.setItem("currentUser", JSON.stringify(adminUser))
    }
    return adminUser
  }

  // Check regular user login
  const user = users.find((u) => u.email === email && u.role === role)
  if (user && typeof window !== "undefined") {
    localStorage.setItem("currentUser", JSON.stringify(user))
  }
  return user || null
}

export function register(email: string, name: string, role: UserRole): User {
  const newUser: User = {
    id: `${role}-${Date.now()}`,
    email,
    name,
    role,
    createdAt: new Date(),
  }
  users.push(newUser)
  if (typeof window !== "undefined") {
    localStorage.setItem("currentUser", JSON.stringify(newUser))
  }
  return newUser
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const userStr = localStorage.getItem("currentUser")
  return userStr ? JSON.parse(userStr) : null
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("currentUser")
  }
}

export function getAllUsers(): User[] {
  return users
}

export function deleteUser(userId: string): boolean {
  const index = users.findIndex((u) => u.id === userId)
  if (index !== -1) {
    users.splice(index, 1)
    return true
  }
  return false
}

export function updateUser(userId: string, updates: Partial<User>): User | null {
  const index = users.findIndex((u) => u.id === userId)
  if (index !== -1) {
    users[index] = { ...users[index], ...updates }
    return users[index]
  }
  return null
}

export function getUser(userId: string): User | null {
  return users.find((u) => u.id === userId) || null
}
