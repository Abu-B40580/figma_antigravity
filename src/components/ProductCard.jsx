import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box, IconButton } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

const ProductCard = ({ image, name, weight, price, originalPrice, tag }) => {
    return (
        <Card sx={{ maxWidth: 280, borderRadius: '16px', position: 'relative', boxShadow: 'none', bgcolor: 'transparent' }}>
            <Box sx={{ position: 'relative' }}>
                {tag && (
                    <Box sx={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        bgcolor: '#DAA520',
                        color: '#fff',
                        px: 1,
                        py: 0.5,
                        fontSize: '0.75rem',
                        borderRadius: '4px',
                        zIndex: 1
                    }}>
                        {tag}
                    </Box>
                )}
                <CardMedia
                    component="img"
                    height="200"
                    image={image}
                    alt={name}
                    sx={{ borderRadius: '16px', objectFit: 'cover' }}
                />
            </Box>
            <CardContent sx={{ px: 0, pb: '0 !important' }}>
                <Typography variant="subtitle1" component="div" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                    {name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {weight}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                        <Typography variant="h6" component="span" sx={{ color: '#8B4513', fontWeight: 'bold', mr: 1 }}>
                            NT. {price}
                        </Typography>
                        {originalPrice && (
                            <Typography variant="body2" component="span" sx={{ textDecoration: 'line-through', color: '#999' }}>
                                NT. {originalPrice}
                            </Typography>
                        )}
                    </Box>
                    <IconButton
                        sx={{
                            bgcolor: '#E8DCC6',
                            '&:hover': { bgcolor: '#d4c5a8' },
                            width: 32,
                            height: 32
                        }}
                    >
                        <ShoppingCartOutlinedIcon sx={{ fontSize: '1rem', color: '#8B4513' }} />
                    </IconButton>
                </Box>
            </CardContent>
        </Card>
    );
};

export default ProductCard;
