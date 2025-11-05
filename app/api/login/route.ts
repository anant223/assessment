import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { users } from "@/app/lib/users";

const SECRET = process.env.JWT_SECRET || "fallback-secret";

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    // Find user
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Create JWT token
    const token = jwt.sign(
      { username: user.username, role: user.role },
      SECRET,
      { expiresIn: "1h" }
    );

    // Create response with token in cookie
    const res = NextResponse.json({
      success: true,
      role: user.role,
    });

    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 3600, // 1 hour
    });

    return res;
  } catch (error) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
