import React from 'react';
import { Box, Container, Typography, IconButton } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

// Custom Arrows (Reusing style from ProductSection ideally, but defining here for containment)
const PrevArrow = (props) => {
    const { className, style, onClick } = props;
    return (
        <IconButton
            onClick={onClick}
            sx={{
                position: 'absolute',
                left: -20,
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 2,
                bgcolor: '#fff',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                '&:hover': { bgcolor: '#f5f5f5' },
                display: { xs: 'none', md: 'flex' }
            }}
        >
            <ArrowBackIosNewIcon sx={{ fontSize: '1rem', color: '#8B4513' }} />
        </IconButton>
    );
}

const NextArrow = (props) => {
    const { className, style, onClick } = props;
    return (
        <IconButton
            onClick={onClick}
            sx={{
                position: 'absolute',
                right: -20,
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

// Component for a single featured item card (Horizontal layout kept as distinctive feature)
const FeaturedCard = ({ image, title, weight, price, originalPrice }) => (
    <Box sx={{
        bgcolor: '#fff',
        borderRadius: '12px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        mx: 1.5, // Margin for slider gap
        height: '100%' // Ensure full height consistency
    }}>
        <Box sx={{ position: 'relative' }}>
            <Box
                component="img"
                src={image}
                alt={title}
                sx={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <Box sx={{ position: 'absolute', top: 10, right: 10, bgcolor: '#DAA520', color: '#fff', px: 1, borderRadius: '4px' }}>
                特選
            </Box>
        </Box>
        <Box sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>{title}</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{weight}</Typography>

            <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                    <Typography variant="h6" component="span" sx={{ color: '#556B2F', fontWeight: 'bold', mr: 1 }}>
                        NT. {price}
                    </Typography>
                    <Typography variant="body2" component="span" sx={{ textDecoration: 'line-through', color: '#999' }}>
                        NT. {originalPrice}
                    </Typography>
                </Box>
                <Box sx={{
                    bgcolor: '#7CA83D',
                    borderRadius: '50%',
                    width: 36,
                    height: 36,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    cursor: 'pointer'
                }}>
                    <ShoppingCartOutlinedIcon fontSize="small" />
                </Box>
            </Box>
        </Box>
    </Box>
);

const FeaturedSelection = () => {
    // Mock Data for Featured Items
    const featuredItems = [
        {
            id: 1,
            title: "有機紅肉木瓜",
            weight: "5台斤",
            price: "1,150",
            originalPrice: "1,350",
            image: "https://images.unsplash.com/photo-1617112848923-cc2234396a8d?q=80&w=1074&auto=format&fit=crop"
        },
        {
            id: 2,
            title: "有機無子檸檬",
            weight: "5台斤",
            price: "550",
            originalPrice: "650",
            image: "https://images.unsplash.com/photo-1605185189315-fc269c231e41?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 3,
            title: "有機香蕉",
            weight: "600g/包",
            price: "120",
            originalPrice: "150",
            image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 4,
            title: "嚴選大西瓜",
            weight: "1顆",
            price: "350",
            originalPrice: "450",
            image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
    ];

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false
                }
            }
        ]
    };

    return (
        <Box sx={{ bgcolor: '#F0F8F1', py: 8, position: 'relative' }}>
            <Container maxWidth="xl">
                <Box sx={{ textAlign: 'center', mb: 6 }}>
                    <Typography variant="h4" sx={{ color: '#556B2F', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                        <span style={{ transform: 'rotate(90deg)', display: 'inline-block' }}>🌿</span>
                        嚴選好物
                        <span style={{ transform: 'rotate(-90deg)', display: 'inline-block' }}>🌿</span>
                    </Typography>
                </Box>

                <Box sx={{ px: { xs: 0, md: 3 } }}>
                    <Slider {...settings}>
                        {featuredItems.map((item) => (
                            <FeaturedCard key={item.id} {...item} />
                        ))}
                    </Slider>
                </Box>

                <Box sx={{ textAlign: 'center', mt: 6 }}>
                    <Box
                        component="button"
                        sx={{
                            bgcolor: '#DAA520',
                            color: '#fff',
                            border: 'none',
                            py: 1.5,
                            px: 4,
                            borderRadius: '30px',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            '&:hover': { bgcolor: '#B8860B' }
                        }}
                    >
                        看更多精選好物
                    </Box>
                </Box>

            </Container>
        </Box>
    );
};

export default FeaturedSelection;
