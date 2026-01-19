import React from "react";
import "./Home.css";
import { FaHireAHelper } from "react-icons/fa";
import { Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <div
        id="img1"
        className="d-flex justify-content-center align-items-center"
      >
        <div id="box" className="text-center  ">
          <Typography className="text-light mt-5" variant="h4">
            Designed to get hired.
            <FaHireAHelper />
          </Typography>

          <Typography variant="h5">
            Your skills,Your story,Your next job-all in one{" "}
          </Typography>

          <button className="bg-dark p-3 ">
            <Link to={"/resumeje"} className="text-light text-decoration-none">
              {" "}
              Make your Resume{" "}
            </Link>
          </button>
        </div>
      </div>

      <section>
        <Typography className="text-center " variant="h4">
          {" "}
          Tools
        </Typography>
        <div id="main" className="d-flex justify-content-around">
          <div className="mt-5">
            <Typography variant="h5">Resume</Typography>
            <Typography variant="p">
              create unlimited new resumes and easily edit them afterwards.
            </Typography>

            <Typography variant="h5">Cover letters</Typography>
            <Typography variant="p">
              Easily write professional cover letters.
            </Typography>

            <Typography variant="h5">Jobs</Typography>
            <Typography variant="p">
              Automatically receive new and relevent job postings.
            </Typography>

            <Typography variant="h5">Applications</Typography>
            <Typography variant="p">
              Effortlessly manage and track your job applications in an oranized
              manner.
            </Typography>
          </div>

          <div>
            <img
              width={"350PX"}
              height={"350PX"}
              src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png"
              alt=""
            />
          </div>
        </div>
      </section>

      <div id="img2"></div>

      <section >
        <Typography className="text-center " variant="h4">
          {" "}
          Testimony
        </Typography>
        <div  className="d-flex justify-content-around  mt-4">
          <div id="secondMain">
            <Typography variant="h5">
              {" "}
              Trusted by professionals worldwide.
            </Typography>

            <Typography variant="p">
              At LiveCareer, we don't just help you ereate résumés — we help you
              land the job. Whether you're a seasoned professional or <br /> just
              starting out, our tools are designed to get results.
            </Typography>
            <br />
            <Typography className="mt-4" variant="p">
              {" "}
              In fact, users who used LiveCareer reported getting hired an
              average of 48 days faster.
            </Typography>
            <br />
            <Typography className="mt-2" variant="p">
              {" "}
              Join thousands of job-seekers who've fast-tracked their careers
              with a résumé that truly stands out.
            </Typography>
          </div>

          <div >
            <div  className=" d-flex justify-content-around gap-2">
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png
"
                alt=""
              />
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                alt=""
              />
              <img
                width={"100px"}
                src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
            </div>

 <div  className=" d-flex justify-content-around gap-2">
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png
"
                alt=""
              />
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                alt=""
              />
              <img
                width={"100px"}
                src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
            </div>


 <div  className=" d-flex justify-content-around gap-2">
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png
"
                alt=""
              />
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                alt=""
              />
              <img
                width={"100px"}
                src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
            </div>

             <div  className=" d-flex justify-content-around gap-2">
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png
"
                alt=""
              />
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                alt=""
              />
              <img
                width={"100px"}
                src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
              <img
                width={"100px"}
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
