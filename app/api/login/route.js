export async function POST(req) {
  const { email, password } = await req.json();

  const isValid = email === "admin@gmail.com" && password === "12345";

  if (!isValid) {
    return Response.json(
      { success: false, message: "Email yoki parol noto'g'ri" },
      { status: 401 }
    );
  }

  return Response.json({
    success: true,
    message: "Xush kelibsiz!",
    user: { email },
  });
}