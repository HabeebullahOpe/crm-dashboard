import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  Button,
  Tabs,
  Tab,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Paper
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Home as HomeIcon,
  CalendarToday as CalendarIcon,
  FamilyRestroom as FamilyIcon,
  AttachMoney as MoneyIcon,
  Church as ChurchIcon,
  History as HistoryIcon,
  Note as NoteIcon,
  TrendingUp as TrendingUpIcon
} from '@mui/icons-material';
import { members } from '../data/mockData';

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [member, setMember] = useState(null);

  useEffect(() => {
    // Find member by ID or use first member as demo
    const foundMember = members.find(m => m.id === parseInt(id));
    setMember(foundMember || members[0]);
  }, [id]);

  if (!member) return <div>Loading...</div>;

  const donationHistory = [
    { id: 1, date: 'Dec 29, 2024', amount: 500, type: 'Tithe', status: 'Completed' },
    { id: 2, date: 'Dec 15, 2024', amount: 250, type: 'Offering', status: 'Completed' },
    { id: 3, date: 'Nov 30, 2024', amount: 1000, type: 'Building Fund', status: 'Completed' },
    { id: 4, date: 'Nov 15, 2024', amount: 500, type: 'Tithe', status: 'Completed' },
  ];

  const attendanceRecords = [
    { id: 1, date: 'Dec 24, 2024', service: 'Christmas Eve', status: 'Present' },
    { id: 2, date: 'Dec 17, 2024', service: 'Sunday Service', status: 'Present' },
    { id: 3, date: 'Dec 10, 2024', service: 'Sunday Service', status: 'Absent' },
    { id: 4, date: 'Dec 3, 2024', service: 'Sunday Service', status: 'Present' },
  ];

  const familyMembers = [
    { name: 'Sarah Smith', relationship: 'Spouse', status: 'Active' },
    { name: 'Emily Smith', relationship: 'Daughter', status: 'Active' },
    { name: 'Michael Smith', relationship: 'Son', status: 'Active' },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Back Button */}
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/members')}
        sx={{ mb: 3 }}
      >
        Back to Members
      </Button>

      {/* Profile Header */}
      <Card sx={{ borderRadius: 3, boxShadow: 3, mb: 3 }}>
        <CardContent>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={3} sx={{ textAlign: 'center' }}>
              <Avatar
                sx={{
                  width: 120,
                  height: 120,
                  mx: 'auto',
                  mb: 2,
                  bgcolor: '#1a237e',
                  fontSize: '2.5rem'
                }}
              >
                {member.avatar}
              </Avatar>
              <Chip
                label={member.status}
                color={member.status === 'Active' ? 'success' : 'default'}
                size="small"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                {member.name}
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {member.role}
              </Typography>
              
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 2 }}>
                <Chip icon={<EmailIcon />} label={member.email} variant="outlined" />
                <Chip icon={<PhoneIcon />} label={member.phone} variant="outlined" />
                <Chip icon={<CalendarIcon />} label={`Joined: ${member.joinDate}`} variant="outlined" />
              </Box>
            </Grid>

            <Grid item xs={12} md={3}>
              <Box sx={{ textAlign: 'right' }}>
                <Button
                  variant="contained"
                  startIcon={<EditIcon />}
                  sx={{ mb: 2, bgcolor: '#1a237e' }}
                >
                  Edit Profile
                </Button>
                <Button variant="outlined" sx={{ mb: 2 }}>
                  Send Message
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', py: 2, borderRadius: 3 }}>
            <Typography variant="h4" fontWeight="bold" color="primary">
              {member.attendance}%
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Attendance Rate
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', py: 2, borderRadius: 3 }}>
            <Typography variant="h4" fontWeight="bold" color="success.main">
              ${member.totalDonations.toLocaleString()}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Donated
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', py: 2, borderRadius: 3 }}>
            <Typography variant="h4" fontWeight="bold" color="warning.main">
              42
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Events Attended
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ textAlign: 'center', py: 2, borderRadius: 3 }}>
            <Typography variant="h4" fontWeight="bold" color="info.main">
              24
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Months Active
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Paper sx={{ borderRadius: 3, mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab icon={<HomeIcon />} label="Personal Info" />
          <Tab icon={<MoneyIcon />} label="Donation History" />
          <Tab icon={<HistoryIcon />} label="Attendance" />
          <Tab icon={<FamilyIcon />} label="Family" />
          <Tab icon={<NoteIcon />} label="Notes" />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {/* Tab 1: Personal Info */}
          {activeTab === 0 && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card sx={{ borderRadius: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Contact Information
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemAvatar>
                          <EmailIcon color="primary" />
                        </ListItemAvatar>
                        <ListItemText primary="Email" secondary={member.email} />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar>
                          <PhoneIcon color="primary" />
                        </ListItemAvatar>
                        <ListItemText primary="Phone" secondary={member.phone} />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar>
                          <HomeIcon color="primary" />
                        </ListItemAvatar>
                        <ListItemText primary="Address" secondary={member.address} />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card sx={{ borderRadius: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Church Information
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemAvatar>
                          <CalendarIcon color="primary" />
                        </ListItemAvatar>
                        <ListItemText primary="Member Since" secondary={member.joinDate} />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar>
                          <ChurchIcon color="primary" />
                        </ListItemAvatar>
                        <ListItemText 
                          primary="Baptism Status" 
                          secondary={
                            <Chip
                              label={member.baptism}
                              size="small"
                              color={member.baptism.includes('Baptized') ? 'success' : 'default'}
                            />
                          }
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar>
                          <TrendingUpIcon color="primary" />
                        </ListItemAvatar>
                        <ListItemText primary="Last Visit" secondary={member.lastVisit} />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Tab 2: Donation History */}
          {activeTab === 1 && (
            <Card sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Donation History
                </Typography>
                <List>
                  {donationHistory.map((donation) => (
                    <ListItem
                      key={donation.id}
                      sx={{
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        '&:last-child': { borderBottom: 'none' }
                      }}
                    >
                      <ListItemText
                        primary={`$${donation.amount} - ${donation.type}`}
                        secondary={donation.date}
                      />
                      <Chip
                        label={donation.status}
                        color={donation.status === 'Completed' ? 'success' : 'warning'}
                        size="small"
                      />
                    </ListItem>
                  ))}
                </List>
                <Button variant="outlined" sx={{ mt: 2 }}>
                  View All Donations
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Tab 3: Attendance */}
          {activeTab === 2 && (
            <Card sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Attendance Records
                </Typography>
                <List>
                  {attendanceRecords.map((record) => (
                    <ListItem
                      key={record.id}
                      sx={{
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        '&:last-child': { borderBottom: 'none' }
                      }}
                    >
                      <ListItemText
                        primary={record.service}
                        secondary={record.date}
                      />
                      <Chip
                        label={record.status}
                        color={record.status === 'Present' ? 'success' : 'error'}
                        size="small"
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          )}

          {/* Tab 4: Family */}
          {activeTab === 3 && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card sx={{ borderRadius: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Family Members
                    </Typography>
                    <List>
                      {familyMembers.map((family, index) => (
                        <ListItem key={index}>
                          <ListItemAvatar>
                            <Avatar sx={{ bgcolor: '#1a237e' }}>
                              {family.name.charAt(0)}
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={family.name}
                            secondary={`${family.relationship} • ${family.status}`}
                          />
                        </ListItem>
                      ))}
                    </List>
                    <Button variant="outlined" sx={{ mt: 2 }}>
                      Add Family Member
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ borderRadius: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Family Notes
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {member.family}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Tab 5: Notes */}
          {activeTab === 4 && (
            <Card sx={{ borderRadius: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6">
                    Member Notes
                  </Typography>
                  <Button variant="contained" size="small">
                    Add Note
                  </Button>
                </Box>
                <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                  <Typography variant="body2">
                    <strong>Pastor's Note (Dec 2024):</strong> John has been actively participating in our community outreach programs. Shows great leadership potential.
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Added by Pastor Mike on Dec 20, 2024
                  </Typography>
                </Paper>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="body2">
                    <strong>Volunteer Coordinator Note:</strong> Regularly volunteers for Sunday school. Very reliable.
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Added by Sarah Johnson on Nov 15, 2024
                  </Typography>
                </Paper>
              </CardContent>
            </Card>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default Profile;