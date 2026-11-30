import pool from "#config/db.js";

export const findUserByEmail = async (email) => {
  const [users] = await pool.query(
    `
      SELECT * FROM users WHERE email = ? LIMIT 1
    `,
    [email],
  );

  return users[0] || null;
};

export const findUserById = async (id) => {
  const [result] = await pool.execute(
    `
      SELECT id, display_name, email, role, created_at FROM users WHERE id = ?
    `,
    [id],
  );

  return result[0] || null;
};

export const createUser = async ({ display_name, email, password }) => {
  const [user] = await pool.execute(
    `
      INSERT INTO users (display_name, email, password, role)
      VALUES (?, ?, ?, 'user')
    `,
    [display_name, email, password],
  );

  return user.insertId;
};
