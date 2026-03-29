const express = require("express");
const app = express();
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const {v4: uuidv4} = require("uuid")

const fileUpload = require("express-fileupload");

const fs = require("fs");
const {
  login,
  otpVerify,
  candidateDetails,
  employerDetails,
  auth,
  isAuthenticated,
} = require("./Routes/authRoutes");
const {
  updateCandidate,
  applyForJob,
  candidateProfilePicture,
  updateCandidatePP,
  deleteNotification,
} = require("./Routes/candidateRoutes");
const {
  updateEmployer,
  postJob,
  deleteJob,
  rejectCandidate,
  candidates,
  updateCompanyPP,
  scheduleInterview,
  deleteInterviewNotification,
} = require("./Routes/employerRoutes");
const { jobs, bookMarks, searchCompany } = require("./Routes/jobRoutes");
const { calculateScore } = require("./Routes/resumeScoreRoutes");
require("dotenv").config();

app.use(express.static(path.resolve(__dirname, "dist")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/Upload", express.static(path.resolve(__dirname, "Upload")));

app.use(express.static(path.join(__dirname, "dist")));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
app.use("/Upload", express.static(path.resolve(__dirname, "Upload")));

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     const uploadDir = path.resolve(__dirname, "Upload");
//     cb(null, uploadDir);
//   },
//   filename: function (req, file, cb) {
//     cb(null, req.body.imgname + "." + req.ext);
//   },
// });

const storage2 = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log("here");
    const uploadDir = path.resolve(__dirname, "Upload");
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    req.fileName = uuidv4();
    cb(null,  req.fileName + "." + req.ext);
  },
});

// const fileFilter = (req, file, cb) => {
//   const validExtension = ["jpg", "png", "webp", "jpeg"];
//   const ext = file.originalname.split(".")[1];
//   if (validExtension.includes(ext)) {
//     req.status = true;
//     req.ext = ext;
//     cb(null, true);
//   } else {
//     req.status = false;
//     cb(null, false);
//   }
// };

const resumeFilter = (req, file, cb) => {
  const validExtension = ["jpg", "png", "webp", "jpeg", "pdf","doc","docx"];
  console.log("here")
  const ext = file.originalname.split(".")[1];
  if (validExtension.includes(ext)) {
    req.status = true;
    req.ext = ext;
    cb(null, true);
  } else {
    req.status = false;
    cb(null, false);
  }
};

// const upload = multer({ storage: storage, fileFilter });
const resumeUpload = multer({ storage: storage2, fileFilter: resumeFilter });

app.get("/getjobs", jobs);
app.get("/bookmarks", bookMarks);
app.get("/searchcompany", searchCompany);
app.get("/candidates", isAuthenticated, candidates);

app.post("/login", login);
app.post("/verify", otpVerify);
app.post("/candidatedetails", candidateDetails);
app.post("/employerdetails", employerDetails);
app.post("/auth", auth);
app.post("/postjob", isAuthenticated, postJob);
app.post("/apply", isAuthenticated, resumeUpload.single("resume"), applyForJob);
app.post("/schedule", isAuthenticated,  scheduleInterview);
app.post("/resume-score", isAuthenticated, calculateScore);

// app.post(
//   "/changeprofilepic",
//   isAuthenticated,
//   upload.single("candpp"),
//   updateCandidatePP
// );

// app.post(
//   "/changecompanypic",
//   isAuthenticated,
//   upload.single("compic"),
//   updateCompanyPP
// );
app.post(
  "/changeprofilepic",
  isAuthenticated,
  fileUpload({
  useTempFiles: true,
  tempFileDir: '/tmp' 
}),
  updateCandidatePP
);

app.post(
  "/changecompanypic",
  isAuthenticated,
  fileUpload({
  useTempFiles: true,
  tempFileDir: '/tmp' 
}),
  updateCompanyPP
);

app.delete("/deletejob/:id", isAuthenticated, deleteJob);
app.delete("/deletenotification/:jid", isAuthenticated, deleteNotification);
app.delete(
  "/deleteinterviewnotification/:id",
  isAuthenticated,
  deleteInterviewNotification
);

app.patch("/updatecanddetails", isAuthenticated, updateCandidate);
app.patch("/updateempdetails", isAuthenticated, updateEmployer);
app.patch("/reject", isAuthenticated, rejectCandidate);

app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "dist", "index.html"));
});

app.listen(process.env.PORT || 8080, () => {
  console.log(
    `server started [ ${new Date().toDateString()} ] [${new Date().toLocaleTimeString()}]`
  );
});

module.exports = (req, res) => {
  app(req, res); // Pass the incoming request and response to the Express app
};

exports.rootPath = __dirname;
