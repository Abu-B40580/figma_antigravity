import React from 'react';
import { Box, Container, Typography, Link } from '@mui/material';

const Footer = () => {
    return (
        <Box sx={{ bgcolor: '#8B4513', color: '#DEB887', py: 6, mt: 4 }}>
            <Container maxWidth="xl">
                {/* Main Footer Content - Flex Container */}
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', gap: 4 }}>

                    {/* Left Side: Contact Info */}
                    <Box sx={{ mb: { xs: 4, md: 0 } }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <span style={{ fontSize: '2rem', marginRight: '10px' }}>☁️</span>
                            <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#fff' }}>
                                農農自然
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ lineHeight: 1.8 }}>
                            電話：02-1234-5678<br />
                            地址：台北市信義區信義路五段7號<br />
                            Email: service@morningdew.com<br />
                            服務時間：週一至週五 09:00 - 18:00
                        </Typography>
                    </Box>

                    {/* Right Side: Links Group - Pushed to the right end */}
                    <Box sx={{ display: 'flex', gap: 8 }}> {/* Increased gap for better separation */}
                        <Box>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#fff' }}>
                                關於我們
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Link href="#" color="inherit" underline="hover">農場故事</Link>
                                <Link href="#" color="inherit" underline="hover">理念與堅持</Link>
                                <Link href="#" color="inherit" underline="hover">最新消息</Link>
                            </Box>
                        </Box>

                        <Box>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#fff' }}>
                                顧客服務
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Link href="#" color="inherit" underline="hover">常見問題</Link>
                                <Link href="#" color="inherit" underline="hover">運送政策</Link>
                                <Link href="#" color="inherit" underline="hover">退換貨須知</Link>
                                <Link href="#" color="inherit" underline="hover">隱私權政策</Link>
                            </Box>
                        </Box>
                    </Box>
                </Box>

                <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.2)', mt: 6, pt: 3, textAlign: 'center' }}>
                    <Typography variant="caption">
                        © 2024 Morning Dew Farm. All rights reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;
