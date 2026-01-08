import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Chip,
  IconButton
} from '@mui/material';
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';

const MemberCard = ({ member }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    console.log('Navigating to profile:', member.id);
    navigate(`/profile/${member.id}`);
  };

  return (
    <Card 
      sx={{ 
        maxWidth: 345, 
        m: 2, 
        borderRadius: 3, 
        boxShadow: 3,
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6
        }
      }}
      onClick={handleClick}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar 
            sx={{ 
              width: 60, 
              height: 60, 
              mr: 2, 
              bgcolor: '#1a237e',
              fontSize: '1.5rem'
            }} 
          >
            {member.avatar || member.name.charAt(0)}
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6">{member.name}</Typography>
            <Typography color="textSecondary">{member.role}</Typography>
          </Box>
          <IconButton size="small">
            <ArrowForwardIcon />
          </IconButton>
        </Box>
        
        <Box sx={{ mb: 2 }}>
          <Chip 
            icon={<EmailIcon />} 
            label={member.email}
            size="small"
            sx={{ mr: 1, mb: 1 }}
            onClick={(e) => {
              e.stopPropagation();
              window.open(`mailto:${member.email}`, '_blank');
            }}
          />
          <Chip 
            icon={<PhoneIcon />} 
            label={member.phone}
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              window.open(`tel:${member.phone}`, '_blank');
            }}
          />
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Typography variant="caption">Attendance</Typography>
            <Typography variant="h6">{member.attendance}%</Typography>
          </Box>
          <Box>
            <Typography variant="caption">Donations</Typography>
            <Typography variant="h6">${member.totalDonations}</Typography>
          </Box>
          <Box>
            <Typography variant="caption">Last Visit</Typography>
            <Typography variant="body2">{member.lastVisit}</Typography>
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