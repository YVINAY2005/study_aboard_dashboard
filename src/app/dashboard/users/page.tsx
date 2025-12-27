'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { 
  Typography, 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  TablePagination,
  TextField,
  Box,
  Avatar,
  CircularProgress,
  IconButton,
  InputAdornment
} from '@mui/material';
import { 
  Visibility as VisibilityIcon,
  Search as SearchIcon
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/store/userStore';
import debounce from 'lodash/debounce';
import UserRow from '@/components/UserRow';
import { PageTransition } from '@/components/Animations';

export default function UsersPage() {
  const { users, total, loading, fetchUsers } = useUserStore();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  const router = useRouter();

  const debouncedFetch = useCallback(
    debounce((limit: number, skip: number, query: string) => {
      fetchUsers(limit, skip, query);
    }, 500),
    [fetchUsers]
  );

  useEffect(() => {
    debouncedFetch(rowsPerPage, page * rowsPerPage, search);
  }, [page, rowsPerPage, search, debouncedFetch]);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    setPage(0);
  };

  return (
    <PageTransition>
      <Box>
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4">Users</Typography>
          <TextField
            placeholder="Search by name, email..."
            variant="outlined"
            size="small"
            value={search}
            onChange={handleSearchChange}
            sx={{ width: 320 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <TableContainer component={Paper} sx={{ borderRadius: 4, overflow: 'hidden' }}>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>User Profile</TableCell>
                    <TableCell>Email Address</TableCell>
                    <TableCell>Gender</TableCell>
                    <TableCell>Phone Number</TableCell>
                    <TableCell>Company</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user) => (
                    <UserRow 
                      key={user.id} 
                      user={user} 
                      onView={(id) => router.push(`/dashboard/users/${id}`)} 
                    />
                  ))}
                </TableBody>
              </Table>
              <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={total}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{ borderTop: '1px solid #f1f5f9' }}
              />
            </>
          )}
        </TableContainer>
      </Box>
    </PageTransition>
  );
}
