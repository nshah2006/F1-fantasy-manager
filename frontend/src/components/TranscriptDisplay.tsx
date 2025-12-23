import React from 'react';
import { Paper, Typography, Box, CircularProgress } from '@mui/material';

interface TranscriptDisplayProps {
    status: 'idle' | 'processing' | 'done';
    transcript: string | null;
}

const TranscriptDisplay: React.FC<TranscriptDisplayProps> = ({ status, transcript }) => {
    return (
        <Paper elevation={3} sx={{ p: 3, minHeight: 200 }}>
            <Typography variant="h6" gutterBottom>
                Transcript
            </Typography>
            <Box sx={{ mt: 2 }}>
                {status === 'idle' && (
                    <Typography variant="body1" color="text.secondary">
                        Your transcript will appear here...
                    </Typography>
                )}
                {status === 'processing' && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <CircularProgress size={24} />
                        <Typography variant="body1" color="text.secondary">
                            Processing transcript...
                        </Typography>
                    </Box>
                )}
                {status === 'done' && transcript && (
                    <Typography variant="body1">{transcript}</Typography>
                )}
            </Box>
        </Paper>
    );
};

export default TranscriptDisplay; 