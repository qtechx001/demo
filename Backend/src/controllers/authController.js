import { authenticateUser, registerUser } from "../modules/authModule.js";

function isValidEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function register(request, response) {
  const { username, mobile_number, email, password } = request.body ?? {};
  if (
    typeof username !== "string" ||
    !username.trim() ||
    !isValidEmail(email) ||
    typeof password !== "string" ||
    password.length < 8 ||
    (mobile_number != null && typeof mobile_number !== "string")
  ) {
    response.status(400).json({
      message: "Provide a username, valid email, password of at least 8 characters, and an optional mobile number",
    });
    return;
  }

  const user = await registerUser({
    username: username.trim(),
    mobile_number: mobile_number?.trim() || null,
    email: email.trim().toLowerCase(),
    password,
  });
  response.status(201).json({ message: "Account created", user });
}

export async function login(request, response) {
  const { email, password } = request.body ?? {};
  if (!isValidEmail(email) || typeof password !== "string" || !password) {
    response.status(400).json({ message: "Provide a valid email and password" });
    return;
  }

  const user = await authenticateUser(email.trim().toLowerCase(), password);
  if (!user) {
    response.status(401).json({ message: "Invalid email or password" });
    return;
  }
  if (user.status !== "Active") {
    response.status(403).json({ message: "This account is inactive" });
    return;
  }
  response.json({ message: "Login successful", user });
}
