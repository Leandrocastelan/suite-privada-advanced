import { Worker, Queue } from 'bullmq';
import sharp from 'sharp';
import { extname } from 'path';
import { createHash } from 'crypto';

const connection = { host: process.env.REDIS_HOST || 'localhost', port: Number(process.env.REDIS_PORT || 6379) };
const queueName = 'media-process';

const worker = new Worker(queueName, async job => {
  const { key } = job.data;
  // Aqui você baixaria do S3, geraria thumb e watermark, submeteria fingerprint.
  // Para demo, apenas loga:
  console.log('Processando mídia', key);
}, { connection });

console.log('Worker iniciado');
