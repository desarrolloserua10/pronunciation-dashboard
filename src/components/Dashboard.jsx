import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardActionArea,
  Box,
  LinearProgress,
  Divider,
  Paper
} from '@mui/material';
import BookIcon from '@mui/icons-material/Book';
import AudioPlayer from './AudioPlayer';

// Mock data - in a real app, this would come from localStorage or a database
const mockModules = [
  { id: 1, title: 'Vowel Sounds', lessons: 12, completed: 5 },
  { id: 2, title: 'Consonant Sounds', lessons: 15, completed: 2 },
  { id: 3, title: 'Stress Patterns', lessons: 8, completed: 0 },
  { id: 4, title: 'Intonation', lessons: 10, completed: 1 },
  { id: 5, title: 'Connected Speech', lessons: 9, completed: 0 },
  { id: 6, title: 'Rhythm', lessons: 7, completed: 0 },
];

const recentAudio = {
  title: "Distinguishing 'th' sounds",
  module: "Consonant Sounds",
  src: null // In a real app, this would be the path to the audio file
};

const Dashboard = () => {
  const [modules, setModules] = useState([]);
  const [recentActivity, setRecentActivity] = useState(null);
  
  useEffect(() => {
    // In a real app, we would fetch this data from localStorage or an API
    setModules(mockModules);
    setRecentActivity(recentAudio);
  }, []);

  const getTotalProgress = () => {
    if (modules.length === 0) return 0;
    
    const totalLessons = modules.reduce((sum, module) => sum + module.lessons, 0);
    const completedLessons = modules.reduce((sum, module) => sum + module.completed, 0);
    
    return (completedLessons / totalLessons) * 100;
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Welcome to Your Pronunciation Dashboard
      </Typography>
      
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Overall Progress
        </Typography>
        <LinearProgress 
          variant="determinate" 
          value={getTotalProgress()} 
          sx={{ height: 10, borderRadius: 5, mb: 1 }}
        />
        <Typography variant="body2" color="text.secondary">
          {getTotalProgress().toFixed(1)}% Complete
        </Typography>
      </Paper>
      
      {recentActivity && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" gutterBottom>
            Continue Learning
          </Typography>
          <Paper elevation={3} sx={{ p: 2 }}>
            <Typography variant="subtitle1">
              {recentActivity.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              From: {recentActivity.module}
            </Typography>
            <AudioPlayer audioSrc={recentActivity.src} />
          </Paper>
        </Box>
      )}
      
      <Divider sx={{ my: 4 }} />
      
      <Typography variant="h6" gutterBottom>
        Your Modules
      </Typography>
      
      <Grid container spacing={3}>
        {modules.map((module) => (
          <Grid item xs={12} sm={6} md={4} key={module.id}>
            <Card className="module-card">
              <CardActionArea component={Link} to={`/module/${module.id}`}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <BookIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="h6" component="div">
                      {module.title}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {module.lessons} lessons
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={(module.completed / module.lessons) * 100} 
                    sx={{ height: 6, borderRadius: 3 }}
                  />
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {module.completed} of {module.lessons} completed
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;
