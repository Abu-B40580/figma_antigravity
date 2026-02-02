import React, { useState, useEffect } from 'react';
import { Modal, Box, Typography, Button, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const PopupModal = () => {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        // Open the modal automatically when component mounts (page load)
        // Adding a small delay for better UX
        const timer = setTimeout(() => {
            setOpen(true);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => setOpen(false);

    return (
        <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="promo-modal-title"
            aria-describedby="promo-modal-description"
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <Box
                sx={{
                    position: 'relative',
                    width: '90%',
                    maxWidth: 500,
                    height: 'auto',
                    aspectRatio: '1/1', // Keep it square-ish like the image
                    backgroundImage: 'url("https://images.unsplash.com/photo-1595123550441-d377e017de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")', // Peach image placeholder
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: '16px',
                    boxShadow: 24,
                    outline: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    p: 4,
                    color: '#fff'
                }}
            >
                {/* Dark overlay to make text readable */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        borderRadius: '16px',
                        bgcolor: 'rgba(0,0,0,0.3)'
                    }}
                />

                {/* Close Button Top Right (Outside or Inside) */}
                <Box sx={{ position: 'absolute', top: 16, right: 16, zIndex: 2, display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={handleClose}>
                    <CloseIcon sx={{ color: '#fff', fontSize: 20 }} />
                    <Typography variant="caption" sx={{ color: '#fff', ml: 0.5 }}>Close</Typography>
                </Box>

                {/* Content */}
                <Box sx={{ position: 'relative', zIndex: 1, width: '100%' }}>

                    <Box sx={{
                        display: 'inline-block',
                        bgcolor: '#D32F2F',
                        color: '#fff',
                        px: 1.5,
                        py: 0.5,
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        mb: 2
                    }}>
                        限時優惠 ♥ 愛心加倍
                    </Box>

                    <Typography variant="h6" sx={{ mb: 1, textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                        支持偏鄉小農，傳遞愛與新鮮
                    </Typography>

                    <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1, textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                        購買指定產品<br />
                        享限時 <span style={{ fontSize: '1.2em', color: '#FFD700' }}>9折</span> 優惠
                    </Typography>

                    <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.5)', borderBottom: '1px solid rgba(255,255,255,0.5)', py: 1, mb: 3, maxWidth: '80%', mx: 'auto' }}>
                        <Typography variant="body2" sx={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                            邀請您將每一次消費轉化為對農民的支持，<br />美味又有愛，錯過不再！
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        endIcon={<Box component="span" sx={{ fontSize: '1.2em' }}>👉</Box>} // Hand icon
                        sx={{
                            bgcolor: '#FFA07A', // Salmon/Peach color
                            color: '#fff',
                            borderRadius: '50px',
                            px: 4,
                            py: 1,
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            '&:hover': { bgcolor: '#FF8C69' }
                        }}
                    >
                        前往選購
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};

export default PopupModal;
