import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Typography, 
  Box, 
  Paper, 
  List, 
  ListItem, 
  ListItemText, 
  ListItemIcon,
  ListItemButton,
  Divider,
  Chip,
  LinearProgress,
  IconButton,
  Stack,
  Alert
} from '@mui/material';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import AudioPlayer from './AudioPlayer';

// Mock data - in a real app, this would come from localStorage or a database
const mockModuleData = {
  1: {
    id: 1,
    title: 'Vowel Sounds',
    description: 'Master the American English vowel sounds to improve clarity and reduce accent.',
    lessons: [
      { id: 1, title: 'Introduction to Vowels', completed: true, audioSrc: null },
      { id: 2, title: 'The "ee" Sound (/i/)', completed: true, audioSrc: null },
      { id: 3, title: 'The "i" Sound (/ɪ/)', completed: true, audioSrc: null },
      { id: 4, title: 'The "eh" Sound (/ɛ/)', completed: true, audioSrc: null },
      { id: 5, title: 'The "ae" Sound (/æ/)', completed: true, audioSrc: null },
      { id: 6, title: 'The "ah" Sound (/ɑ/)', completed: false, audioSrc: null },
      { id: 7, title: 'The "uh" Sound (/ʌ/)', completed: false, audioSrc: null },
      { id: 8, title: 'The "oo" Sound (/u/)', completed: false, audioSrc: null },
      { id: 9, title: 'The "oo" Sound (/ʊ/)', completed: false, audioSrc: null },
      { id: 10, title: 'The "oh" Sound (/o/)', completed: false, audioSrc: null },
      { id: 11, title: 'Diphthongs', completed: false, audioSrc: null },
      { id: 12, title: 'Vowel Practice', completed: false, audioSrc: null },
    ]
  },
  2: {
    id: 2,
    title: 'Consonant Sounds',
    description: 'Learn to pronounce challenging consonant sounds in American English.',
    lessons: [
      { id: 1, title: 'Introduction to Consonants', completed: true, audioSrc: null },
      { id: 2, title: 'The "th" Sounds (/θ/ and /ð/)', completed: true, audioSrc: null },
      { id: 3, title: 'The "r" Sound (/r/)', completed: false, audioSrc: null },
      // More lessons would be here
    ]
  }
};

const ModuleDetail = () => {
  const { id } = useParams();
  const [module, setModule] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // In a real app, we would fetch this data from localStorage or an API
    const moduleData = mockModuleData[id];
    if (moduleData) {
      setModule(moduleData);
      // Find the first incomplete lesson or select the first one
      const firstIncomplete = moduleData.lessons.find(lesson => !lesson.completed);
      setSelectedLesson(firstIncomplete || moduleData.lessons[0]);
    }
    setLoading(false);
  }, [id]);

  const handleLessonSelect = (lesson) => {
    setSelectedLesson(lesson);
  };

  const markAsCompleted = (lessonId) => {
    if (!module) return;
    
    // Update the module with the completed lesson
    const updatedLessons = module.lessons.map(lesson => 
      lesson.id === lessonId ? { ...lesson, completed: true } : lesson
    );
    
    setModule({ ...module, lessons: updatedLessons });
    
    // In a real app, we would save this to localStorage or an API
    console.log(`Marked lesson ${lessonId} as completed`);
  };

  if (loading) {
    return <LinearProgress />;
  }

  if (!module) {
    return (
      <Alert severity="error">
        Module not found. Please select a valid module.
      </Alert>
    );
  }

  const completedCount = module.lessons.filter(lesson => lesson.completed).length;
  const progressPercentage = (completedCount / module.lessons.length) * 100;

  return (
    <Box>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <IconButton component={Link} to="/">
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4">
          {module.title}
        </Typography>
      </Stack>
      
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="body1" paragraph>
          {module.description}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Typography variant="body2" sx={{ mr: 2 }}>
            Progress: {completedCount} of {module.lessons.length} lessons completed
          </Typography>
          <Chip 
            label={`${progressPercentage.toFixed(0)}%`}
            color={progressPercentage === 100 ? "success" : "primary"}
            size="small"
          />
        </Box>
        <LinearProgress 
          variant="determinate" 
          value={progressPercentage} 
          sx={{ height: 8, borderRadius: 4 }}
        />
      </Paper>
      
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        {/* Lessons list */}
        <Paper elevation={2} sx={{ flex: 1, maxWidth: { md: 320 } }}>
          <List component="nav" dense>
            <ListItem>
              <ListItemText 
                primary="Lessons" 
                primaryTypographyProps={{ fontWeight: 'bold' }} 
              />
            </ListItem>
            <Divider />
            
            {module.lessons.map((lesson) => (
              <React.Fragment key={lesson.id}>
                <ListItemButton 
                  selected={selectedLesson?.id === lesson.id}
                  onClick={() => handleLessonSelect(lesson)}
                >
                  <ListItemIcon>
                    {lesson.completed ? (
                      <CheckCircleIcon color="success" />
                    ) : (
                      <RadioButtonUncheckedIcon />
                    )}
                  </ListItemIcon>
                  <ListItemText primary={lesson.title} />
                  <PlayCircleOutlineIcon color="primary" />
                </ListItemButton>
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </Paper>
        
        {/* Lesson content */}
        {selectedLesson && (
          <Paper elevation={2} sx={{ flex: 2, p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {selectedLesson.title}
            </Typography>
            
            <AudioPlayer 
              audioSrc={selectedLesson.audioSrc} 
              title={selectedLesson.title}
            />
            
            <Box sx={{ mt: 3 }}>
              <Typography variant="body1" paragraph>
                This is where lesson instructions and text would appear. For now, this is placeholder content.
                In a real implementation, you would see:
              </Typography>
              
              <ul>
                <li>Detailed pronunciation instructions</li>
                <li>Example words and sentences</li>
                <li>Practice exercises</li>
                <li>Common mistakes to avoid</li>
              </ul>
              
              <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                <Chip
                  label={selectedLesson.completed ? "Completed" : "Mark as Completed"}
                  color={selectedLesson.completed ? "success" : "primary"}
                  onClick={() => !selectedLesson.completed && markAsCompleted(selectedLesson.id)}
                  disabled={selectedLesson.completed}
                  sx={{ cursor: selectedLesson.completed ? 'default' : 'pointer' }}
                />
              </Box>
            </Box>
          </Paper>
        )}
      </Box>
    </Box>
  );
};

export default ModuleDetail;
