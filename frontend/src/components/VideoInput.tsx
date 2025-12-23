import React, { useState } from 'react';
import { Tabs, Tab, Box, Typography, Button, TextField } from '@mui/material';
import api from '../services/api';

interface VideoInputProps {
    onTranscribeStart: (transcriptId: string) => void;
}

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function TabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`video-input-tabpanel-${index}`}
            aria-labelledby={`video-input-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 3 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

const VideoInput: React.FC<VideoInputProps> = ({ onTranscribeStart }) => {
    const [value, setValue] = useState(0);
    const [file, setFile] = useState<File | null>(null);
    const [url, setUrl] = useState('');
    const [driveLink, setDriveLink] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleTranscribe = async () => {
        setLoading(true);
        try {
            let response;
            if (value === 0 && file) {
                // File upload
                const formData = new FormData();
                formData.append('file', file);
                response = await api.post('/api/transcribe', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            } else if (value === 1 && driveLink) {
                // Google Drive link
                response = await api.post('/api/transcribe', { driveLink });
            } else if (value === 2 && url) {
                // URL
                response = await api.post('/api/transcribe', { url });
            }
            if (response && response.data.transcriptId) {
                onTranscribeStart(response.data.transcriptId);
            }
        } catch (err) {
            alert('Failed to start transcription.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ width: '100%' }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={value} onChange={handleChange} aria-label="video input tabs">
                    <Tab label="Upload File" />
                    <Tab label="Google Drive" />
                    <Tab label="URL" />
                </Tabs>
            </Box>
            <TabPanel value={value} index={0}>
                <Button variant="contained" component="label">
                    Choose File
                    <input type="file" hidden onChange={handleFileChange} />
                </Button>
                {file && <Typography sx={{ ml: 2 }}>{file.name}</Typography>}
            </TabPanel>
            <TabPanel value={value} index={1}>
                <TextField
                    label="Google Drive Link"
                    value={driveLink}
                    onChange={e => setDriveLink(e.target.value)}
                    fullWidth
                />
            </TabPanel>
            <TabPanel value={value} index={2}>
                <TextField
                    label="Video URL (YouTube/Vimeo)"
                    value={url}
                    onChange={e => setUrl(e.target.value)}
                    fullWidth
                />
            </TabPanel>
            <Box sx={{ mt: 2 }}>
                <Button
                    variant="contained"
                    onClick={handleTranscribe}
                    disabled={loading || (value === 0 && !file) || (value === 1 && !driveLink) || (value === 2 && !url)}
                >
                    {loading ? 'Processing...' : 'Transcribe'}
                </Button>
            </Box>
        </Box>
    );
};

export default VideoInput; 