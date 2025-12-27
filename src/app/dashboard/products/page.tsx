'use client';

import { useEffect, useState, useCallback } from 'react';
import { 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  TextField, 
  Box, 
  CircularProgress,
  MenuItem,
  Pagination,
  Chip,
  alpha,
  InputAdornment
} from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useProductStore } from '@/store/productStore';
import debounce from 'lodash/debounce';
import { PageTransition, ScaleIn } from '@/components/Animations';

export default function ProductsPage() {
  const { products, total, loading, categories, fetchProducts, fetchCategories } = useProductStore();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const router = useRouter();
  const limit = 10;

  const debouncedFetch = useCallback(
    debounce((l: number, s: number, q: string, c: string) => {
      fetchProducts(l, s, q, c);
    }, 500),
    [fetchProducts]
  );

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    debouncedFetch(limit, (page - 1) * limit, search, category);
  }, [page, search, category, debouncedFetch]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handleCategoryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCategory(event.target.value);
    setPage(1);
  };

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <PageTransition>
      <Box>
        <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>Products</Typography>
        
        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <TextField
              fullWidth
              placeholder="Search products..."
              variant="outlined"
              size="small"
              value={search}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              select
              label="Category"
              size="small"
              value={category}
              onChange={handleCategoryChange}
            >
              <MenuItem value="">All Categories</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1).replace(/-/g, ' ')}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Grid container spacing={3}>
              {products.map((product, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
                  <ScaleIn delay={(index % 4) * 0.1}>
                    <Card 
                      onClick={() => router.push(`/dashboard/products/${product.id}`)}
                      sx={{ 
                        height: '100%', 
                        cursor: 'pointer',
                        borderRadius: 4,
                        display: 'flex',
                        flexDirection: 'column',
                        border: '1px solid #f1f5f9',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-8px)',
                          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                        }
                      }}
                    >
                      <Box sx={{ position: 'relative', pt: '75%', bgcolor: '#f8fafc' }}>
                        <CardMedia
                          component="img"
                          image={product.thumbnail}
                          alt={product.title}
                          sx={{ 
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            p: 2
                          }}
                        />
                        <Chip 
                          label={`$${product.price}`}
                          size="small"
                          sx={{ 
                            position: 'absolute',
                            top: 12,
                            right: 12,
                            bgcolor: 'rgba(255, 255, 255, 0.9)',
                            backdropFilter: 'blur(4px)',
                            fontWeight: 700,
                            color: 'primary.main',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                          }}
                        />
                      </Box>
                      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
                        <Typography variant="caption" color="primary" sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {product.category}
                        </Typography>
                        <Typography variant="h6" gutterBottom sx={{ mt: 0.5, fontSize: '1.1rem', lineHeight: 1.3, height: '2.6em', overflow: 'hidden' }}>
                          {product.title}
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                          <Typography variant="body2" color="textSecondary">
                            Stock: {product.stock}
                          </Typography>
                          <Chip 
                            label={`${product.rating} ★`}
                            size="small"
                            sx={{ 
                              bgcolor: alpha('#f59e0b', 0.1),
                              color: '#d97706',
                              fontWeight: 700,
                              height: 24
                            }}
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  </ScaleIn>
                </Grid>
              ))}
            </Grid>
            <Box sx={{ mt: 6, display: 'flex', justifyContent: 'center' }}>
              <Pagination 
                count={Math.ceil(total / limit)} 
                page={page} 
                onChange={handlePageChange}
                color="primary"
                size="large"
                sx={{
                  '& .MuiPaginationItem-root': {
                    borderRadius: 2,
                    fontWeight: 600
                  }
                }}
              />
            </Box>
          </>
        )}
      </Box>
    </PageTransition>
  );
}
