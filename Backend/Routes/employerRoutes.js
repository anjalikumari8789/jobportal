const {
  employerModel,
  jobModel,
  candidateModel,
  interviewModel,
} = require("../Database/database");

const fs = require("fs");

const { cloudinary } = require("./candidateRoutes");
const path = require("path");
const { default: mongoose } = require("mongoose");

exports.updateEmployer = async (req, res) => {
  try {
    const newEmployer = await employerModel.findOneAndUpdate(
      {
        mail: req.mail,
      },
      req.body,
      { returnDocument: "after" }
    );

    const newData = {
      empname: newEmployer.empname,
      compname: newEmployer.compname,
      mail: newEmployer.mail,
    };

    res.json({ status: true, data: newData });
  } catch (error) {
    res.json({ status: false });
  }
};

exports.postJob = async (req, res) => {
  try {
    const data = {
      ...req.body,
      shift: req.body.shift.length ? req.body.shift : ["Day Shift"],
      emptype: req.body.emptype.length ? req.body.emptype : ["Day Shift"],
      workplace: req.body.workplace.length
        ? req.body.workplace
        : ["Work from Office"],
    };
    const job = await jobModel.create(data);
    const employer = await employerModel.findOne({ mail: req.mail });

    if (!job || !employer) {
      return res.json({ status: false });
    }

    employer.postedjobs.push(job._id);
    await employer.save();
    res.json({ status: true });
  } catch (error) {
    res.json({ status: false });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const doc = await jobModel.findOneAndDelete({ id: req.params.id });

    if (doc) {
      const employer = await employerModel.findOneAndUpdate(
        { mail: req.mail },
        { $pull: { postedjobs: doc._id } }
      );
      await candidateModel.updateMany(
        { id: { $in: doc.applicants } },
        { $pull: { applied: doc.id } }
      );
      res.json({ status: true });
    } else {
      res.json({ status: false });
    }
  } catch (error) {
    res.json({ status: false });
  }
};

exports.rejectCandidate = async (req, res) => {
  try {
    const cand = await candidateModel.findOne({ id: req.body.candid });
    const job = await jobModel.findOne({ id: req.body.jid });

    if (cand && job) {
      let jobResume = job.applicants.find((job) => job.jid === req.body.jid);
      fs.unlink(path.join(__dirname, "../", jobResume.resume), (err) => {

      });
      job.applicants = job.applicants.filter((job) => job.jid !== req.body.jid);

      cand.applied = cand.applied.map((appl) => {
        if (appl.job === req.body.jid) {
          appl.status = "Rejected";
        }
        return appl;
      });
      await cand.save();
      await job.save();
    } else {
      return res.json({ status: false });
    }
    res.json({ status: true });
  } catch (error) {
    console.log(error);
    res.json({ status: false });
  }
};

exports.candidates = async (req, res) => {
  try {
    const skip = (parseInt(req.query.page) - 1) * 4;
    const candidates = await candidateModel
      .find()
      .skip(skip)
      .limit(4)
      .select(
        "-mail -id -applied -dob -field -emptype -shift -workplace -jobtitle -valid -_id"
      );
    res.json({ status: true, data: candidates, count: candidates.length });
  } catch (error) {
    res.json({ status: false });
  }
};

exports.updateCompanyPP = async (req, res) => {
  // try {
  //   if (req.status) {
  //     const employer = await employerModel.findOne({ mail: req.mail });
  //     if (!employer) return res.json({ status: false });

  //     employer.compimg =
  //       "/Upload/" + req.body.imgname + "." + req.ext + "?e=" + Date.now();
  //     await employer.save();
  //     await jobModel.updateMany(
  //       { _id: { $in: employer.postedjobs } },
  //       {
  //         compimg:
  //           "/Upload/" + req.body.imgname + "." + req.ext + "?e=" + Date.now(),
  //       }
  //     );
  //     res.json({
  //       status: true,
  //       img: "/Upload/" + req.body.imgname + "." + req.ext + "?e=" + Date.now(),
  //     });
  //   } else {
  //     res.json({ status: true });
  //   }
  // } catch (err) {
  //   res.json({ status: false });
  // }

  try {
    // console.log(req.files)
    const file = req.files.compic;
    const data = await cloudinary.uploader.upload(file.tempFilePath); 

    const validExtension = ["jpg", "png", "webp", "jpeg"];
    const ext = req.files.compic.name.split(".")[1];
    if (validExtension.includes(ext)) {
      const employer = await employerModel.findOne({ mail: req.mail });
      if (!employer) return res.json({ status: false });

      await jobModel.updateMany(
        { _id: { $in: employer.postedjobs } },
        { compimg: data.url }
      );

      employer.compimg = data.url;
      await employer.save();
      res.json({ status: true, img: data.url });
    } else {
      res.json({ status: false });
    }
  } catch (error) {
    console.log(error)
    res.json({ status: false });
  }
};

exports.scheduleInterview = async (req, res) => {
  try {
    const cand = await candidateModel.findOne({ id: req.body.candid });
    const job = await jobModel.findOne({ id: req.body.jid });
    const emp = await employerModel.findOne({mail: req.mail});

    if (cand && job && emp) {

      let jobResume = job.applicants.find((job) => job.jid === req.body.jid);
      fs.unlink(path.join(__dirname, "../", jobResume.resume),(res, err) => {

      });

      const interview = await interviewModel.create({
        candimg: cand.img,
        candname: cand.candname,
        jobrole: job.jtitle,
        contmail: cand.contactmail,
        date: req.body.date,
        time: req.body.time,
        location: req.body.location,
      });

      emp.interviews.unshift(interview._id);

      job.applicants = job.applicants.filter((job) => job.jid !== req.body.jid);
      cand.applied = cand.applied.map((appl) => {
        if (appl.job === req.body.jid) {
          appl.status = "Interview Scheduled";
          appl.date = req.body.date;
          appl.time = req.body.time;
          appl.location = req.body.location;
        }
        return appl;
      });
      await cand.save();
      await job.save();
      await emp.save();
    } else {
      return res.json({ status: false });
    }
    res.json({ status: true });
  } catch (error) {
    console.log(error);
    res.json({ status: false });
  }
};

exports.deleteInterviewNotification = async (req,res) => {
  try {
    const interview = await interviewModel.findOneAndDelete({id: req.params.id})
    if (interview) {
      const emp = await employerModel.findOne({mail: req.mail});

      emp.interviews = emp.interviews.filter(id => id.toString() !== interview._id.toString())
      emp.save();
    } else {
      return res.json({ status: false });
    }
    res.json({ status: true });
  } catch (error) {
    console.log(error)
    res.json({status: true})
  }
}