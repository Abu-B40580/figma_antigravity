import React from 'react';
import { Box, Container, Typography, Card, CardContent, Avatar } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

const ReviewCard = ({ name, content, avatar }) => (
    <Card sx={{
        maxWidth: 345,
        mx: 2,
        borderRadius: '16px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        textAlign: 'center',
        p: 2
    }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <Avatar src={avatar} sx={{ width: 64, height: 64 }} />
        </Box>
        <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{name}</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 1 }}>
                {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} sx={{ color: '#FFD700', fontSize: '1rem' }} />)}
            </Box>
            <Typography variant="body2" color="text.secondary">
                {content}
            </Typography>
        </CardContent>
    </Card>
);

const Reviews = () => {
    // Mock data
    const reviews = [
        { name: "Mandy", content: "方便的網站購物，讓我不用出門也能買到新鮮好食材，家人都吃得很開心~", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d" },
        { name: "John", content: "出貨速度很快，包裝也很仔細，水果都很甜，會再回購！", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
        { name: "Alice", content: "特別喜歡他們的有機蔬菜，煮起來很脆甜，小孩也愛吃。", avatar: "https://i.pravatar.cc/150?u=a04258114e29026302d" }
    ];

    return (
        <Container maxWidth="xl" sx={{ py: 8, bgcolor: '#FAF9F6' }}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                    <span style={{ color: '#8B4513' }}>☁️</span>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#8B4513' }}>
                        客人好評
                    </Typography>
                    <span style={{ color: '#8B4513' }}>☁️</span>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    我們相信好的食物能帶給人幸福與健康，聽聽大家怎麼說
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 3 }}>
                {reviews.map((review, index) => (
                    <ReviewCard key={index} {...review} />
                ))}
            </Box>
        </Container>
    );
};

export default Reviews;
