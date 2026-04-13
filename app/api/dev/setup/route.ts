import { connectToDatabase } from "@/lib/db/mongodb"
import { User } from "@/lib/db/models/user"
import bcrypt from "bcryptjs"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    // Security check - only allow in development
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        { error: "Not available in production" },
        { status: 403 }
      )
    }

    await connectToDatabase()

    console.log("🚀 Setting up development environment...")

    // Create admin user
    const adminEmail = "admin@movesmart.com"
    const adminPassword = "admin123"

    let adminUser = await User.findOne({ email: adminEmail })
    if (adminUser) {
      console.log(`✅ Admin user already exists: ${adminEmail}`)
    } else {
      const hashedPassword = await bcrypt.hash(adminPassword, 10)
      adminUser = await User.create({
        email: adminEmail,
        password: hashedPassword,
        name: "Admin User",
        role: "admin",
        verificationStatus: "approved",
        verifiedAt: new Date(),
        stats: {
          totalShipments: 0,
          completedShipments: 0,
          cancelledShipments: 0,
          averageRating: 5,
          totalReviews: 0,
          responseRate: 100,
          responseTime: 0,
        },
      })
      console.log(`✅ Admin user created: ${adminEmail}`)
    }

    // Get all pending shipper/carrier users and verify them
    const pendingUsers = await User.find({
      verificationStatus: "pending",
      role: { $in: ["shipper", "carrier"] },
    })

    let verifiedCount = 0
    for (const user of pendingUsers) {
      await User.updateOne(
        { _id: user._id },
        {
          verificationStatus: "approved",
          verifiedAt: new Date(),
          verifiedBy: adminUser._id,
        }
      )
      console.log(`✅ Verified user: ${user.email}`)
      verifiedCount++
    }

    return NextResponse.json({
      success: true,
      message: `Setup complete! Verified ${verifiedCount} users.`,
      admin: {
        email: adminEmail,
        password: adminPassword,
      },
      verifiedUsers: verifiedCount,
    })
  } catch (error) {
    console.error("❌ Setup failed:", error)
    return NextResponse.json(
      { error: "Setup failed", details: String(error) },
      { status: 500 }
    )
  }
}
