import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Container from "@mui/material/Container";
import { addNewResumeAPI } from "../services/allapi";
import Swal from "sweetalert2";

const Steppercompnent = ({ resumeDtata, setresumeData, setfinishclick }) => {
  const handleFinishclick = async () => {
    try {
      if (
        resumeDtata.fullName == "" ||
        resumeDtata.jobTitle == "" ||
        resumeDtata.jobLocation == "" ||
        resumeDtata.email == "" ||
        resumeDtata.phNo == "" ||
        resumeDtata.gitLink == "" ||
        resumeDtata.linkedinLink == "" ||
        resumeDtata.portfolioLink == "" ||
        resumeDtata.courseName == "" ||
        resumeDtata.collegeName == "" ||
        resumeDtata.university == "" ||
        resumeDtata.yop == "" ||
        resumeDtata.jobName == "" ||
        resumeDtata.jobLocation == "" ||
        resumeDtata.jobDuration == "" ||
        resumeDtata.skills == [] ||
        resumeDtata.summary == ""
      ) {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "PLEASE FILL THE FORM",
          footer: '<a href="#">Why do I have this issue?</a>',
        });
      } else {
        let apiresponse = await addNewResumeAPI(resumeDtata);
        if (apiresponse.status == 201) {
          Swal.fire({
            title: "Good job!",
            text: "suscessfully added new resume",
            icon: "success",
          });
           setfinishclick(true)

          setTimeout(() => {
            setresumeData({
            fullName: "",
            jobTitle: "",
            jobLocation: "",
            email: "",
            phNo: "",
            gitLink: "",
            linkedinLink: "",
            portfolioLink: "",
            courseName: "",
            collegeName: "",
            university: "",
            yop: "",
            jobName: "",
            companyName: "",
            companyLocation: "",
            jobDuration: "",
            skills: [],
            summary: "",
          });
           setfinishclick(false)
          },2000);

         

          setActiveStep(0);
        } else {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
            footer: '<a href="#">Why do I have this issue?</a>',
          });
         
        }
      }
    } catch (error) {
      Swal.fire({
        title: "Failed",
        text: "Somthing went wrong",
        icon: "error",
      });
    }
  };

  const [skillinput, setskillinput] = React.useState("");

  const onaddSkill = (skill) => {
    if (resumeDtata.skills.includes(skill)) {
      alert("skill already include");
    } else {
      setresumeData({ ...resumeDtata, skills: [...resumeDtata.skills, skill] });
    }
  };

  console.log(resumeDtata);

  const steps = [
    "Basic Information",
    "Contacts Details",
    "Educational details",
    "Work Experience",
    "Skills & Certificates",
    "Summary & Sumit",
  ];

  const skillsugg = ["React", "Angular", "MongoDB", "Node"];

  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const renderform = () => {
    switch (activeStep) {
      case 0:
        return (
          <Box>
            <Typography variant="h4">PERSONAL DETAILS</Typography>
            <TextField
              //  onChange={(e)=>setresumeData(e.target.value)} :-not get the full object

              onChange={(e) =>
                setresumeData({ ...resumeDtata, fullName: e.target.value })
              }
              value={resumeDtata.fullName}
              className="w-100"
              id="standard-basic"
              label="FullName"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, jobTitle: e.target.value })
              }
              value={resumeDtata.jobTitle}
              className="w-100"
              id="standard-basic"
              label="Job Title"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, jobLocation: e.target.value })
              }
              value={resumeDtata.jobLocation}
              className="w-100"
              id="standard-basic"
              label="Location"
              variant="standard"
            />
          </Box>
        );
      case 1:
        return (
          <Box>
            <Typography variant="h4">Contact Details</Typography>
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, email: e.target.value })
              }
              value={resumeDtata.email}
              className="w-100"
              id="standard-basic"
              label="Email"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, phNo: e.target.value })
              }
              value={resumeDtata.phNo}
              className="w-100"
              id="standard-basic"
              label="Phone Number"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, gitLink: e.target.value })
              }
              value={resumeDtata.gitLink}
              className="w-100"
              id="standard-basic"
              label="Github Profile Link"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, linkedinLink: e.target.value })
              }
              value={resumeDtata.linkedinLink}
              className="w-100"
              id="standard-basic"
              label="Linkedin Profile Link"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, portfolioLink: e.target.value })
              }
              value={resumeDtata.portfolioLink}
              className="w-100"
              id="standard-basic"
              label="Protfolio Link"
              variant="standard"
            />
          </Box>
        );

      case 2:
        return (
          <Box>
            <Typography variant="h4">Educational Details</Typography>
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, courseName: e.target.value })
              }
              value={resumeDtata.courseName}
              className="w-100"
              id="standard-basic"
              label="Course Name"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, collegeName: e.target.value })
              }
              value={resumeDtata.collegeName}
              className="w-100"
              id="standard-basic"
              label="College Name"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, university: e.target.value })
              }
              value={resumeDtata.university}
              className="w-100"
              id="standard-basic"
              label="University"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, yop: e.target.value })
              }
              value={resumeDtata.yop}
              className="w-100"
              id="standard-basic"
              label="Year of Passout"
              variant="standard"
            />
          </Box>
        );
      case 3:
        return (
          <Box>
            <Typography variant="h4">Work Details</Typography>
            <Typography variant="h4">Educational Details</Typography>
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, jobName: e.target.value })
              }
              value={resumeDtata.jobName}
              className="w-100"
              id="standard-basic"
              label="Job Or Intership"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, companyName: e.target.value })
              }
              value={resumeDtata.companyName}
              className="w-100"
              id="standard-basic"
              label="Company Name"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({
                  ...resumeDtata,
                  companyLocation: e.target.value,
                })
              }
              value={resumeDtata.companyLocation}
              className="w-100"
              id="standard-basic"
              label="Lacation"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, jobDuration: e.target.value })
              }
              value={resumeDtata.jobDuration}
              className="w-100"
              id="standard-basic"
              label="Duration"
              variant="standard"
            />
          </Box>
        );
      case 4:
        return (
          <Box>
            <Typography variant="h4">skills</Typography>
            <TextField
              onChange={(e) => setskillinput(e.target.value)}
              className="w-100"
              id="standard-basic"
              label="Skills"
              variant="standard"
            />
            <Button
              onClick={() => onaddSkill(skillinput)}
              className="mt-2"
              variant="contained"
            >
              Contained
            </Button>
            <Typography>suggestion:</Typography>
            <Box className="d-flex justify-content-around mt-1">
              {skillsugg.map((eachskil) => (
                <Button onClick={() => onaddSkill(eachskil)} variant="outlined">
                  {eachskil}
                </Button>
              ))}
            </Box>
          </Box>
        );
      case 5:
        return (
          <Box>
            <Typography variant="h4"> Professional Summary</Typography>

            <TextField
              onChange={(e) =>
                setresumeData({ ...resumeDtata, summary: e.target.value })
              }
              value={resumeDtata.summary}
              className="w-100"
              id="standard-multiline-static"
              label="write a short summary of yourself"
              multiline
              rows={4}
              defaultValue="I'm a passionate full-stack developer with hands-on experience in React,Node ..."
              variant="standard"
            />
          </Box>
        );
        break;

      default:
        break;
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  return (
    <Container sx={{ width: "100%" }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};

          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {renderform()}
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

            {activeStep === steps.length - 1 ? (
              <Button onClick={handleFinishclick}>Finish</Button>
            ) : (
              <Button onClick={handleNext}> Next </Button>
            )}
          </Box>
        </React.Fragment>
      )}
    </Container>
  );
};

export default Steppercompnent;
