import "dotenv/config";
import bcrypt from "bcryptjs";
import mysql from "mysql2/promise";

const users = [
  ["Faculty", "faculty@kare.edu", "Faculty@123"],
  ["Student Coordinator", "coordinator@kare.edu", "Coordinator@123"],
  ["Administrator", "admin@kare.edu", "Admin@123"],
  ["General User", "general@kare.edu", "General@123"],
];

const connection = await mysql.createConnection({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "kare_cse_social",
});

try {
  await connection.beginTransaction();
  const [departmentRows] = await connection.execute(
    "SELECT department_id FROM departments WHERE department_code = 'CSE' LIMIT 1",
  );

  if (!departmentRows.length) {
    throw new Error("CSE department is missing. Run database/schema.sql first.");
  }

  for (const [roleName, email, password] of users) {
    const [roleRows] = await connection.execute(
      "SELECT role_id FROM roles WHERE role_name = ? LIMIT 1",
      [roleName],
    );
    if (!roleRows.length) {
      throw new Error(`Role '${roleName}' is missing. Run database/schema.sql first.`);
    }

    const passwordHash = await bcrypt.hash(password, 10);
    await connection.execute(
      `INSERT INTO users
        (department_id, role_id, full_name, email, password_hash, status)
       VALUES (?, ?, ?, ?, ?, 'active')
       ON DUPLICATE KEY UPDATE
        full_name = VALUES(full_name),
        password_hash = VALUES(password_hash),
        status = 'active'`,
      [departmentRows[0].department_id, roleRows[0].role_id, roleName, email, passwordHash],
    );
  }

  await connection.commit();
  console.log("Demo accounts created successfully.");
  for (const [roleName, email, password] of users) {
    console.log(`${roleName}: ${email} / ${password}`);
  }
} catch (error) {
  await connection.rollback();
  throw error;
} finally {
  await connection.end();
}
