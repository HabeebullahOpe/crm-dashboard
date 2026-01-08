import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ADD THIS
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Avatar,
  Typography,
  Box,
  Badge,
  IconButton,
  Divider
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Analytics as AnalyticsIcon,
  AccountBalance as DonationIcon,
  CalendarToday as CalendarIcon,
  Description as ReportIcon,
  Settings as SettingsIcon,
  Menu as MenuIcon,
  ChevronLeft as ChevronLeftIcon,
  Logout as LogoutIcon
} from '@mui/icons-material';

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate(); // ADD THIS

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard', badge: null },
    { text: 'Members', icon: <PeopleIcon />, path: '/members', badge: 350 },
    { text: 'Analytics', icon: <AnalyticsIcon />, path: '/analytics', badge: null },
    { text: 'Donations', icon: <DonationIcon />, path: '/donations', badge: 89 },
    { text: 'Events', icon: <CalendarIcon />, path: '/events', badge: null },
    { text: 'Reports', icon: <ReportIcon />, path: '/reports', badge: null },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings', badge: null },
  ];

  const drawerWidth = open ? 240 : 60;

  return (
    <>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#1a237e',
            color: 'white',
            transition: 'width 0.3s ease',
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {open && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar sx={{ bgcolor: 'white', color: '#1a237e' }}>
                <DashboardIcon />
              </Avatar>
              <Typography variant="h6" noWrap>
                Church CRM
              </Typography>
            </Box>
          )}
          <IconButton onClick={() => setOpen(!open)} sx={{ color: 'white' }}>
            {open ? <ChevronLeftIcon /> : <MenuIcon />}
          </IconButton>
        </Box>

        <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />

        <List sx={{ mt: 2 }}>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => navigate(item.path)} // ADD THIS CLICK HANDLER
                sx={{
                  minHeight: 48,
                  justifyContent: open ? 'initial' : 'center',
                  px: 2.5,
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 0, mr: open ? 3 : 'auto', color: 'white' }}>
                  {item.badge ? (
                    <Badge badgeContent={item.badge} color="error">
                      {item.icon}
                    </Badge>
                  ) : (
                    item.icon
                  )}
                </ListItemIcon>
                {open && (
                  <>
                    <ListItemText primary={item.text} />
                  </>
                )}
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Box sx={{ mt: 'auto', p: 2 }}>
          <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)', mb: 2 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar
              sx={{ bgcolor: 'white', color: '#1a237e' }}
              src="https://ui-avatars.com/api/?name=Project+Manager&background=1a237e&color=fff"
            >
              PM
            </Avatar>
            {open && (
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="body2" fontWeight="bold">
                  Project Manager
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>
                  Admin
                </Typography>
              </Box>
            )}
            <IconButton sx={{ color: 'white' }} size="small">
              <LogoutIcon />
            </IconButton>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};

export default Sidebar;