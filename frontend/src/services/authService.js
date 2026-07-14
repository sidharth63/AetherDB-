const DEMO_USER = {
  email: "admin@aetherdb.ai",
  password: "AetherDB@2026",
  username: "Admin",
};

export async function login(email, password) {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  if (
    email === DEMO_USER.email &&
    password === DEMO_USER.password
  ) {
    return {
      success: true,
      token: "demo-jwt-token",
      expiry: Date.now() + 1000 * 60 * 60 * 24,
      user: {
        username: DEMO_USER.username,
        email: DEMO_USER.email,
      },
    };
  }

  throw new Error("Invalid email or password");
}