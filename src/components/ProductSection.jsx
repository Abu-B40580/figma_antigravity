import React from 'react';
import { Box, Typography, Button, Container, IconButton } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ProductCard from './ProductCard';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Custom Previous Arrow
const PrevArrow = (props) => {
    const { className, style, onClick } = props;
    return (
        <IconButton
            onClick={onClick}
            sx={{
                position: 'absolute',
                left: -20, // Move slightly outside
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 2,
                bgcolor: '#fff',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                '&:hover': { bgcolor: '#f5f5f5' },
                display: { xs: 'none', md: 'flex' } // Hide on mobile if tight
            }}
        >
            <ArrowBackIosNewIcon sx={{ fontSize: '1rem', color: '#8B4513' }} />
        </IconButton>
    );
}

// Custom Next Arrow
const NextArrow = (props) => {
    const { className, style, onClick } = props;
    return (
        <IconButton
            onClick={onClick}
            sx={{
                position: 'absolute',
                right: -20, // Move slightly outside
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 2,
                bgcolor: '#fff',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                '&:hover': { bgcolor: '#f5f5f5' },
                display: { xs: 'none', md: 'flex' }
            }}
        >
            <ArrowForwardIosIcon sx={{ fontSize: '1rem', color: '#8B4513' }} />
        </IconButton>
    );
}

const ProductSection = ({ title, products, icon }) => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: false // Usually better touch scroll on mobile
                }
            }
        ]
    };

    return (
        <Container maxWidth="xl" sx={{ py: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {icon && <span style={{ fontSize: '1.5rem', color: '#8B4513' }}>{icon}</span>}
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#8B4513' }}>
                        {title}
                    </Typography>
                </Box>
                <Button
                    endIcon={<ArrowForwardIcon />}
                    sx={{ color: '#999', textTransform: 'none', fontSize: '0.875rem' }}
                >
                    更多商品
                </Button>
            </Box>

            {/* Wrapper to add padding for arrows and centering */}
            <Box sx={{ px: { xs: 0, md: 3 } }}>
                <Slider {...settings}>
                    {products.map((product) => (
                        <Box key={product.id} sx={{ p: 1 }}> {/* Padding for gap between cards */}
                            <ProductCard {...product} />
                        </Box>
                    ))}
                </Slider>
            </Box>
        </Container>
    );
};

export default ProductSection;
