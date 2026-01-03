import bcrypt from "bcryptjs";

export const adminUser = {
  username: "jojo",
  passwordHash: bcrypt.hashSync("Kunsang@09", 10)
};
