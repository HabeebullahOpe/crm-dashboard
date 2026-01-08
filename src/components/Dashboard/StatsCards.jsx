import React from 'react';
import { useNavigate } from 'react-router-dom'; // ADD THIS
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid
} from '@mui/material';
import {
  People as PeopleIcon,
  AccountBalance as DonationIcon,
  Church as ChurchIcon,
  CalendarToday as CalendarIcon,
  TrendingUp as TrendingUpIcon
} from '@mui/icons-material';

const StatCard = ({ title, value, icon, trend, color, onClick }) => (
  <Card 
    sx={{ 
      borderRadius: 3, 
      boxShadow: 3,
      bgcolor: color + '.main',
      color: 'white',
      height: '100%',
      cursor: onClick ? 'pointer' : 'default', // ADD CURSOR
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': onClick ? {
        transform: 'translateY(-4px)',
        boxShadow: 6
      } : {}
    }}
    onClick={onClick} // ADD ONCLICK
  >
    <CardContent>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography variant="h3" fontWeight="bold">
            {value}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
            {title}
          </Typography>
        </Box>
        <Box sx={{
          bgcolor: 'rgba(255,255,255,0.2)',
          borderRadius: '50%',
          p: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {icon}
        </Box>
      </Box>
      {trend && (
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
          <TrendingUpIcon sx={{ fontSize: 16, mr: 0.5 }} />
          <Typography variant="caption">
            {trend}
          </Typography>
        </Box>
      )}
    </CardContent>
  </Card>
);

const StatsCards = () => {
  const navigate = useNavigate(); // ADD THIS

  const stats = [
    {
      title: 'Total Members',
      value: '350',
      icon: <PeopleIcon sx={{ fontSize: 30 }} />,
      trend: '12% increase this month',
      color: 'primary',
      onClick: () => navigate('/members') // MAKE IT CLICKABLE
    },
    {
      title: "This Week's Donations",
      value: '$5,000',
      icon: <DonationIcon sx={{ fontSize: 30 }} />,
      trend: '8.9% increase',
      color: 'success'
    },
    {
      title: 'Weekly Attendance',
      value: '89%',
      icon: <ChurchIcon sx={{ fontSize: 30 }} />,
      trend: '5% increase',
      color: 'warning'
    },
    {
      title: 'Upcoming Events',
      value: '17',
      icon: <CalendarIcon sx={{ fontSize: 30 }} />,
      trend: '3 this week',
      color: 'info'
    },
  ];

  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {stats.map((stat, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <StatCard {...stat} />
        </Grid>
      ))}
    </Grid>
  );
};

export default StatsCards;