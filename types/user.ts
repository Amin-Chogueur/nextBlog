export type UserRole = "ADMIN" | "USER";
export type TUser = {
  _id: string;
  name?: string;
  email: string;
  role: UserRole;
  password?: string;
  createdAt: string;
  updatedAt: string;
};
