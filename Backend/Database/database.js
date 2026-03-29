const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");
const { Schema } = mongoose;
require('dotenv').config();

const connectDB = async () => {
  // await mongoose.connect(process.env.MONGO_URL);
  await mongoose.connect("mongodb://127.0.0.1:27017/JobPortal");
  console.log("Database connected");
};
connectDB().catch((err) => console.log("connect err" + err));

const jobSchema = new Schema(
  {
    id: { type: String, default: uuidv4, unique: true },
    compimg: { type: String, default: "/Upload/company_default.png" },
    jtitle: String,
    compname: String,
    applicants: [{
      id: String,
      resume: String,
      jtitle: String,
      jid: String,
    }],
    appliedcount: { type: Number, default: 0 },
    minsal: Number,
    maxsal: Number,
    gender: String,
    education: String,
    location: String,
    field: String,
    englvl: String,
    experience: String,
    shift: { type: [String], default: ["Day Shift"] },
    workplace: { type: [String], default: ["Work from Office"] },
    emptype: { type: [String], default: ["Full Time"] },
    jobdesc: String,
    date: {
      type: Date,
      default: Date.now(),
    },
  },
  { timestamps: true }
);

const candidateSchema = new Schema(
  {
    mail: {
      type: String,
      unique: true,
      required: true,
      validate: {
        validator: function (v) {
          return /\b[A-Za-z0-9._%+-]+@gmail\.com\b/.test(v);
        },
        message: (props) => `${props.value} is not a valid email`,
      },
    },
    id: { type: String, default: uuidv4, unique: true },
    candname: String,
    contactmail: String,
    applied: [
      {
        job: String,
        status: String,
        date: { type: String, default: "-" },
        time: { type: String, default: "-" },
        location: {type: String, default: "-"}
      },
    ],
    dob: String,
    gender: String,
    education: String,
    location: String,
    field: String,
    englvl: String,
    experience: String,
    shift: { type: [String], default: ["Day Shift"] },
    workplace: { type: [String], default: ["Work from Office"] },
    emptype: { type: [String], default: ["Full Time"] },
    jobtitle: String,
    img: { type: String, default: "/Upload/new-user-pp.jpg" },
    passwordHash: String,
    authProvider: { type: String, default: "local" },
    lastLoginAt: Date,
    valid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const employerSchema = new Schema({
  mail: {
    type: String,
    unique: true,
    required: true,
    validate: {
      validator: function (v) {
        return /\b[A-Za-z0-9._%+-]+@gmail\.com\b/.test(v);
      },
      message: (props) => `${props.value} is not a valid email`,
    },
  },
  compimg: { type: String, default: "/Upload/company_default.png" },
  empname: String,
  compname: String,
  interviews: [{ type: mongoose.Schema.Types.ObjectId, ref: "interview" }],
  postedjobs: [{ type: mongoose.Schema.Types.ObjectId, ref: "job" }],
  passwordHash: String,
  authProvider: { type: String, default: "local" },
  lastLoginAt: Date,
  valid: { type: Boolean, default: false },
});

const interviewSchema = new Schema({
  id: { type: String, default: uuidv4, unique: true },
  candimg: String,
  candname: String,
  jobrole: String,
  contmail: String,
  date: String,
  time: String,
  location: String,
});

exports.candidateModel = mongoose.model("candidate", candidateSchema);
exports.employerModel = mongoose.model("employer", employerSchema);
exports.jobModel = mongoose.model("job", jobSchema);
exports.interviewModel = mongoose.model("interview", interviewSchema);
