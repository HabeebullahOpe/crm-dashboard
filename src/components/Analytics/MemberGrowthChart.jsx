import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MemberGrowthChart = () => {
  const data = [
    { month: 'Jan', members: 320, new: 12 },
    { month: 'Feb', members: 328, new: 8 },
    { month: 'Mar', members: 335, new: 7 },
    { month: 'Apr', members: 340, new: 5 },
    { month: 'May', members: 342, new: 2 },
    { month: 'Jun', members: 345, new: 3 },
    { month: 'Jul', members: 350, new: 5 },
    { month: 'Aug', members: 352, new: 2 },
    { month: 'Sep', members: 355, new: 3 },
    { month: 'Oct', members: 360, new: 5 },
    { month: 'Nov', members: 365, new: 5 },
    { month: 'Dec', members: 370, new: 5 },
  ];

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, mt: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Member Growth Trend
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Total membership growth over the past year
        </Typography>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => [value, 'Members']} />
            <Area 
              type="monotone" 
              dataKey="members" 
              stroke="#8884d8" 
              fill="#8884d8" 
              fillOpacity={0.3}
              name="Total Members"
            />
            <Area 
              type="monotone" 
              dataKey="new" 
              stroke="#82ca9d" 
              fill="#82ca9d" 
              fillOpacity={0.3}
              name="New Members"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default MemberGrowthChart;