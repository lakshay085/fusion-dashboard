const express = require('express');
const router = express.Router();

let mongoClient = null;

async function getMongoClient() {
    if (!process.env.MONGO_URI) return null;
    if (mongoClient) return mongoClient;

    try {
        const { MongoClient } = require('mongodb');
        mongoClient = new MongoClient(process.env.MONGO_URI);
        await mongoClient.connect();
        console.log('✅ Connected to MongoDB Atlas');
        return mongoClient;
    } catch (err) {
        console.error('❌ MongoDB connection failed:', err.message);
        return null;
    }
}

// GET /api/osint — Fetch all OSINT data from MongoDB
router.get('/', async (req, res) => {
    try {
        const client = await getMongoClient();
        if (!client) {
            return res.json([]);
        }

        const dbName = process.env.MONGO_DB || 'intelligence';
        const collectionName = process.env.MONGO_COLLECTION || 'osint';
        const db = client.db(dbName);
        const collection = db.collection(collectionName);

        const data = await collection.find({}).limit(500).toArray();

        // Normalize to our schema
        const nodes = data.map(doc => ({
            id: doc._id?.toString() || doc.id || `osint_mongo_${Math.random().toString(36).slice(2)}`,
            type: 'OSINT',
            latitude: parseFloat(doc.latitude || doc.lat || 0),
            longitude: parseFloat(doc.longitude || doc.lng || doc.lon || 0),
            timestamp: doc.timestamp || doc.date || new Date().toISOString(),
            source: doc.source || 'MongoDB Atlas',
            description: doc.description || doc.desc || doc.notes || 'OSINT data from MongoDB',
            image_url: doc.image_url || doc.imageUrl || null
        })).filter(n => n.latitude !== 0 && n.longitude !== 0);

        res.json(nodes);
    } catch (err) {
        console.error('OSINT fetch error:', err);
        res.status(500).json({ error: 'Failed to fetch OSINT data' });
    }
});

module.exports = router;
