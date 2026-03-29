const jwt = require("jsonwebtoken");
const { candidateModel, employerModel, jobModel } = require("../Database/database");
const {
  sendOtpMail,
  verifyOtp,
  generateJWT,
} = require("../Controller/authFunctions");
const { LocalStorage } = require("node-localstorage");
const { application } = require("express");
const { interviews } = require("./employerRoutes");

exports.login = async (req, res) => {
  try {
    const otpSent = await sendOtpMail(req.body.mail, "Registeration OTP");
    // let otpSent = true;

    res.json({ status: otpSent });
  } catch (error) {
    res.json({ status: false });
  }
};

exports.otpVerify = async (req, res) => {
  try {
    // Check whether otp is correct or not
    // if (true) {
      if (verifyOtp(req.body.mail, req.body.otp)) {
      if (req.body.type === "candidate") {
        // checks login req is for candidate
        const candidate = await candidateModel.findOne({
          mail: req.body.mail,
        });
        /* 
          checks if candidate is already exist or not
          if not exist then creates a new candidate or
          if exist then creates a new jwt token and sends back 
          to the client
          */
        if (!candidate) {
          await candidateModel.create({
            mail: req.body.mail,
          });
          res.json({
            status: true,
            valid: false,
            candidate: true,
            auth: await generateJWT(req.body.mail, false, "candidate"),
          });
        } else {
          res.json({
            status: true,
            candidate: true,
            valid: candidate.valid,
            auth: await generateJWT(req.body.mail, true, "candidate"),
          });
        }
        //checks login req is for employer and works same as the above block
      } else if (req.body.type === "employer") {
        const employer = await employerModel.findOne({
          mail: req.body.mail,
        });

        if (!employer) {
          await employerModel.create({
            mail: req.body.mail,
          });
          res.json({
            status: true,
            valid: false,
            candidate: false,
            auth: await generateJWT(req.body.mail, false, "employer"),
          });
        } else {
          res.json({
            status: true,
            candidate: false,
            valid: employer.valid,
            auth: await generateJWT(req.body.mail, true, "employer"),
          });
        }
      } else {
        res.json({ status: false });
      }
    } else {
      res.json({ status: false });
    }
  } catch (error) {
    res.json({ status: false });
  }
};

exports.candidateDetails = async (req, res) => {
  try {
    const data = await jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET,
      (err, decoded) => {
        if (!err) return decoded;
        return "";
      }
    );

    const candidate = await candidateModel.findOne({ mail: data.mail });
    if (!candidate) return res.json({ status: false });

    if (!candidate.valid) {
      if (req.body.shift.length === 0) {
        req.body.shift = ["Day Shift"];
      }
      if (req.body.workplace.length === 0) {
        req.body.workplace = ["Work from Office"];
      }
      if (req.body.emptype.length === 0) {
        req.body.emptype = ["Full Time"];
      }
      await candidateModel.findByIdAndUpdate(candidate._id, {
        ...req.body,
        valid: true,
      });
      return res.json({ status: true });
    }
    res.json({ status: false });
  } catch (error) {
    res.json({ status: false });
  }
};

exports.employerDetails = async (req, res) => {
  try {
    const data = await jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET,
      (err, decoded) => {
        if (!err) return decoded;
        return "";
      }
    );

    const employer = await employerModel.findOne({ mail: data.mail });
    if (!employer) return res.json({ status: false });

    if (!employer.valid) {
      await employerModel.findByIdAndUpdate(employer._id, {
        ...req.body,
        valid: true,
      });
      res.json({ status: true });
    } else {
      res.json({ status: false });
    }
  } catch (error) {
    res.json({ status: false });
  }
};

exports.auth = async (req, res) => {
  try {
    const data = await jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET,
      (err, decoded) => {
        if (!err) return decoded;
        return false;
      }
    );

    if (!data) return res.json({ authenticated: false });

    if (data.role === "candidate") {
      const candidate = await candidateModel.findOne({ mail: data.mail });

      let list = candidate.applied.map(async (appl) => {
        let job = await jobModel
          .find({ id: appl.job })
          .select("-_id -applicants");

        return {
          job: job,
          status: appl.status,
          date: appl.date,
          time: appl.time,
          location: appl.location,
        };
      });

      res.json({
        authenticated: true,
        role: data.role,
        data: {
          candname: candidate.candname,
          contactmail: candidate.contactmail,
          applied: await Promise.all(list),
          mail: candidate.mail,
          dob: candidate.dob,
          gender: candidate.gender,
          education: candidate.education,
          location: candidate.location,
          field: candidate.field,
          englvl: candidate.englvl,
          experience: candidate.experience,
          shift: candidate.shift,
          workplace: candidate.workplace,
          emptype: candidate.emptype,
          jobtitle: candidate.jobtitle,
          img: candidate.img,
          id: candidate.id,
        },
      });
    } else if (data.role === "employer") {
      const employer = await employerModel
        .findOne({ mail: data.mail })
        .populate({ path: "postedjobs", select: "-_id" })
        .populate({ path: "interviews", select: "-_id" });
      const candList = employer.postedjobs.map((job) => job.applicants);

      let list =  candList.flat(Infinity).map(async (appl) => {
        let candidate = await candidateModel
          .find({ id: appl.id })
          .select("-_id -applied -dob -jtitle -valid -mail");

          return {
            cand: candidate,
            resume: appl.resume,
            jid: appl.jid,
            jtitle: appl.jtitle,
          }
      });


      res.json({
        authenticated: true,
        role: data.role,
        valid: employer.valid,
        data: {
          mail: employer.mail,
          empname: employer.empname,
          compname: employer.compname,
          compimg: employer.compimg,
          postedjobs: employer.postedjobs,
          appliedcandidates: await Promise.all(list),
          id: employer.id,
          interviews: employer.interviews,
        },
      });
    } else {
      res.json({ authenticated: false });
    }
  } catch (err) {
    res.json({ authenticated: false });
  }
};

exports.isAuthenticated = async (req, res, next) => {
  try {
    const Authenticated = await jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET,
      (err, decoded) => {
        if (!err) return decoded;
        return false;
      }
    );

    if (!Authenticated) {
      return res.json({ status: false });
    } else {
      req.mail = Authenticated.mail;
      next();
    }
  } catch (err) {
    res.json({ staus: false });
  }
};
