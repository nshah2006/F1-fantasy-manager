import express, { Request, Response } from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Multer setup for file uploads
const upload = multer({ dest: path.join(__dirname, '../uploads/') });

// In-memory transcript store
const transcripts: Record<string, { status: string; text?: string }> = {};

// Routes
app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Backend is running' });
});

// POST /api/transcribe: Accept file, url, or driveLink
app.post('/api/transcribe', upload.single('file'), (req: Request, res: Response) => {
    const { url, driveLink } = req.body;
    let inputType = 'unknown';
    if (req.file) inputType = 'file';
    else if (url) inputType = 'url';
    else if (driveLink) inputType = 'drive';

    // Generate a random transcript ID
    const transcriptId = Math.random().toString(36).substring(7);
    transcripts[transcriptId] = { status: 'processing' };

    // Simulate async processing (mock)
    setTimeout(() => {
        transcripts[transcriptId] = {
            status: 'done',
            text: `This is a mock transcript for input type: ${inputType}`,
        };
    }, 2000);

    res.json({ status: 'processing', transcriptId });
});

// GET /api/transcript/:id: Fetch transcript status/result
app.get('/api/transcript/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const transcript = transcripts[id];
    if (!transcript) {
        return res.status(404).json({ error: 'Transcript not found' });
    }
    res.json(transcript);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 