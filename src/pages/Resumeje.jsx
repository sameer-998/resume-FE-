import { Typography } from "@mui/material";
import React from "react";
import "./Resume.css";
import { LuFileSliders } from "react-icons/lu";
import { FaFileDownload } from "react-icons/fa";
import { Form, Link } from "react-router-dom";

const Resumeje = () => {
  return (
    <div>
      <Typography className="text-center  m-4 " variant="h4">
        {" "}
        Create a job-winning Resume in minutes
      </Typography>

      <div className="d-flex justify-content-evenly m-4 ">
        <div className="bxes text-center">
          <Typography className="text-primary mt-3" variant="h3">
            <LuFileSliders />
          </Typography>

          <Typography variant="h4">Add your information</Typography>

          <Typography variant="h5">
            Add pre-written examples to each{" "}
          </Typography>

          <Typography variant="h5">section</Typography>

          <Typography variant="h4">step 1</Typography>
        </div>
        <div className="bxes text-center ">
          <Typography className="m-3 text-danger" variant="h3">
            <FaFileDownload />
          </Typography>

          <Typography variant="h4">Dowload your Resume </Typography>

          <Typography variant="h5">Dowload and start applying</Typography>

          <Typography className="mt-2" variant="h4">
            step 2
          </Typography>
        </div>
      </div>

     <div className="d-flex justify-content-center">

 <button className="bg-primary p-2 m-4 rounded ">
        {" "}
        <Link to={"/form"} className="text-light text-decoration-none">
          LETS START{" "}
        </Link>{" "}
      </button>

     </div>

    </div>
  );
};

export default Resumeje;
