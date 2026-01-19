import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { BsMenuButtonWideFill } from "react-icons/bs";

import { Link } from 'react-router-dom';

const Header = () => {
  return (
    // box means div
     <Box sx={{ flexGrow: 1 }}>
        {/* sx=style */}
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
          <BsMenuButtonWideFill />
          </IconButton>
          {/* typografy for element */}
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Resume Builder
          </Typography>
          <Box>
          <Link className='text-light btn btn-danger' to={"/history"} > History </Link>
          </Box>
          <Tooltip title="Our Resume Builder is designed to help individuals create professional, well-structured resumes with ease. We focus on simplicity, customization, and modern design, ensuring that every user can highlight their skills, experience, and achievements effectively. Whether you’re a student, a fresher, or a working professional, our tool provides an effortless way to craft a resume that stands out." placement="bottom-start">
            <Button className='bg-warning ms-2 text-light'>About</Button>
          </Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header