import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Box,
  Chip
} from '@mui/material';
import { TrendingUp as TrendingUpIcon } from '@mui/icons-material';

const TopContributors = () => {
  const contributors = [
    {
      id: 1,
      name: 'Heftysammich Slime',
      amount: 12500,
      rank: 1,
      avatar: 'HS'
    },
    {
      id: 2,
      name: 'Mauii Paws',
      amount: 9800,
      rank: 2,
      avatar: 'MP'
    },
    {
      id: 3,
      name: 'Emrak Fugitive',
      amount: 8300,
      rank: 3,
      avatar: 'EF'
    },
    {
      id: 4,
      name: 'Carlos Slug',
      amount: 7500,
      rank: 4,
      avatar: 'CS'
    },
    {
      id: 5,
      name: 'Erlin Halland',
      amount: 6200,
      rank: 5,
      avatar: 'MB'
    },
  ];

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h6" fontWeight="bold">
            Top Contributors
          </Typography>
          <Chip 
            icon={<TrendingUpIcon />}
            label="This Year"
            size="small"
            color="primary"
          />
        </Box>

        <List>
          {contributors.map((contributor) => (
            <ListItem 
              key={contributor.id}
              sx={{ 
                px: 0,
                py: 1.5,
                borderBottom: '1px solid',
                borderColor: 'divider',
                '&:last-child': { borderBottom: 'none' }
              }}
            >
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                width: '100%'
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Chip 
                    label={`#${contributor.rank}`}
                    size="small"
                    color={contributor.rank <= 3 ? 'primary' : 'default'}
                    sx={{ width: 40 }}
                  />
                  <Avatar sx={{ bgcolor: '#1a237e' }}>
                    {contributor.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      {contributor.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Total: ${contributor.amount.toLocaleString()}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body2" fontWeight="bold" color="success.main">
                  ${(contributor.amount / 1000).toFixed(1)}k
                </Typography>
              </Box>
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default TopContributors;