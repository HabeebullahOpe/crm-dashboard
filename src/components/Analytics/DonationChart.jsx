import React from 'react';
import { Card, CardContent, Typography, Box, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const DonationChart = () => {
  const data = [
    { month: 'Jan', tithe: 3200, offering: 800, building: 0 },
    { month: 'Feb', tithe: 2800, offering: 700, building: 0 },
    { month: 'Mar', tithe: 4000, offering: 1000, building: 0 },
    { month: 'Apr', tithe: 2300, offering: 480, building: 0 },
    { month: 'May', tithe: 3200, offering: 690, building: 0 },
    { month: 'Jun', tithe: 2000, offering: 390, building: 0 },
    { month: 'Jul', tithe: 2800, offering: 690, building: 0 },
    { month: 'Aug', tithe: 3500, offering: 700, building: 0 },
    { month: 'Sep', tithe: 3200, offering: 600, building: 0 },
    { month: 'Oct', tithe: 4000, offering: 1100, building: 0 },
    { month: 'Nov', tithe: 3800, offering: 1000, building: 0 },
    { month: 'Dec', tithe: 4500, offering: 1000, building: 0 },
  ];

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Donation Trends
          </Typography>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>View</InputLabel>
            <Select label="View" defaultValue="year">
              <MenuItem value="month">Monthly</MenuItem>
              <MenuItem value="quarter">Quarterly</MenuItem>
              <MenuItem value="year">Yearly</MenuItem>
            </Select>
          </FormControl>
        </Box>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="tithe" 
              stroke="#8884d8" 
              strokeWidth={2}
              name="Tithe"
              dot={{ r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="offering" 
              stroke="#82ca9d" 
              strokeWidth={2}
              name="Offering"
              dot={{ r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="building" 
              stroke="#ffc658" 
              strokeWidth={2}
              name="Building Fund"
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default DonationChart;