const jwt = require("jsonwebtoken");
const { candidateModel, employerModel, jobModel } = require("../Database/database");
const {
  hashPassword,
  verifyPassword,
  isValidPassword,
  generateJWT,
} = require("../Controller/authFunctions");

const isValidMail = (mail) => /\b[A-Za-z0-9._%+-]+@gmail\.com\b/.test(mail);

const getModelByType = (type) => {
  if (type === "candidate") return candidateModel;
  if (type === "employer") return employerModel;
  return null;
};

exports.register = async (req, res) => {
  try {
    const type = req.body.type;
    const mail = String(req.body.mail || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const model = getModelByType(type);

    if (!model) {
      return res.json({ status: false, reason: "invalid_type" });
    }

    if (!isValidMail(mail)) {
      return res.json({ status: false, reason: "invalid_email" });
    }

    if (!isValidPassword(password)) {
      return res.json({ status: false, reason: "invalid_password" });
    }

    const existingUser = await model.findOne({ mail });
    if (existingUser) {
      return res.json({ status: false, reason: "already_exists" });
    }

    const passwordHash = await hashPassword(password);
    const createdUser = await model.create({
      mail,
      passwordHash,
      authProvider: "local",
    });

    res.json({
      status: true,
      candidate: type === "candidate",
      valid: false,
      auth: await generateJWT(createdUser.mail, false, type),
    });
  } catch (error) {
    res.json({ status: false, reason: "server_error" });
  }
};

exports.login = async (req, res) => {
  try {
    const type = req.body.type;
    const mail = String(req.body.mail || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const model = getModelByType(type);

    if (!model) {
      return res.json({ status: false, reason: "invalid_type" });
    }

    if (!isValidMail(mail)) {
      return res.json({ status: false, reason: "invalid_email" });
    }

    const user = await model.findOne({ mail });
    if (!user || !user.passwordHash) {
      return res.json({ status: false, reason: "invalid_credentials" });
    }

    const isPasswordValid = await verifyPassword(password, user.passwordHash);
    if (!isPasswordValid) {
      return res.json({ status: false, reason: "invalid_credentials" });
    }

    user.lastLoginAt = new Date();
    await user.save();

    res.json({
      status: true,
      candidate: type === "candidate",
      valid: user.valid,
      auth: await generateJWT(user.mail, user.valid, type),
    });
  } catch (error) {
    res.json({ status: false, reason: "server_error" });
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
