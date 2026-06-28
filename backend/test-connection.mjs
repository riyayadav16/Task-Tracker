import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: new URL(".env", import.meta.url).pathname });

console.log("1. MONGO_URI:", process.env.MONGO_URI);
console.log("2. Node version:", process.version);
console.log("3. Mongoose version:", mongoose.version);

// Test 1: Direct connection without SRV (strip +srv and use direct hosts)
async function testDirectConnection() {
  console.log("\n--- TEST 1: Direct connection (non-SRV) ---");
  try {
    const conn = await mongoose.connect("mongodb://riyastdnewcom_db_user:OP3TlFnxxgXr1pmh@ac-yq1zfgp-shard-00-00.nu4cnzm.mongodb.net:27017,ac-yq1zfgp-shard-00-01.nu4cnzm.mongodb.net:27017,ac-yq1zfgp-shard-00-02.nu4cnzm.mongodb.net:27017/task-tracker?ssl=true&replicaSet=atlas-xxxxxx-shard-0&authSource=admin&retryWrites=true&w=majority", {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("SUCCESS: Direct connection works");
    console.log("Connected to:", conn.connection.host);
    await mongoose.disconnect();
  } catch (error) {
    console.log("FAILED:", error.message);
    console.log("Error code:", error.code);
    console.log("Error name:", error.name);
  }
}

// Test 2: SRV connection (original)
async function testSRVConnection() {
  console.log("\n--- TEST 2: SRV connection (original) ---");
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("SUCCESS: SRV connection works");
    await mongoose.disconnect();
  } catch (error) {
    console.log("FAILED:", error.message);
    console.log("Error code:", error.code);
    console.log("Error name:", error.name);
  }
}

// Test 3: DNS resolution check
async function testDNSResolution() {
  console.log("\n--- TEST 3: DNS resolution check ---");
  try {
    const dns = await import("dns");
    const resolved = dns.resolveSrv ? await dns.promises.resolveSrv("_mongodb._tcp.cluster0.nu4cnzm.mongodb.net") : "dns.resolveSrv not available";
    console.log("SRV records:", resolved);
  } catch (error) {
    console.log("DNS resolution failed:", error.message);
  }
}

// Test 4: Check what happens during connect
async function testWithDetailedLogging() {
  console.log("\n--- TEST 4: Detailed connection attempt ---");
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
    console.log("SUCCESS");
    await mongoose.disconnect();
  } catch (error) {
    console.log("\nFull error object:");
    console.log("  name:", error.name);
    console.log("  message:", error.message);
    console.log("  code:", error.code);
    console.log("  codeName:", error.codeName);
    console.log("  cause:", error.cause?.message || "none");
    
    if (error.cause) {
      console.log("\nCause details:");
      console.log("  cause.name:", error.cause.name);
      console.log("  cause.message:", error.cause.message);
      console.log("  cause.code:", error.cause.code);
    }
  }
}

const runTests = async () => {
  await testDNSResolution();
  await testDirectConnection();
  await testSRVConnection();
  await testWithDetailedLogging();
};

runTests().catch(console.error);
