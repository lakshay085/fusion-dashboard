/**
 * Seed script — Populates MongoDB (OSINT) and S3 (IMINT) with sample data
 * Run: node seed.js
 */
require('dotenv').config({ path: '../.env' });

const OSINT_DOCS = [
    {
        id: "osint_001",
        type: "OSINT",
        latitude: 28.6139,
        longitude: 77.2090,
        timestamp: "2026-04-18T10:30:00Z",
        source: "Social Media Monitoring",
        description: "Unusual social media activity detected near India Gate area. Multiple posts referencing large gathering."
    },
    {
        id: "osint_002",
        type: "OSINT",
        latitude: 28.5562,
        longitude: 77.1000,
        timestamp: "2026-04-18T08:15:00Z",
        source: "News Wire Feed",
        description: "Press reports indicate planned infrastructure development at IGI Airport peripheral zone."
    },
    {
        id: "osint_003",
        type: "OSINT",
        latitude: 19.0760,
        longitude: 72.8777,
        timestamp: "2026-04-17T22:45:00Z",
        source: "Maritime AIS Tracker",
        description: "Vessel AIS signal anomaly detected near Mumbai harbor. Ship ID does not match registered database."
    },
    {
        id: "osint_004",
        type: "OSINT",
        latitude: 26.9124,
        longitude: 75.7873,
        timestamp: "2026-04-18T06:00:00Z",
        source: "Open Data Portal",
        description: "Spike in utility consumption patterns near Jaipur industrial district. Possible new facility."
    },
    {
        id: "osint_005",
        type: "OSINT",
        latitude: 12.9716,
        longitude: 77.5946,
        timestamp: "2026-04-18T11:20:00Z",
        source: "Cyber Threat Feed",
        description: "Phishing campaign detected targeting defense sector emails originating from Bangalore relay nodes."
    },
    {
        id: "osint_006",
        type: "OSINT",
        latitude: 22.5726,
        longitude: 88.3639,
        timestamp: "2026-04-17T14:30:00Z",
        source: "Shipping Registry",
        description: "Cargo manifest discrepancy at Kolkata port. Declared weight does not match scanned container data."
    }
];

// Sample IMINT images to upload to S3 (we'll download and upload satellite-like images)
const IMINT_IMAGES = [
    { key: "imint/satellite_delhi_convoy.jpg", url: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=400&h=300&fit=crop" },
    { key: "imint/satellite_jammu_tower.jpg", url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop" },
    { key: "imint/satellite_hubli_excavation.jpg", url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=300&fit=crop" },
    { key: "imint/satellite_agra_camp.jpg", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop" },
    { key: "imint/satellite_coimbatore_airstrip.jpg", url: "https://images.unsplash.com/photo-1457364559154-aa2644600ebb?w=400&h=300&fit=crop" }
];

async function seedMongo() {
    console.log('\n📦 Seeding MongoDB Atlas...');
    if (!process.env.MONGO_URI) {
        console.log('   ⚠️  MONGO_URI not set, skipping.');
        return;
    }

    const { MongoClient } = require('mongodb');
    const client = new MongoClient(process.env.MONGO_URI);

    try {
        await client.connect();
        const dbName = process.env.MONGO_DB || 'intelligence';
        const collectionName = process.env.MONGO_COLLECTION || 'osint';
        const db = client.db(dbName);
        const collection = db.collection(collectionName);

        // Clear existing
        await collection.deleteMany({});
        console.log(`   🗑️  Cleared existing data from ${dbName}.${collectionName}`);

        // Insert
        const result = await collection.insertMany(OSINT_DOCS);
        console.log(`   ✅ Inserted ${result.insertedCount} OSINT documents into MongoDB`);
    } catch (err) {
        console.error('   ❌ MongoDB seed error:', err.message);
    } finally {
        await client.close();
    }
}

async function seedS3() {
    console.log('\n🪣 Seeding AWS S3...');
    if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
        console.log('   ⚠️  AWS credentials not set, skipping.');
        return;
    }

    const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
    const https = require('https');
    const http = require('http');

    const s3 = new S3Client({
        region: process.env.AWS_REGION || 'us-east-1',
        credentials: {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
        }
    });

    const bucket = process.env.AWS_S3_BUCKET;
    if (!bucket) {
        console.log('   ⚠️  AWS_S3_BUCKET not set, skipping.');
        return;
    }

    for (const img of IMINT_IMAGES) {
        try {
            // Download image
            const imageBuffer = await new Promise((resolve, reject) => {
                const protocol = img.url.startsWith('https') ? https : http;
                protocol.get(img.url, (res) => {
                    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                        // Follow redirect
                        protocol.get(res.headers.location, (res2) => {
                            const chunks = [];
                            res2.on('data', c => chunks.push(c));
                            res2.on('end', () => resolve(Buffer.concat(chunks)));
                            res2.on('error', reject);
                        }).on('error', reject);
                    } else {
                        const chunks = [];
                        res.on('data', c => chunks.push(c));
                        res.on('end', () => resolve(Buffer.concat(chunks)));
                        res.on('error', reject);
                    }
                }).on('error', reject);
            });

            // Upload to S3
            await s3.send(new PutObjectCommand({
                Bucket: bucket,
                Key: img.key,
                Body: imageBuffer,
                ContentType: 'image/jpeg'
            }));

            console.log(`   ✅ Uploaded ${img.key} (${(imageBuffer.length / 1024).toFixed(1)} KB)`);
        } catch (err) {
            console.error(`   ❌ Failed to upload ${img.key}:`, err.message);
        }
    }
}

async function main() {
    console.log('🚀 Intelligence Fusion Dashboard — Data Seeder');
    console.log('================================================');
    await seedMongo();
    await seedS3();
    console.log('\n✨ Seeding complete!');
    process.exit(0);
}

main();
