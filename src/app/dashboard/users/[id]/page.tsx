'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  Typography, 
  Paper, 
  Box, 
  Button, 
  Grid, 
  Avatar, 
  Divider,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Breadcrumbs,
  Link as MuiLink
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import axios from 'axios';
import { User } from '@/types';

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`https://dummyjson.com/users/${id}`);
        setUser(response.data);
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchUser();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!user) {
    return <Typography color="error">User not found</Typography>;
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Breadcrumbs aria-label="breadcrumb">
          <MuiLink color="inherit" onClick={() => router.push('/dashboard/users')} sx={{ cursor: 'pointer' }}>
            Users
          </MuiLink>
          <Typography color="textPrimary">{`${user.firstName} ${user.lastName}`}</Typography>
        </Breadcrumbs>
      </Box>

      <Button 
        startIcon={<ArrowBackIcon />} 
        onClick={() => router.back()}
        sx={{ mb: 3 }}
      >
        Back to Users
      </Button>

      <Paper sx={{ p: 4 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }} sx={{ textAlign: 'center' }}>
            <Avatar 
              src={user.image} 
              sx={{ width: 200, height: 200, margin: '0 auto', mb: 2, border: '4px solid #1976d2' }} 
            />
            <Typography variant="h5">{`${user.firstName} ${user.lastName}`}</Typography>
            <Typography variant="body1" color="textSecondary">{user.company.title}</Typography>
            <Typography variant="body2" sx={{ mt: 1, textTransform: 'capitalize' }}>{user.gender}, {user.age} years old</Typography>
          </Grid>
          
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="h6" gutterBottom>Personal Information</Typography>
            <Divider sx={{ mb: 2 }} />
            <List disablePadding>
              <Grid container>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <ListItem>
                    <ListItemText primary="Email" secondary={user.email} />
                  </ListItem>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <ListItem>
                    <ListItemText primary="Phone" secondary={user.phone} />
                  </ListItem>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <ListItem>
                    <ListItemText primary="Username" secondary={user.username} />
                  </ListItem>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <ListItem>
                    <ListItemText primary="Company" secondary={user.company.name} />
                  </ListItem>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <ListItem>
                    <ListItemText 
                      primary="Address" 
                      secondary={`${user.address.address}, ${user.address.city}, ${user.address.state}`} 
                    />
                  </ListItem>
                </Grid>
              </Grid>
            </List>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
