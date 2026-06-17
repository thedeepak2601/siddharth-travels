import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = schema.parse(body);

    // In production, use Prisma:
    // const user = await prisma.user.findUnique({ where: { email } });
    // if (!user || !user.password) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    // const valid = await bcrypt.compare(password, user.password);
    // if (!valid) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

    // Mock: demo@test.com / password123
    if (email !== "demo@test.com") {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    return NextResponse.json({
      message: "Login successful",
      user: { id: "demo-user", name: "Demo User", email },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
