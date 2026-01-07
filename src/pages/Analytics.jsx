import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import DonationChart from '../components/Analytics/DonationChart';
import AttendanceChart from '../components/Analytics/AttendanceChart';
import MemberGrowthChart from '../components/Analytics/MemberGrowthChart';
import AnalyticsStats from '../components/Analytics/AnalyticsStats';

const Analytics = () => {
  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Analytics Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Detailed insights and statistics about your church
          </Typography>
        </Box>
        
        <FormControl sx={{ minWidth: 150 }} size="small">
          <InputLabel>Time Period</InputLabel>
          <Select label="Time Period" defaultValue="6months">
            <MenuItem value="month">Last Month</MenuItem>
            <MenuItem value="quarter">Last Quarter</MenuItem>
            <MenuItem value="6months">Last 6 Months</MenuItem>
            <MenuItem value="year">Last Year</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <AnalyticsStats />

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} lg={8}>
          <DonationChart />
        </Grid>
        <Grid item xs={12} lg={4}>
          <AttendanceChart />
        </Grid>
        <Grid item xs={12}>
          <MemberGrowthChart />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Analytics;