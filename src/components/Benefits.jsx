import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';

const BenefitItem = ({ icon, title, description, color }) => (
    <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        width: 140,
        height: 140,
        borderRadius: '50%',
        bgcolor: color, // circle color
        border: '3px solid rgba(255,255,255,0.5)',
        color: '#fff',
        mx: 'auto'
    }}>
        {icon}
        <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 0.5 }}>{title}</Typography>
        <Typography variant="caption" sx={{ fontSize: '0.7rem', opacity: 0.9 }}>{description}</Typography>
    </Box>
);

const Benefits = () => {
    return (
        <Box sx={{
            position: 'relative',
            py: 10,
            backgroundImage: 'url("https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80")', // Vegetables basket image
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed', // Parallax effect
            color: '#fff'
        }}>
            <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', bgcolor: 'rgba(0,0,0,0.5)' }} />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ textAlign: 'center', mb: 6 }}>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
                        享受餐桌上的幸福時光
                    </Typography>
                    <Typography variant="body1">
                        用自然、可持續的方式生活
                    </Typography>
                </Box>

                <Grid container spacing={4} sx={{ justifyContent: 'center' }}>
                    <Grid item xs={6} sm={3}>
                        <BenefitItem
                            icon={<VerifiedUserOutlinedIcon fontSize="large" />}
                            title="安心"
                            description="SGS驗證"
                            color="#7CA83D" // Green
                        />
                    </Grid>
                    <Grid item xs={6} sm={3}>
                        <BenefitItem
                            icon={<SpaOutlinedIcon fontSize="large" />}
                            title="質感"
                            description="嚴選好物"
                            color="#DAA520" // Gold
                        />
                    </Grid>
                    <Grid item xs={6} sm={3}>
                        <BenefitItem
                            icon={<LocalShippingOutlinedIcon fontSize="large" />}
                            title="方便"
                            description="產地直送"
                            color="#8B4513" // Brownish
                        />
                    </Grid>
                    <Grid item xs={6} sm={3}>
                        <BenefitItem
                            icon={<FavoriteBorderOutlinedIcon fontSize="large" />}
                            title="心意"
                            description="用心的服務"
                            color="#F5F5DC" // Beige? - Adjusting to fit design text color might need change
                        />
                        {/* Note: The last item in design is white circle with dark text. Adjusting inline styles for this one */}
                    </Grid>
                </Grid>
            </Container>

            {/* Override style for the last item since it's light colored in design */}
            <style>
                {`
                .benefit-light {
                    background-color: #FFF8E7 !important;
                    color: #8B4513 !important;
                }
            `}
            </style>
        </Box>
    );
};

export default Benefits;
