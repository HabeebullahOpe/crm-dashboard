import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const AttendanceChart = () => {
  const data = [
    { service: 'Morning', attendance: 320, capacity: 350, percentage: 91 },
    { service: 'Evening', attendance: 280, capacity: 350, percentage: 80 },
    { service: 'Midweek', attendance: 180, capacity: 250, percentage: 72 },
    { service: 'Youth', attendance: 95, capacity: 120, percentage: 79 },
    { service: 'Children', attendance: 65, capacity: 80, percentage: 81 },
  ];

  const getColor = (percentage) => {
    if (percentage >= 90) return '#4CAF50';
    if (percentage >= 75) return '#FF9800';
    return '#f44336';
  };

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Service Attendance
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Last week attendance by service type
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="service" />
            <YAxis />
            <Tooltip 
              formatter={(value, name) => {
                if (name === 'attendance') return [value, 'Attendance'];
                if (name === 'percentage') return [`${value}%`, 'Capacity'];
                return [value, name];
              }}
              labelFormatter={(label) => `${label} Service`}
            />
            <Bar dataKey="attendance" name="Attendance">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.percentage)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 12, height: 12, bgcolor: '#4CAF50', borderRadius: '50%' }} />
            <Typography variant="caption">≥ 90%</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 12, height: 12, bgcolor: '#FF9800', borderRadius: '50%' }} />
            <Typography variant="caption">75-89%</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 12, height: 12, bgcolor: '#f44336', borderRadius: '50%' }} />
            <Typography variant="caption">&lt; 75%</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default AttendanceChart;