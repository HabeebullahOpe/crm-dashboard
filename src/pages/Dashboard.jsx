import React from 'react';
import { Grid, Box, Typography } from '@mui/material';
import StatsCards from '../components/Dashboard/StatsCards';
import RecentDonations from '../components/Dashboard/RecentDonations';
import DonationChart from '../components/Analytics/DonationChart';
import TopContributors from '../components/Dashboard/TopContributors';
import UpcomingEvents from '../components/Dashboard/UpcomingEvents';

const Dashboard = () => {
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Dashboard Overview
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's what's happening with your church today.
        </Typography>
      </Box>

      <StatsCards />

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <DonationChart />
        </Grid>
        <Grid item xs={12} lg={4}>
          <TopContributors />
        </Grid>
        <Grid item xs={12} lg={8}>
          <RecentDonations />
        </Grid>
        <Grid item xs={12} lg={4}>
          <UpcomingEvents />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;