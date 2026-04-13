import { connectToDatabase } from "@/lib/db/mongodb"
import { User } from "@/lib/db/models/user"
import bcrypt from "bcryptjs"

async function setupDev() {
  try {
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
      console.log(`   Password: ${adminPassword}`)
    }

    // Get all pending shipper users and verify them
    const pendingUsers = await User.find({
      verificationStatus: "pending",
      role: { $in: ["shipper", "carrier"] },
    })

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
    }

    console.log("\n✨ Development setup complete!")
    console.log("\n📝 Admin Account Credentials:")
    console.log(`   Email: ${adminEmail}`)
    console.log(`   Password: ${adminPassword}`)

    process.exit(0)
  } catch (error) {
    console.error("❌ Setup failed:", error)
    process.exit(1)
  }
}

setupDev()
