import fs from 'fs';
import path from 'path';

const UPLOAD_ROOT = path.join(process.cwd(), 'public', 'uploads');

export async function saveFile(file: File, folder: 'rfq' | 'shipment' | 'documents' = 'documents'): Promise<string> {
  const targetDir = path.join(UPLOAD_ROOT, folder);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const filePrefix = Math.random().toString(36).substring(2, 10);
  const safeFilename = `${filePrefix}_${file.name.replace(/[^a-zA-Z0-9.\-]/g, '_')}`;
  const filePath = path.join(targetDir, safeFilename);

  fs.writeFileSync(filePath, buffer);

  // Return the relative URL used by the client
  return `/uploads/${folder}/${safeFilename}`;
}
