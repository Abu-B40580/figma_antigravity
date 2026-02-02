import React, { useState } from 'react';
import { AppBar, Toolbar, Box, IconButton, Typography, Badge, Menu, MenuItem, Divider } from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

const Header = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    // Shared Button Style
    const actionBtnStyle = {
        border: '2px solid #8B4513',
        color: '#8B4513',
        bgcolor: 'transparent',
        transition: 'all 0.3s',
        '&:hover, &.active': {
            bgcolor: '#8B4513',
            color: '#fff'
        },
        width: 40,
        height: 40
    };

    return (
        <Box
            sx={{
                position: 'absolute',
                top: 20,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '90%',
                maxWidth: '1200px',
                zIndex: 100
            }}
        >
            <AppBar
                position="static"
                color="secondary"
                elevation={0}
                sx={{
                    borderRadius: '50px',
                    bgcolor: '#fff',
                    px: 2,
                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
                }}
            >
                <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: '64px !important' }}>

                    {/* Logo Section */}
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography variant="h6" component="div" sx={{ color: '#D4AF37', fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
                            <span style={{ fontSize: '24px', marginRight: '8px' }}>☁️</span>
                            <span style={{ color: '#8B4513' }}>農農自然</span>
                        </Typography>
                    </Box>

                    {/* Right Actions */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography variant="body2" sx={{ color: '#666', fontWeight: '500', display: { xs: 'none', md: 'block' } }}>
                            皮皮 先生/小姐，您好
                        </Typography>

                        {/* Member Icon */}
                        <IconButton
                            onClick={handleClick}
                            className={open ? 'active' : ''}
                            sx={{
                                ...actionBtnStyle,
                                // If menu is open, force hover style
                                ...(open && { bgcolor: '#8B4513', color: '#fff' })
                            }}
                            aria-controls={open ? 'member-menu' : undefined}
                            aria-haspopup="true"
                            aria-expanded={open ? 'true' : undefined}
                        >
                            <PersonOutlineIcon />
                        </IconButton>

                        {/* Dropdown Menu */}
                        <Menu
                            id="member-menu"
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleClose}
                            PaperProps={{
                                elevation: 0,
                                sx: {
                                    overflow: 'visible',
                                    filter: 'drop-shadow(0px 10px 20px rgba(0,0,0,0.15))',
                                    mt: 1.5,
                                    bgcolor: 'rgba(255,255,255,0.9)', // Slight transparency
                                    backdropFilter: 'blur(10px)',
                                    borderRadius: '20px',
                                    minWidth: 150,
                                    '& .MuiMenuItem-root': {
                                        fontSize: '0.9rem',
                                        color: '#666',
                                        justifyContent: 'center',
                                        transition: 'color 0.2s',
                                        '&:hover': {
                                            backgroundColor: 'transparent',
                                            color: '#8B4513',
                                            fontWeight: 'bold'
                                        },
                                    },
                                },
                            }}
                            transformOrigin={{ horizontal: 'center', vertical: 'top' }}
                            anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
                        >
                            <Box sx={{ px: 2, py: 1, textAlign: 'center', bgcolor: '#F5F5F0', borderRadius: '20px 20px 0 0', mb: 1 }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#8B4513' }}>
                                    會員中心
                                </Typography>
                            </Box>

                            <MenuItem onClick={handleClose}>個人資料</MenuItem>
                            <MenuItem onClick={handleClose} sx={{ color: '#DAA520 !important', fontWeight: 'bold' }}>歷史訂單</MenuItem>
                            <MenuItem onClick={handleClose}>收藏資訊</MenuItem>
                            <MenuItem onClick={handleClose}>我的折扣碼</MenuItem>
                            <Divider sx={{ my: 0.5, borderColor: '#eee' }} />
                            <MenuItem onClick={handleClose}>登出</MenuItem>
                        </Menu>

                        {/* Cart Icon - Matching Style */}
                        <IconButton
                            sx={actionBtnStyle}
                        >
                            <Badge
                                badgeContent={2}
                                sx={{
                                    '& .MuiBadge-badge': {
                                        bgcolor: '#7CA83D',
                                        color: '#fff',
                                        right: -3,
                                        top: -3
                                    }
                                }}
                            >
                                <ShoppingCartOutlinedIcon />
                            </Badge>
                        </IconButton>
                    </Box>
                </Toolbar>
            </AppBar>
        </Box>
    );
};

export default Header;
