// src/components/Members/MemberCard.jsx
import React from 'react';
import { Card, CardContent, Typography, Avatar, Box, Chip } from '@mui/material';
import { Person, Email, Phone } from '@mui/icons-material';

const MemberCard = ({ member }) => {
  return (
    <Card sx={{ maxWidth: 345, m: 2, borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ width: 60, height: 60, mr: 2 }} src={member.avatar}>
            {member.name.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="h6">{member.name}</Typography>
            <Typography color="textSecondary">{member.role}</Typography>
          </Box>
        </Box>
        
        <Box sx={{ mb: 2 }}>
          <Chip 
            icon={<Email />} 
            label={member.email}
            size="small"
            sx={{ mr: 1, mb: 1 }}
          />
          <Chip 
            icon={<Phone />} 
            label={member.phone}
            size="small"
          />
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Typography variant="caption">Attendance</Typography>
            <Typography variant="h6">{member.attendance}%</Typography>
          </Box>
          <Box>
            <Typography variant="caption">Total Donations</Typography>
            <Typography variant="h6">${member.totalDonations}</Typography>
          </Box>
          <Box>
            <Typography variant="caption">Last Visit</Typography>
            <Typography variant="h6">{member.lastVisit}</Typography>
          </Box>
        </Box>
        
        <Chip 
          label={member.status}
          color={member.status === 'Active' ? 'success' : 'default'}
          size="small"
        />
      </CardContent>
    </Card>
  );
};

export default MemberCard;