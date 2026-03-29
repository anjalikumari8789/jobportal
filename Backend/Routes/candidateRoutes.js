const rootPath = require("../index");
const { candidateModel, jobModel } = require("../Database/database");
const path = require("path");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

exports.updateCandidate = async (req, res) => {
  try {
    const newCandidate = await candidateModel.findOneAndUpdate(
      {
        mail: req.mail,
      },
      req.body,
      { returnDocument: "after" }
    );

    const newData = {
      candname: newCandidate.candname,
      contactmail: newCandidate.contactmail,
      mail: newCandidate.mail,
      dob: newCandidate.dob,
      gender: newCandidate.gender,
      education: newCandidate.education,
      location: newCandidate.location,
      field: newCandidate.field,
      englvl: newCandidate.englvl,
      experience: newCandidate.experience,
      shift: newCandidate.shift,
      workplace: newCandidate.workplace,
      emptype: newCandidate.emptype,
      jobtitle: newCandidate.jobtitle,
    };

    res.json({ status: true, data: newData });
  } catch (error) {
    res.json({ status: false });
  }
};

exports.applyForJob = async (req, res) => {
  try { 
    const job = await jobModel.findOne({ id: req.body.id });
    const candidate = await candidateModel.findOne({ mail: req.mail });
    if (job && candidate && req.status) {
      job.applicants = [{ id: candidate.id ,resume: "/Upload/" + req.fileName + "." + req.ext,jtitle: job.jtitle, jid: job.id }, ...job.applicants];
      job.appliedcount++;
      candidate.applied = [{ job: req.body.id ,status:"In Review",}, ...candidate.applied];
      await candidate.save();
      await job.save();
    } else {
      return res.json({ status: false });
    }
    res.json({ status: true });
  } catch (error) {
    res.json({ status: false });
  }
};

exports.updateCandidatePP = async (req, res) => {
  // try {
  //   if (req.status) {
  //     const candidate = await candidateModel.findOne({mail: req.mail});
  //     if (!candidate) return res.json({ status: false });

  //     candidate.img = "/Upload/" + req.body.imgname + "." + req.ext + "?n=" + Date.now();
  //     await candidate.save();
  //     res.json({ status: true, img: "/Upload/" + req.body.imgname + "." + req.ext + "?n=" + Date.now() });
  //   } else {
  //     res.json({status: true});
  //   }
  // } catch (err) {
  //   res.json({ status: false });
  // }
  try {
    const file = req.files.candpp;
    console.log(file)
    const data = await cloudinary.uploader.upload(file.tempFilePath);

    const validExtension = ["jpg", "png", "webp", "jpeg"];
    const ext = req.files.candpp.name.split(".")[1];
    if (validExtension.includes(ext)) {
      const candidate = await candidateModel.findOne({ mail: req.mail });
      if (!candidate) return res.json({ status: false });

      candidate.img = data.url;
      await candidate.save();
      res.json({ status: true, img: data.url });
    } else {
      res.json({ status: false });
    }
  } catch (error) {
    res.json({ status: false });
  }
};

exports.deleteNotification = async (req,res) => {
  try {
    const cand = await candidateModel.findOne({mail: req.mail})
    
    if (cand) {

      cand.applied = cand.applied.filter((appl) => {
        if ((appl.job === req.params.jid) && ((appl.status === "Rejected") || ((new Date(`${appl.date}T${appl.time}`)) < (new Date())))) {
          return false;
        }
        return true;
      });
      await cand.save();
    } else {
      return res.json({ status: false });
    }
    res.json({status: true});
  } catch (error) {
    res.json({ status: false });
  }
}

exports.cloudinary = cloudinary;