import React from 'react';
import { Box, Container, Typography, Avatar } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter'; // Using Twitter as Line/Social placeholder

const FarmerProfile = ({ name, role, avatar }) => (
    <Box sx={{
        display: 'flex',
        alignItems: 'center',
        bgcolor: '#fff',
        p: 2,
        borderRadius: '50px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
        minWidth: 250
    }}>
        <Avatar src={avatar} sx={{ width: 56, height: 56, mr: 2 }} />
        <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>{name}</Typography>
            <Typography variant="caption" color="text.secondary">{role}</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, color: '#7CA83D' }}>
            <FacebookIcon fontSize="small" />
            <InstagramIcon fontSize="small" />
            <TwitterIcon fontSize="small" />
        </Box>
    </Box>
);

const Farmers = () => {
    return (
        <Container maxWidth="xl" sx={{ py: 8 }}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                    <span style={{ color: '#556B2F' }}>🌿</span>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#556B2F' }}>
                        認識我們
                    </Typography>
                    <span style={{ color: '#556B2F' }}>🌿</span>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    聚集在地小農，堅持友善土地與食農教育，為您把關每一份食材
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 4 }}>
                <FarmerProfile name="Chen" role="有機小農" avatar="https://i.pravatar.cc/150?u=1" />
                <FarmerProfile name="Lin" role="果园主人" avatar="https://i.pravatar.cc/150?u=2" />
                <FarmerProfile name="Sandy" role="蔬菜職人" avatar="https://i.pravatar.cc/150?u=3" />
                <FarmerProfile name="Edward" role="養蜂人" avatar="https://i.pravatar.cc/150?u=4" />
            </Box>
        </Container>
    );
};

export default Farmers;
