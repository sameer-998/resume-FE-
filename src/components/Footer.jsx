import React from 'react'
import { SlEnvolopeLetter } from "react-icons/sl";
import { IoMdPhonePortrait } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { Box } from '@mui/material';

const Footer = () => {
  return (
    <Box className='bg-primary text-center  text-light '>
        <h4>Contact us</h4>
        <p><SlEnvolopeLetter /> smohdsamer99@gmail.com</p>
        <p><IoMdPhonePortrait /> 8787561624</p>


        <h4>contact with us</h4>
        <h5> <FaWhatsapp /> <FaInstagram /> <FaLinkedin /></h5>
        <p>Desghned bulid with ❤️ using React</p>
    </Box>
  )
}

export default Footer