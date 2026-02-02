import React, { useState } from 'react';
import { Box, Typography, InputBase, IconButton, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import Slider from "react-slick";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

// Background images for the carousel
const heroImages = [
    'https://images.unsplash.com/photo-1610348725531-843dff563e2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', // Peach in box
    'https://images.unsplash.com/photo-1524486361537-8ad15938e1a3?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Peaches
    'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80'  // Vegetables
];

// Mock Data for Filter System
const locationData = [
    {
        region: '北部',
        categories: [
            { name: '葉菜類', items: ['小白菜', '高麗菜', '青江菜', '菠菜', '韭菜'] },
            { name: '根莖瓜果類', items: ['蘿蔔', '地瓜', '馬鈴薯'] },
            { name: '菌菇類', items: ['香菇', '杏鮑菇'] }
        ]
    },
    {
        region: '中部',
        categories: [
            { name: '葉菜類', items: ['高山高麗菜', '大白菜'] },
            { name: '根莖瓜果類', items: ['紅蘿蔔', '南瓜', '芋頭'] },
            { name: '菌菇類', items: ['金針菇', '木耳'] },
            { name: '豆類', items: ['毛豆', '四季豆'] },
            { name: '安心水果類', items: ['葡萄', '水梨', '甜柿'] }
        ]
    },
    {
        region: '南部',
        categories: [
            { name: '熱帶水果', items: ['芒果', '蓮霧', '鳳梨'] },
            { name: '洋蔥', items: ['洋蔥', '蒜頭'] }
        ]
    },
    { region: '東部', categories: [] }
];

const HeroSection = () => {
    const [isFocused, setIsFocused] = useState(false);
    const [selectedRegion, setSelectedRegion] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);

    // Filter Logic
    const currentRegionData = locationData.find(r => r.region === selectedRegion);
    const currentCategoryData = currentRegionData?.categories.find(c => c.name === selectedCategory);

    // Settings for Background Slider
    const settings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        arrows: false,
        appendDots: dots => (
            <div style={{ bottom: "80px" }}> {/* Adjust position of dots */}
                <ul style={{ margin: "0px" }}> {dots} </ul>
            </div>
        )
    };

    return (
        <Box sx={{ position: 'relative', width: '100%', height: '800px', overflow: 'hidden' }}>

            {/* Background Slider */}
            <Slider {...settings}>
                {heroImages.map((img, index) => (
                    <Box key={index} sx={{ width: '100%', height: '800px', position: 'relative' }}>
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                backgroundImage: `url(${img})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                clipPath: 'ellipse(150% 100% at 50% 0%)' // Curve effect specific to each slide or container
                            }}
                        />
                        {/* We apply clipPath to the content inside slider to make sure the slider itself is full size but visual is curved */}
                        <Box
                            sx={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '100%',
                                height: '100px',
                                bgcolor: '#FDFBF0', // Match page background color to create the curve overlap illusion if using clipPath on image isn't enough
                                clipPath: 'ellipse(50% 100% at 50% 100%)', // Inverted curve? 
                                // Actually, simpler method: The Parent Box has the shape, but slider dictates content.
                                // Let's simulate the curve with a bottom overlay image or SVG shape if strict CSS clip-path is tricky on Slider.
                                // Reseting clipPath here for simplicity and applying curve via a pseudo-element overlay on the wrapper.
                                display: 'none'
                            }}
                        />
                    </Box>
                ))}
            </Slider>

            {/* Curve Overlay - Placed absolutely at the bottom to mask the slider */}
            <Box
                sx={{
                    position: 'absolute',
                    bottom: -5,
                    left: 0,
                    width: '100%',
                    height: '150px',
                    bgcolor: '#FDFBF0',
                    clipPath: 'ellipse(70% 60% at 50% 100%)',
                    zIndex: 2
                }}
            />

            {/* Content Overlay */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '40%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '100%',
                    zIndex: 10,
                    textAlign: 'center',
                    color: '#fff'
                }}
            >
                <Box sx={{ display: 'inline-block', bgcolor: '#D32F2F', color: '#fff', px: 2, py: 0.5, borderRadius: '20px', mb: 2 }}>
                    限時優惠 ♥ 愛心加倍
                </Box>
                <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2, textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                    支持偏鄉小農，傳遞愛與新鮮
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 6, textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                    購買指定產品，享限時 <span style={{ fontSize: '1.2em', color: '#FFF' }}>9</span> 折優惠
                </Typography>


                {/* Search Interaction Wrapper */}
                <Box sx={{ position: 'relative', maxWidth: '800px', mx: 'auto' }}>
                    {/* Search Bar */}
                    <Box
                        sx={{
                            bgcolor: 'rgba(255,255,255,0.95)',
                            borderRadius: '50px',
                            px: 3,
                            py: 1.5,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'flex-start',
                            transition: 'all 0.3s',
                            boxShadow: isFocused ? '0 10px 25px rgba(0,0,0,0.2)' : 'none'
                        }}
                    >
                        <Box sx={{ display: 'flex', width: '100%', alignItems: 'center' }}>
                            <InputBase
                                placeholder={isFocused ? "" : "請輸入關鍵字..."}
                                sx={{ ml: 1, flex: 1, color: '#333', fontSize: '1.1rem' }}
                                onFocus={() => setIsFocused(true)}
                            // onBlur={() => setIsFocused(false)} // Careful with blur closing the menu immediately preventing clicks
                            />
                            <IconButton sx={{ p: '10px' }}>
                                <SearchIcon sx={{ color: '#8B4513' }} />
                            </IconButton>
                        </Box>

                        {/* Tags inside Search Bar (Shown when focused or always? Image shows tags inside) */}
                        <Box sx={{ display: 'flex', gap: 1, mt: 1, ml: 1 }}>
                            {['#捐贈', '#有機', '#草莓季', '#夏季消暑', '#花蓮限定', '#冷凍'].map(tag => (
                                <Chip
                                    key={tag}
                                    label={tag}
                                    size="small"
                                    sx={{
                                        bgcolor: '#8B4513',
                                        color: '#fff',
                                        borderRadius: '4px',
                                        fontSize: '0.75rem',
                                        height: '24px'
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>

                    {/* Filter Panel (Dropdown) */}
                    {isFocused && (
                        <Box
                            sx={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                width: '100%',
                                bgcolor: 'rgba(255,255,255,0.95)',
                                borderRadius: '24px',
                                mt: 2,
                                p: 3,
                                display: 'flex',
                                textAlign: 'left',
                                color: '#333',
                                minHeight: '300px',
                                backdropFilter: 'blur(10px)'
                            }}
                            onMouseDown={(e) => e.preventDefault()} // Prevent blur when clicking inside
                        >
                            {/* Column 1: Regions */}
                            <Box sx={{ flex: 1, borderRight: '1px solid #ddd', px: 2 }}>
                                <Typography variant="subtitle2" sx={{ color: '#666', mb: 2 }}>所有地區</Typography>
                                {locationData.map((item) => (
                                    <Box
                                        key={item.region}
                                        onClick={() => { setSelectedRegion(item.region); setSelectedCategory(null); }}
                                        sx={{
                                            py: 1.5,
                                            cursor: 'pointer',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            color: selectedRegion === item.region ? '#DAA520' : '#333',
                                            fontWeight: selectedRegion === item.region ? 'bold' : 'normal'
                                        }}
                                    >
                                        {item.region}
                                        <KeyboardArrowRightIcon fontSize="small" />
                                    </Box>
                                ))}
                            </Box>

                            {/* Column 2: Categories (Conditional) */}
                            <Box sx={{ flex: 1, borderRight: '1px solid #ddd', px: 2 }}>
                                <Typography variant="subtitle2" sx={{ color: '#666', mb: 2 }}>所有種類</Typography>
                                {selectedRegion && currentRegionData?.categories.map((cat) => (
                                    <Box
                                        key={cat.name}
                                        onClick={() => setSelectedCategory(cat.name)}
                                        sx={{
                                            py: 1.5,
                                            cursor: 'pointer',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            color: selectedCategory === cat.name ? '#DAA520' : '#333',
                                            fontWeight: selectedCategory === cat.name ? 'bold' : 'normal'
                                        }}
                                    >
                                        {cat.name}
                                        <KeyboardArrowRightIcon fontSize="small" />
                                    </Box>
                                ))}
                            </Box>

                            {/* Column 3: Items (Conditional) */}
                            <Box sx={{ flex: 1, px: 2 }}>
                                <Typography variant="subtitle2" sx={{ color: '#666', mb: 2 }}>所有項目</Typography>
                                {selectedCategory && currentCategoryData?.items.map((item) => (
                                    <Box
                                        key={item}
                                        sx={{ py: 1.5, cursor: 'pointer', color: '#666', '&:hover': { color: '#8B4513' } }}
                                    >
                                        {item}
                                    </Box>
                                ))}
                            </Box>

                        </Box>
                    )}
                </Box>
            </Box>

            {/* Click outside detection to close menu? 
                For simple UX here, relying on InputBase blur handling usually tricky with complex dropdowns 
                (mouseUp fires after blur). I added onMouseDown preventDefault on the dropdown to keep focus.
                User can click outside to close (blur input). 
            */}
            {isFocused && (
                <Box
                    onClick={() => setIsFocused(false)}
                    sx={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9 }}
                />
            )}
        </Box>
    );
};

export default HeroSection;
