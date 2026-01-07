import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  Box,
  Button
} from '@mui/material';
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material';

const RecentDonations = () => {
  const donations = [
    {
      id: 1,
      member: { name: 'Heftysammich Slime', avatar: 'HS' },
      date: 'Dec 29, 2026',
      amount: 500,
      type: 'Tithe',
      status: 'Completed'
    },
    {
      id: 2,
      member: { name: 'Emrak Fugitive', avatar: 'EF' },
      date: 'Dec 28, 2026',
      amount: 250,
      type: 'Offering',
      status: 'Completed'
    },
    {
      id: 3,
      member: { name: 'Mauii Paws', avatar: 'MP' },
      date: 'Dec 27, 2026',
      amount: 1000,
      type: 'Building Fund',
      status: 'Pending'
    },
    {
      id: 4,
      member: { name: 'Carlos Slug', avatar: 'CS' },
      date: 'Dec 26, 2026',
      amount: 150,
      type: 'Tithe',
      status: 'Completed'
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'success';
      case 'Pending': return 'warning';
      default: return 'default';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Tithe': return 'primary';
      case 'Offering': return 'warning';
      case 'Building Fund': return 'success';
      default: return 'default';
    }
  };

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" fontWeight="bold">
            Recent Donations
          </Typography>
          <Button endIcon={<ArrowForwardIcon />} color="primary">
            View All
          </Button>
        </Box>
        
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Member</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {donations.map((donation) => (
                <TableRow key={donation.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: '#1a237e' }}>
                        {donation.member.avatar}
                      </Avatar>
                      <Typography variant="body2">
                        {donation.member.name}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {donation.date}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold" color="success.main">
                      ${donation.amount.toLocaleString()}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={donation.type}
                      size="small"
                      color={getTypeColor(donation.type)}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={donation.status}
                      size="small"
                      color={getStatusColor(donation.status)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default RecentDonations;