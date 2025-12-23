import React, { useState, useEffect, useRef } from 'react';
import { Container, Box } from '@mui/material';
import Header from './components/Header';
import VideoInput from './components/VideoInput';
import TranscriptDisplay from './components/TranscriptDisplay';
import api from './services/api';

function App() {
    const [transcriptId, setTranscriptId] = useState<string | null>(null);
    const [transcript, setTranscript] = useState<string | null>(null);
    const [status, setStatus] = useState<'idle' | 'processing' | 'done'>('idle');
    const pollingRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (!transcriptId) return;
        setStatus('processing');
        setTranscript(null);
        // Poll for transcript status
        pollingRef.current = setInterval(async () => {
            try {
                const res = await api.get(`/api/transcript/${transcriptId}`);
                if (res.data.status === 'done') {
                    setTranscript(res.data.text);
                    setStatus('done');
                    if (pollingRef.current) clearInterval(pollingRef.current);
                }
            } catch (err) {
                // ignore
            }
        }, 1000);
        return () => {
            if (pollingRef.current) clearInterval(pollingRef.current);
        };
    }, [transcriptId]);

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
            <Header />
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <VideoInput onTranscribeStart={id => setTranscriptId(id)} />
                    <TranscriptDisplay status={status} transcript={transcript} />
                </Box>
            </Container>
        </Box>
    );
}

export default App; 