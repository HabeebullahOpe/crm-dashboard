import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  Box,
  Chip,
  Button
} from '@mui/material';
import { CalendarToday as CalendarIcon, Add as AddIcon } from '@mui/icons-material';

const UpcomingEvents = () => {
  const events = [
    {
      id: 1,
      title: "New Year's Service",
      date: 'Jan 1',
      time: '10:00 AM',
      location: 'Main Sanctuary',
      attendees: 58,
      type: 'primary'
    },
    {
      id: 2,
      title: 'Youth Bible Study',
      date: 'Jan 5',
      time: '6:00 PM',
      location: 'Youth Hall',
      attendees: 24,
      type: 'success'
    },
    {
      id: 3,
      title: 'Leadership Meeting',
      date: 'Jan 7',
      time: '7:00 PM',
      location: 'Conference Room',
      attendees: 12,
      type: 'info'
    },
  ];

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" fontWeight="bold">
            Upcoming Events
          </Typography>
          <Button startIcon={<AddIcon />} size="small" variant="outlined">
            Add Event
          </Button>
        </Box>

        <List>
          {events.map((event) => (
            <ListItem 
              key={event.id}
              sx={{ 
                px: 0,
                py: 2,
                borderBottom: '1px solid',
                borderColor: 'divider',
                '&:last-child': { borderBottom: 'none' }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, width: '100%' }}>
                <Box sx={{ 
                  textAlign: 'center',
                  bgcolor: `${event.type}.light`,
                  color: `${event.type}.main`,
                  borderRadius: 2,
                  p: 1,
                  minWidth: 60
                }}>
                  <Typography variant="h6" fontWeight="bold">
                    {event.date.split(' ')[0]}
                  </Typography>
                  <Typography variant="caption" sx={{ textTransform: 'uppercase' }}>
                    {event.date.split(' ')[1]}
                  </Typography>
                </Box>
                
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body1" fontWeight="medium" gutterBottom>
                    {event.title}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <CalendarIcon sx={{ fontSize: 14, opacity: 0.7 }} />
                    <Typography variant="caption" color="text.secondary">
                      {event.time} • {event.location}
                    </Typography>
                  </Box>
                  <Chip 
                    label={`${event.attendees} attending`}
                    size="small"
                    color={event.type}
                  />
                </Box>
              </Box>
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default UpcomingEvents;