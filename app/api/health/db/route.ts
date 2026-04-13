import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Log environment
    const mongoUri = process.env.MONGODB_URI || "NOT SET"
    const isProduction = process.env.NODE_ENV === "production"
    
    return NextResponse.json({
      status: "diagnostic",
      nodeEnv: process.env.NODE_ENV,
      mongoUriExists: !!process.env.MONGODB_URI,
      mongoUriPreview: mongoUri.substring(0, 50) + "...",
      timestamp: new Date().toISOString(),
      message: "MongoDB connection diagnostic",
      steps: [
        "1. Check if MONGODB_URI is set in .env.local",
        "2. Check MongoDB Atlas Security → Network Access → IP Whitelist",
        "3. If using Atlas, you need to add your IP (or 0.0.0.0/0 for dev)",
        "4. Test connection string in MongoDB Compass",
        "5. Make sure cluster0 is running in Atlas dashboard"
      ],
      commonIssues: [
        "IP address not whitelisted in MongoDB Atlas",
        "Invalid username or password in connection string",
        "Cluster not running or deleted",
        "Firewall blocking outbound connections",
        "Connection string format incorrect"
      ],
      tryDocker: "docker run -d -p 27017:27017 --name mongodb mongo"
    })
  } catch (error) {
    return NextResponse.json({
      error: String(error),
      message: "Diagnostic endpoint"
    }, { status: 200 })
  }
}
