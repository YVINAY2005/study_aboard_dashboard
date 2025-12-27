'use client';

import { Typography, Grid, Paper, Box, alpha } from '@mui/material';
import { useSession } from 'next-auth/react';
import { 
  People as PeopleIcon, 
  ShoppingBag as ProductIcon, 
  CheckCircle as StatusIcon,
  TrendingUp as TrendingIcon
} from '@mui/icons-material';
import { PageTransition, ScaleIn } from '@/components/Animations';

export default function DashboardHome() {
  const { data: session } = useSession();

  const stats = [
    { label: 'Total Users', value: '1,284', icon: <PeopleIcon />, color: '#6366f1' },
    { label: 'Total Products', value: '452', icon: <ProductIcon />, color: '#ec4899' },
    { label: 'Active Programs', value: '12', icon: <TrendingIcon />, color: '#8b5cf6' },
    { label: 'System Status', value: 'Active', icon: <StatusIcon />, color: '#10b981' },
  ];

  return (
    <PageTransition>
      <Box>
        <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
          Welcome back, {session?.user?.name?.split(' ')[0] || 'Admin'}! 👋
        </Typography>
        
        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stat.label}>
              <ScaleIn delay={index * 0.1}>
                <Paper 
                  sx={{ 
                    p: 3, 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: 4,
                  }}
                >
                  <Box 
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      width: 48,
                      height: 48,
                      borderRadius: 3,
                      bgcolor: alpha(stat.color, 0.1),
                      color: stat.color,
                      mb: 2
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 700 }}>
                    {stat.value}
                  </Typography>
                </Paper>
              </ScaleIn>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3} sx={{ mt: 4 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Paper sx={{ p: 4, height: '400px', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography color="textSecondary">Overview Chart Placeholder</Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 4, height: '400px', borderRadius: 4 }}>
              <Typography variant="h6" gutterBottom>Recent Activity</Typography>
              <Box sx={{ mt: 2 }}>
                {[1, 2, 3].map((i) => (
                  <Box key={i} sx={{ mb: 2, pb: 2, borderBottom: i !== 3 ? '1px solid #f1f5f9' : 'none' }}>
                    <Typography variant="body2" fontWeight={600}>New User Registered</Typography>
                    <Typography variant="caption" color="textSecondary">2 minutes ago</Typography>
                  </Box>
                ))}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </PageTransition>
  );
}
