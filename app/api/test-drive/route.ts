import { NextResponse } from "next/server";
import { z } from "zod";
import fs from "fs";
import path from "path";

// Define schema validation for Test Drive form submission
const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  phone: z.string().min(6, "Phone number is too short"),
  location: z.string().min(1, "Preferred location is required"),
  model: z.string().min(1, "Preferred model is required"),
  date: z.string().optional(),
  notes: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must accept the privacy policy to proceed",
  }),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = bookingSchema.parse(body);
    
    // Simulate server side processing (1.5 seconds delay for premium experience)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Persist booking local JSON database
    const dirPath = path.join(process.cwd(), "data");
    const filePath = path.join(dirPath, "bookings.json");
    
    // Ensure directory exists
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    
    let bookings = [];
    if (fs.existsSync(filePath)) {
      try {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        bookings = JSON.parse(fileContent);
      } catch (err) {
        console.error("Error reading existing bookings:", err);
      }
    }
    
    const newBooking = {
      id: `booking_${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...validatedData,
    };
    
    bookings.push(newBooking);
    fs.writeFileSync(filePath, JSON.stringify(bookings, null, 2), "utf-8");
    
    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: "Thank you. Our private client team will contact you within 24 hours to schedule your exclusive AETHER experience.",
        bookingId: newBooking.id,
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          errors: error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }
    
    console.error("Test Drive booking endpoint error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An internal server error occurred. Please try again or contact support.",
      },
      { status: 500 }
    );
  }
}
