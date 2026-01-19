import { Divider, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

import Modal from "@mui/material/Modal";
import { FaEdit } from "react-icons/fa";

import Swal from "sweetalert2";
import Priveiw from "../components/Priveiw";
import { deleteresume, editresumeAPI, getresumeAPI } from "../services/allapi";
import TextField from "@mui/material/TextField";

const History = () => {
  const editclick = async () => {
    try {
      let apiresponse = await editresumeAPI(editdata.id, editdata);
      if (apiresponse.status == 200) {
        Swal.fire({
          title: "Edit!",
          text: "Edit this resume!",
          icon: "success",
        });
        getresume();
        handleClose();
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Failed",
        text: "Somthing went wrong",
        icon: "error",
      });
    }
  };

  const [editdata, seteditdata] = useState({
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

  const [skillinput, setskillinput] = useState("");

  const addskill = () => {
    if (skillinput != "" ) {
      if (editdata.skills.includes(skillinput)) {
        alert("skill already have");
      } else {
        seteditdata({ ...editdata, skills: [...editdata.skills, skillinput] });
      }
    }
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 600,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const deleteclick = async (id) => {
    try {
      let apiresponse = await deleteresume(id);
      if (apiresponse.status == 200) {
        Swal.fire({
          title: "Delete!",
          text: "delete this resume!",
          icon: "success",
        });
        getresume();
      } else {
        alert("not deleted");
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Failed",
        text: "Somthing went wrong",
        icon: "error",
      });
    }
  };

  const [apires, setapires] = useState([]);

  useEffect(() => {
    getresume();
  }, []);

  const getresume = async () => {
    try {
      let apiresponse = await getresumeAPI();
      if (apiresponse.status == 200) {
        setapires(apiresponse.data);
      } else {
        Swal.fire({
          title: "Failed",
          text: "Somthing went wrong",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
        footer: '<a href="#">Why do I have this issue?</a>',
      });
    }
  };

  return (
    <>
      <Typography className="text-center fw-bold my-3" variant="h3">
        Histoy
      </Typography>
      {apires.length > 0 ? (
        <div className="row">
          {apires.map((eachresume) => (
            <div className="col-6">
              <button
                onClick={() => deleteclick(eachresume.id)}
                className="btn btn-danger m-4"
              >
                delete <MdDelete />
              </button>

              <button
                className="btn btn-success m-3"
                onClick={() => {
                  seteditdata(eachresume);
                  handleOpen();
                }}
              >
                Edit <FaEdit />
              </button>

              <Priveiw resumeData={eachresume} isFromHistory={true} />
            </div>
          ))}
        </div>
      ) : (
        <Typography className="text-center" variant=" h3">
          No resume added
        </Typography>
      )}

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Resume
          </Typography>
          <div className=" d-flex justify-content-between">
            <div>
              <TextField
                value={editdata.fullName}
                onChange={(e) =>
                  seteditdata({ ...editdata, fullName: e.target.value })
                }
                id="filled-basic"
                label="Full Name"
                variant="filled"
              />
              <TextField
                value={editdata.jobTitle}
                onChange={(e) =>
                  seteditdata({ ...editdata, jobTitle: e.target.value })
                }
                id="filled-basic"
                label="Job Title"
                variant="filled"
              />
              <TextField
                value={editdata.jobLocation}
                onChange={(e) =>
                  seteditdata({ ...editdata, jobLocation: e.target.value })
                }
                id="filled-basic"
                label="Location"
                variant="filled"
              />
              <TextField
                value={editdata.email}
                onChange={(e) =>
                  seteditdata({ ...editdata, emaile: e.target.value })
                }
                id="filled-basic"
                label="Email"
                variant="filled"
              />
              <TextField
                value={editdata.phNo}
                onChange={(e) =>
                  seteditdata({ ...editdata, phNo: e.target.value })
                }
                id="filled-basic"
                label="Phone NO."
                variant="filled"
              />
              <TextField
                value={editdata.gitLink}
                onChange={(e) =>
                  seteditdata({ ...editdata, gitLink: e.target.value })
                }
                id="filled-basic"
                label="Github Link"
                variant="filled"
              />
              <TextField
                value={editdata.linkedinLink}
                onChange={(e) =>
                  seteditdata({ ...editdata, linkedinLinke: e.target.value })
                }
                id="filled-basic"
                label="Linkedin Link"
                variant="filled"
              />
              <TextField
                value={editdata.portfolioLink}
                onChange={(e) =>
                  seteditdata({ ...editdata, portfolioLink: e.target.value })
                }
                id="filled-basic"
                label="Protfolio Link"
                variant="filled"
              />
              <TextField
                value={editdata.courseName}
                onChange={(e) =>
                  seteditdata({ ...editdata, courseName: e.target.value })
                }
                id="filled-basic"
                label="Course Name"
                variant="filled"
              />
            </div>

            <div>
              <TextField
                value={editdata.collegeName}
                onChange={(e) =>
                  seteditdata({ ...editdata, collegeName: e.target.value })
                }
                id="filled-basic"
                label="College Name"
                variant="filled"
              />

              <TextField
                value={editdata.university}
                onChange={(e) =>
                  seteditdata({ ...editdata, university: e.target.value })
                }
                id="filled-basic"
                label="University"
                variant="filled"
              />
              <TextField
                value={editdata.yop}
                onChange={(e) =>
                  seteditdata({ ...editdata, yop: e.target.value })
                }
                id="filled-basic"
                label="Year of Passout"
                variant="filled"
              />
              <TextField
                value={editdata.jobName}
                onChange={(e) =>
                  seteditdata({ ...editdata, jobName: e.target.value })
                }
                id="filled-basic"
                label="Job or Inership"
                variant="filled"
              />
              <TextField
                value={editdata.companyName}
                onChange={(e) =>
                  seteditdata({ ...editdata, companyName: e.target.value })
                }
                id="filled-basic"
                label="Company Name"
                variant="filled"
              />
              <TextField
                value={editdata.companyLocation}
                onChange={(e) =>
                  seteditdata({ ...editdata, companyLocation: e.target.value })
                }
                id="filled-basic"
                label="Company Location"
                variant="filled"
              />
              <TextField
                value={editdata.jobDuration}
                onChange={(e) =>
                  seteditdata({ ...editdata, jobDuration: e.target.value })
                }
                id="filled-basic"
                label="Duration"
                variant="filled"
              />

              <TextField
                value={editdata.summary}
                onChange={(e) =>
                  seteditdata({ ...editdata, summary: e.target.value })
                }
                id="filled-basic"
                label="summary"
                variant="filled"
              />

              <Divider>skills</Divider>

              {editdata.skills.map((each) => (
                <Button className="m-2" variant="outlined">
                  {each}
                </Button>
              ))}

              <div className=" d-flex">
                <TextField
                  onChange={(e) => setskillinput(e.target.value)}
                  id="filled-basic"
                  label="Skills"
                  variant="filled"
                />
                <Button onClick={addskill} className="bg-primary text-light">
                  Add skill
                </Button>
              </div>
            </div>
          </div>

          <div>
            <Button variant="outlined" onClick={handleClose}>
              cancel
            </Button>{" "}
            <Button onClick={editclick} variant="contained">
              Edited
            </Button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default History;
