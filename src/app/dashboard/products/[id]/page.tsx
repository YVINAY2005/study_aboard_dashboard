'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  Typography, 
  Paper, 
  Box, 
  Button, 
  Grid, 
  Divider,
  CircularProgress,
  Rating,
  Chip,
  Breadcrumbs,
  Link as MuiLink,
  IconButton
} from '@mui/material';
import { 
  ArrowBack as ArrowBackIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon
} from '@mui/icons-material';
import axios from 'axios';
import { Product } from '@/types';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  const handleNextImage = () => {
    if (product) {
      setActiveImage((prev) => (prev + 1) % product.images.length);
    }
  };

  const handlePrevImage = () => {
    if (product) {
      setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return <Typography color="error">Product not found</Typography>;
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Breadcrumbs aria-label="breadcrumb">
          <MuiLink color="inherit" onClick={() => router.push('/dashboard/products')} sx={{ cursor: 'pointer' }}>
            Products
          </MuiLink>
          <Typography color="textPrimary">{product.title}</Typography>
        </Breadcrumbs>
      </Box>

      <Button 
        startIcon={<ArrowBackIcon />} 
        onClick={() => router.back()}
        sx={{ mb: 3 }}
      >
        Back to Products
      </Button>

      <Paper sx={{ p: 4 }}>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ position: 'relative', width: '100%', height: 400, bgcolor: '#f5f5f5', borderRadius: 2, overflow: 'hidden' }}>
              <Box 
                component="img"
                src={product.images[activeImage]}
                alt={product.title}
                sx={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'contain',
                  p: 2
                }}
              />
              {product.images.length > 1 && (
                <>
                  <IconButton 
                    onClick={handlePrevImage}
                    sx={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ChevronLeftIcon />
                  </IconButton>
                  <IconButton 
                    onClick={handleNextImage}
                    sx={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ChevronRightIcon />
                  </IconButton>
                </>
              )}
            </Box>
            <Grid container spacing={1} sx={{ mt: 2 }}>
              {product.images.map((img, index) => (
                <Grid size="auto" key={index}>
                  <Box 
                    component="img"
                    src={img}
                    onClick={() => setActiveImage(index)}
                    sx={{ 
                      width: 60, 
                      height: 60, 
                      objectFit: 'cover', 
                      cursor: 'pointer',
                      borderRadius: 1,
                      border: activeImage === index ? '2px solid #1976d2' : '1px solid #ddd'
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>
          
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="overline" color="textSecondary">{product.category}</Typography>
            <Typography variant="h4" gutterBottom>{product.title}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating value={product.rating} precision={0.1} readOnly />
              <Typography variant="body2" sx={{ ml: 1 }}>({product.rating} / 5)</Typography>
            </Box>
            
            <Typography variant="h5" color="primary" sx={{ mb: 2 }}>
              ${product.price} 
              {product.discountPercentage > 0 && (
                <Typography component="span" variant="body1" color="error" sx={{ ml: 2, textDecoration: 'line-through' }}>
                  {product.discountPercentage}% OFF
                </Typography>
              )}
            </Typography>

            <Divider sx={{ my: 3 }} />
            
            <Typography variant="h6" gutterBottom>Description</Typography>
            <Typography variant="body1" color="textSecondary" paragraph>
              {product.description}
            </Typography>

            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid size={6}>
                <Typography variant="subtitle2">Brand</Typography>
                <Typography variant="body2">{product.brand}</Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="subtitle2">Stock</Typography>
                <Chip 
                  label={product.stock > 0 ? `${product.stock} available` : 'Out of stock'} 
                  color={product.stock > 0 ? 'success' : 'error'}
                  size="small"
                />
              </Grid>
            </Grid>

            <Button variant="contained" size="large" sx={{ mt: 4 }} fullWidth>
              Add to Cart
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
