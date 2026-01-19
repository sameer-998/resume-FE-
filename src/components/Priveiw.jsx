import React, { useEffect } from "react";
import Paper from "@mui/material/Paper";
import { Box, Button, Container, Divider, Typography } from "@mui/material";
import { MdSimCardDownload } from "react-icons/md";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const Priveiw = ({ resumeData, isfinishclick ,isFromHistory }) => {
  const onDowload = async () => {
    // GET THE paper element using dom method
    let element = document.getElementById(
      resumeData.id ? resumeData.id : "paperEL"
    );
    // create a canva (image) of that element ,htmlcanvas return a promisee so handle with asyn await -sacale-2 is for for incrasing the resolution of the image.
    let canvas = await html2canvas(element, { scale: 2 });

    let imageData = canvas.toDataURL("image/png");
    console.log(imageData);

    let pdf = new jsPDF("p", "mm", "a4");

    let pdfwidth = pdf.internal.pageSize.getHeight();

    let pdfHeight = (canvas.height * pdfwidth) / canvas.width;

    pdf.addImage(imageData, "png", 0, 0, pdfwidth, pdfHeight);

    pdf.save("resume.pdf");
  };

  useEffect(()=>{
    if (isfinishclick) {
      onDowload()
    }
  },[isfinishclick])

  return (
    <>
      <Container>
        <Box>
          {isfinishclick && (
            <button onClick={onDowload} className="btn fs-4">
              <MdSimCardDownload />
              Dowload Resume{" "}
            </button>


          )}

          {
            isFromHistory&&(
                <button onClick={onDowload} className="btn fs-4">
              <MdSimCardDownload />
              Dowload Resume{" "}
            </button>
            )
          }
        </Box>
        <Paper
          id={resumeData.id ? resumeData.id : "paperEL"}
          elevation={12}
          className="p-5 text-center"
        >
          <Typography variant="h5">{resumeData.fullName}</Typography>
          <Typography color="blue">{resumeData.jobTitle}</Typography>
          <Typography>
            {resumeData.jobLocation}|{resumeData.email}|{resumeData.phNo}{" "}
          </Typography>
          <Typography>
            <a href={resumeData.gitLink} target="-_blank">
              {resumeData.gitLink}
            </a>
            |{" "}
            <a href={resumeData.linkedinLink} target="-_blank">
              {resumeData.linkedinLink}
            </a>
            |
            <a href={resumeData.portfolioLink} target="-_blank">
              {resumeData.portfolioLink}
            </a>
          </Typography>

          <Divider className="mt-4">
            <Typography variant="h6">Summary</Typography>
          </Divider>
          <Typography>{resumeData.summary}</Typography>

          <Divider className="mt-4">
            <Typography variant="h6">Education</Typography>
          </Divider>
          <Typography variant="h5">{resumeData.courseName}</Typography>
          <Typography>
            {resumeData.collegeName}|{resumeData.university}|{resumeData.yop}
          </Typography>
          <Divider>
            <Typography variant="h6">Professional Experience</Typography>
          </Divider>

          <Typography variant="h5">{resumeData.jobName}</Typography>
          <Typography>
            {resumeData.companyName}|{resumeData.companyLocation}|
            {resumeData.jobDuration}
          </Typography>

          <Divider>
            <Typography variant="h6">skills</Typography>
          </Divider>

          {resumeData.skills.length > 0 && (
            <Box className="d-flex gap-3 mt-3">
              {resumeData.skills.map((eachskills) => (
                <Button variant="outlined">{eachskills}</Button>
              ))}
            </Box>
          )}
        </Paper>
      </Container>
    </>
  );
};

export default Priveiw;
