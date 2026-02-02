import React from 'react';
import { Box, Badge } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

const FloatingCart = () => {
    return (
        <Box
            sx={{
                position: 'fixed',
                bottom: 40,
                right: 40,
                zIndex: 1000,
                cursor: 'pointer',
                transition: 'all 0.3s ease-in-out',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 64, // Slightly larger than standard FAB
                height: 64,
                borderRadius: '50%',
                bgcolor: '#E3C565', // Default Gold
                boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                '&:hover': {
                    bgcolor: '#F3E5AB', // Lighter Gold on Hover
                    transform: 'scale(1.05)'
                }
            }}
        >
            <Badge
                badgeContent={2}
                sx={{
                    '& .MuiBadge-badge': {
                        bgcolor: '#7CA83D', // Green badge
                        color: '#fff',
                        fontWeight: 'bold',
                        fontSize: '0.8rem',
                        height: 22,
                        minWidth: 22
                    }
                }}
            >
                <ShoppingCartOutlinedIcon sx={{ color: '#fff', fontSize: '2rem' }} />
            </Badge>
        </Box>
    );
};

export default FloatingCart;
