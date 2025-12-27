'use client';

import React from 'react';
import { 
  TableRow, 
  TableCell, 
  Avatar, 
  Typography, 
  Box, 
  IconButton,
  Chip,
  alpha
} from '@mui/material';
import { Visibility as VisibilityIcon } from '@mui/icons-material';
import { User } from '@/types';

interface UserRowProps {
  user: User;
  onView: (id: number) => void;
}

const UserRow: React.FC<UserRowProps> = ({ user, onView }) => {
  return (
    <TableRow 
      hover 
      sx={{ 
        '&:last-child td, &:last-child th': { border: 0 },
        cursor: 'pointer',
        transition: 'background-color 0.2s',
        '&:hover': {
          bgcolor: 'rgba(99, 102, 241, 0.04) !important',
        }
      }}
      onClick={() => onView(user.id)}
    >
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar 
            src={user.image} 
            alt={user.firstName}
            sx={{ 
              width: 40, 
              height: 40, 
              border: '2px solid #f1f5f9',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}
          />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="caption" color="textSecondary">
              @{user.username}
            </Typography>
          </Box>
        </Box>
      </TableCell>
      <TableCell>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {user.email}
        </Typography>
      </TableCell>
      <TableCell>
        <Chip 
          label={user.gender} 
          size="small" 
          sx={{ 
            textTransform: 'capitalize',
            fontWeight: 500,
            bgcolor: user.gender === 'female' ? alpha('#ec4899', 0.1) : alpha('#6366f1', 0.1),
            color: user.gender === 'female' ? '#db2777' : '#4f46e5',
            borderRadius: '6px'
          }} 
        />
      </TableCell>
      <TableCell>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {user.phone}
        </Typography>
      </TableCell>
      <TableCell>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {user.company.name}
        </Typography>
      </TableCell>
      <TableCell align="center">
        <IconButton 
          size="small" 
          color="primary"
          onClick={(e) => {
            e.stopPropagation();
            onView(user.id);
          }}
          sx={{ 
            bgcolor: alpha('#6366f1', 0.08),
            '&:hover': { bgcolor: alpha('#6366f1', 0.15) }
          }}
        >
          <VisibilityIcon fontSize="small" />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

export default React.memo(UserRow);
