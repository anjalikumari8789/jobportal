const { jobModel, employerModel } = require("../Database/database")


exports.jobs = async (req,res) => {
    try {
      // console.log(req.query.category);
        const skip = (parseInt(req.query.page) - 1 ) * 4; 
        const minsal = parseInt(req.query.salary) || 0;
        const sort  =
          (req.query.sort === "asc" || req.query.sort === "dsc")
            ? req.query.sort === "asc"
              ? 1
              : -1
            : 0; 
        const title = new RegExp(req.query.title || "", "i");
        const experience = new RegExp(req.query.experience || "", "i");
        const location = new RegExp(req.query.location || "", "i");
        const category = new RegExp(req.query.category || "", "i");

        const jobs = await jobModel
          .find({
            $and: [
              { jtitle: { $regex: title } },
              {
                field: { $regex: category },
              },
              {
                $or: [
                  { experience: { $regex: experience } },
                  { location: { $regex: location } },
                ],
              },
              { minsal: { $gt: minsal } },
            ],
          })
          .sort(sort ? { minsal: sort, createdAt: -1 } : { createdAt: -1 })
          .skip(skip)
          .limit(4);
        res.json({status: true, data: jobs ,count:jobs.length});
    } catch (error) {
        res.json({status: false})
    }
}

exports.bookMarks = async (req, res) => {
  try {
    let jobs = await jobModel.find({ id: { $in: req.query.list.split(",") } });
    res.json({ status: true, data: jobs});
  } catch (error) {
    res.json({ status: false });
  }
}

exports.searchCompany = async (req, res) => {
  try {
    const skip = (parseInt(req.query.page) - 1) * 8;
    const company = new
    RegExp(req.query.company || "", "i");
    let companies = await employerModel
      .find({
        compname: { $regex: company },
      })
      .select("-mail -valid -_id")
      .populate({
        path: "postedjobs",
        select: "-_id -applicants -appliedcount -createdAt -date",
      })
      .skip(skip)
      .limit(8);
      
    res.json({ status: true, data: companies, count: companies.length });
  } catch (error) {
    res.json({ status: false });
  }
}