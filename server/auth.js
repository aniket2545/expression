import bcrypt from "bcryptjs";

export const adminUser = {
  username: "Admin",
  passwordHash: bcrypt.hashSync("Kunsang@09", 10)
};
