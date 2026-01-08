import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  TextField,
  InputAdornment,
  Button,
  Chip,
  Paper
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Add as AddIcon
} from '@mui/icons-material';
import MemberCard from '../components/Members/MemberCard';
import { members } from '../data/mockData';

const Members = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { label: 'All Members', value: 'all', count: 350 },
    { label: 'Active', value: 'active', count: 289 },
    { label: 'New This Month', value: 'new', count: 12 },
    { label: 'Leaders', value: 'leaders', count: 24 },
    { label: 'Volunteers', value: 'volunteers', count: 45 },
  ];

  // Use the actual members data
  const filteredMembers = members.filter(member => {
    if (searchTerm) {
      return member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
             member.email.toLowerCase().includes(searchTerm.toLowerCase());
    }
    return true;
  });

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Church Members
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your congregation members and their information
        </Typography>
      </Box>

      {/* Search and Filter Bar */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
          <TextField
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ flexGrow: 1 }}
          />
          
          <Button
            startIcon={<FilterIcon />}
            variant="outlined"
          >
            Filter
          </Button>
          
          <Button
            startIcon={<AddIcon />}
            variant="contained"
            sx={{ bgcolor: '#1a237e' }}
          >
            Add Member
          </Button>
        </Box>

        {/* Filter Chips */}
        <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
          {filters.map((filter) => (
            <Chip
              key={filter.value}
              label={`${filter.label} (${filter.count})`}
              onClick={() => setSelectedFilter(filter.value)}
              color={selectedFilter === filter.value ? 'primary' : 'default'}
              variant={selectedFilter === filter.value ? 'filled' : 'outlined'}
            />
          ))}
        </Box>
      </Paper>

      {/* Members Grid */}
      <Grid container spacing={3}>
        {filteredMembers.map((member) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={member.id}>
            <MemberCard member={member} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Members;