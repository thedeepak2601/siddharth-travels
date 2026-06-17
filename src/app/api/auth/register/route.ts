import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  password: z.string().min(8),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    // In production, use Prisma to save to database:
    // const existing = await prisma.user.findUnique({ where: { email: data.email } });
    // if (existing) return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    // const hashed = await bcrypt.hash(data.password, 12);
    // const user = await prisma.user.create({ data: { name: data.name, email: data.email, phone: data.phone, password: hashed } });

    await bcrypt.hash(data.password, 12);
    // Mock success response
    return NextResponse.json(
      { message: "Account created successfully", user: { name: data.name, email: data.email } },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
