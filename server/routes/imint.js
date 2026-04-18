const express = require('express');
const router = express.Router();

let s3Client = null;

function getS3Client() {
    if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) return null;
    if (s3Client) return s3Client;

    try {
        const { S3Client } = require('@aws-sdk/client-s3');
        s3Client = new S3Client({
            region: process.env.AWS_REGION || 'us-east-1',
            credentials: {
                accessKeyId: process.env.AWS_ACCESS_KEY_ID,
                secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
            }
        });
        console.log('✅ AWS S3 client initialized');
        return s3Client;
    } catch (err) {
        console.error('❌ S3 client init failed:', err.message);
        return null;
    }
}

// GET /api/imint — List IMINT images from S3 bucket
router.get('/', async (req, res) => {
    try {
        const client = getS3Client();
        if (!client) {
            return res.json([]);
        }

        const { ListObjectsV2Command } = require('@aws-sdk/client-s3');
        const bucketName = process.env.AWS_S3_BUCKET || 'intelligence-imint';
        const prefix = process.env.AWS_S3_PREFIX || 'imint/';

        const command = new ListObjectsV2Command({
            Bucket: bucketName,
            Prefix: prefix,
            MaxKeys: 100
        });

        const response = await client.send(command);
        const objects = response.Contents || [];

        const nodes = objects
            .filter(obj => /\.(jpg|jpeg|png)$/i.test(obj.Key))
            .map((obj, i) => {
                const filename = obj.Key.split('/').pop();
                return {
                    id: `imint_s3_${i}_${filename.replace(/\.[^.]+$/, '')}`,
                    type: 'IMINT',
                    latitude: 28.6139 + (Math.random() - 0.5) * 4,
                    longitude: 77.2090 + (Math.random() - 0.5) * 4,
                    timestamp: obj.LastModified?.toISOString() || new Date().toISOString(),
                    source: `S3: ${bucketName}`,
                    description: `Satellite imagery — ${filename}`,
                    image_url: `https://${bucketName}.s3.${process.env.AWS_REGION || 'us-east-1'}.amazonaws.com/${obj.Key}`
                };
            });

        res.json(nodes);
    } catch (err) {
        console.error('IMINT fetch error:', err);
        res.status(500).json({ error: 'Failed to fetch IMINT data' });
    }
});

module.exports = router;
