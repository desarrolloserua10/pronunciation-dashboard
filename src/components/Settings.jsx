import React, { useState } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Button, 
  Divider,
  TextField,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Alert,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FolderIcon from '@mui/icons-material/Folder';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';

const Settings = () => {
  const [audioDirectory, setAudioDirectory] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [repeatCount, setRepeatCount] = useState('1');
  const [savedSettings, setSavedSettings] = useState(false);
  
  // In a real app, you would load these from localStorage or a database
  const [modules, setModules] = useState([
    { id: 1, title: 'Vowel Sounds', audioCount: 12 },
    { id: 2, title: 'Consonant Sounds', audioCount: 15 },
    { id: 3, title: 'Stress Patterns', audioCount: 8 },
    { id: 4, title: 'Intonation', audioCount: 10 },
    { id: 5, title: 'Connected Speech', audioCount: 9 },
    { id: 6, title: 'Rhythm', audioCount: 7 },
  ]);

  const handleSaveSettings = () => {
    // In a real app, you would save these to localStorage or a database
    console.log('Saving settings:', { audioDirectory, darkMode, autoPlay, repeatCount });
    setSavedSettings(true);
    
    // Reset the notification after 3 seconds
    setTimeout(() => {
      setSavedSettings(false);
    }, 3000);
  };

  const handleDeleteModule = (moduleId) => {
    // Filter out the module to delete
    const updatedModules = modules.filter(module => module.id !== moduleId);
    setModules(updatedModules);
  };

  const handleBrowseDirectory = () => {
    // This is where you would implement a directory picker
    // Since we can't directly access the file system in the browser,
    // in a real app this would require a different approach
    alert('In a real application, this would open a directory picker dialog.');
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      
      {savedSettings && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Settings saved successfully!
        </Alert>
      )}
      
      <Stack spacing={3}>
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Audio Files
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'flex-end', mb: 2 }}>
            <TextField
              label="Audio Files Directory"
              value={audioDirectory}
              onChange={(e) => setAudioDirectory(e.target.value)}
              fullWidth
              margin="normal"
              helperText="Directory where your downloaded audio files are stored"
            />
            <Button 
              variant="contained" 
              startIcon={<FolderIcon />}
              onClick={handleBrowseDirectory}
              sx={{ ml: 1, mb: 2 }}
            >
              Browse
            </Button>
          </Box>
          
          <Typography variant="body2" color="text.secondary" paragraph>
            Organize your audio files in folders named after each module for better organization.
          </Typography>
        </Paper>
        
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Playback Settings
          </Typography>
          
          <FormControlLabel
            control={
              <Switch
                checked={autoPlay}
                onChange={(e) => setAutoPlay(e.target.checked)}
                color="primary"
              />
            }
            label="Auto-play next audio"
          />
          
          <Box sx={{ mt: 2 }}>
            <TextField
              label="Default Repeat Count"
              type="number"
              value={repeatCount}
              onChange={(e) => setRepeatCount(e.target.value)}
              inputProps={{ min: 1, max: 10 }}
              helperText="Number of times to automatically repeat each audio"
            />
          </Box>
        </Paper>
        
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Appearance
          </Typography>
          
          <FormControlLabel
            control={
              <Switch
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                color="primary"
              />
            }
            label="Dark Mode"
          />
          <Typography variant="body2" color="text.secondary">
            Switch between light and dark theme
          </Typography>
        </Paper>
        
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">Manage Modules</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <List>
              {modules.map((module) => (
                <ListItem key={module.id} divider>
                  <ListItemText
                    primary={module.title}
                    secondary={`${module.audioCount} audio files`}
                  />
                  <ListItemSecondaryAction>
                    <IconButton 
                      edge="end" 
                      aria-label="delete"
                      onClick={() => handleDeleteModule(module.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>
        
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
          <Button 
            variant="contained" 
            color="primary" 
            startIcon={<SaveIcon />}
            onClick={handleSaveSettings}
          >
            Save Settings
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};

export default Settings;
