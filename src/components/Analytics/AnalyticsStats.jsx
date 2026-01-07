import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  People as PeopleIcon,
  AccountBalance as DonationIcon,
  TrendingFlat as TrendingFlatIcon,
  Percent as PercentIcon,
  Event as EventIcon
} from '@mui/icons-material';

const AnalyticsStats = () => {
  const stats = [
    {
      title: 'Monthly Growth',
      value: '4.2%',
      change: '+0.8%',
      trend: 'up',
      icon: <TrendingUpIcon />,
      color: '#4CAF50'
    },
    {
      title: 'Avg. Attendance',
      value: '87%',
      change: '+2.1%',
      trend: 'up',
      icon: <PeopleIcon />,
      color: '#2196F3'
    },
    {
      title: 'Donation Growth',
      value: '12.5%',
      change: '+3.2%',
      trend: 'up',
      icon: <DonationIcon />,
      color: '#FF9800'
    },
    {
      title: 'Retention Rate',
      value: '94%',
      change: '+1.5%',
      trend: 'up',
      icon: <PercentIcon />,
      color: '#9C27B0'
    },
    {
      title: 'Event Participation',
      value: '68%',
      change: '-1.2%',
      trend: 'down',
      icon: <EventIcon />,
      color: '#f44336'
    },
  ];

  return (
    <Grid container spacing={3}>
      {stats.map((stat, index) => (
        <Grid item xs={12} sm={6} md={2.4} key={index}>
          <Card sx={{ 
            borderRadius: 3, 
            boxShadow: 3,
            height: '100%',
            borderLeft: `4px solid ${stat.color}`
          }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{
                  bgcolor: `${stat.color}20`,
                  borderRadius: '50%',
                  p: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {React.cloneElement(stat.icon, { sx: { color: stat.color, fontSize: 20 } })}
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  {stat.trend === 'up' ? (
                    <TrendingUpIcon sx={{ color: '#4CAF50', fontSize: 16 }} />
                  ) : stat.trend === 'down' ? (
                    <TrendingDownIcon sx={{ color: '#f44336', fontSize: 16 }} />
                  ) : (
                    <TrendingFlatIcon sx={{ color: '#9E9E9E', fontSize: 16 }} />
                  )}
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: stat.trend === 'up' ? '#4CAF50' : stat.trend === 'down' ? '#f44336' : '#9E9E9E',
                      fontWeight: 'medium'
                    }}
                  >
                    {stat.change}
                  </Typography>
                </Box>
              </Box>
              
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                {stat.value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {stat.title}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default AnalyticsStats;