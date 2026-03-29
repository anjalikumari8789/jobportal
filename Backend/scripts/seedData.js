require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const {
  candidateModel,
  employerModel,
  jobModel,
  interviewModel,
} = require("../Database/database");

const shouldReset = !process.argv.includes("--no-reset");
const seedPassword = process.env.SEED_USER_PASSWORD || "Welcome@123";
const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS || 10);

const candidates = [
  {
    mail: "aarav.sharma.hr@gmail.com",
    candname: "Aarav Sharma",
    contactmail: "aarav.sharma.hr@gmail.com",
    dob: "1998-04-18",
    gender: "Male",
    education: "B.Tech Computer Science",
    location: "Pune",
    field: "Software Development",
    englvl: "Advanced",
    experience: "2 Years",
    shift: ["Day Shift"],
    workplace: ["Work from Office"],
    emptype: ["Full Time"],
    jobtitle: "Frontend Developer",
    valid: true,
  },
  {
    mail: "meera.nair.data@gmail.com",
    candname: "Meera Nair",
    contactmail: "meera.nair.data@gmail.com",
    dob: "1997-09-07",
    gender: "Female",
    education: "M.Sc Data Science",
    location: "Bengaluru",
    field: "Data Analytics",
    englvl: "Advanced",
    experience: "3 Years",
    shift: ["Day Shift"],
    workplace: ["Hybrid"],
    emptype: ["Full Time"],
    jobtitle: "Data Analyst",
    valid: true,
  },
  {
    mail: "ravi.verma.ops@gmail.com",
    candname: "Ravi Verma",
    contactmail: "ravi.verma.ops@gmail.com",
    dob: "1995-11-14",
    gender: "Male",
    education: "MBA Operations",
    location: "Mumbai",
    field: "Operations",
    englvl: "Intermediate",
    experience: "5 Years",
    shift: ["Day Shift", "Night Shift"],
    workplace: ["Work from Office"],
    emptype: ["Full Time"],
    jobtitle: "Operations Manager",
    valid: true,
  },
  {
    mail: "kavya.iyer.design@gmail.com",
    candname: "Kavya Iyer",
    contactmail: "kavya.iyer.design@gmail.com",
    dob: "1999-02-23",
    gender: "Female",
    education: "B.Des",
    location: "Chennai",
    field: "UI UX",
    englvl: "Advanced",
    experience: "1 Year",
    shift: ["Day Shift"],
    workplace: ["Remote"],
    emptype: ["Contract"],
    jobtitle: "UI UX Designer",
    valid: true,
  },
];

const employers = [
  {
    mail: "hr.techmahima@gmail.com",
    empname: "Neha Kapoor",
    compname: "TechMahima Solutions",
    valid: true,
  },
  {
    mail: "talent.nayidisha@gmail.com",
    empname: "Suresh Reddy",
    compname: "NayiDisha Retail",
    valid: true,
  },
  {
    mail: "careers.utsavlabs@gmail.com",
    empname: "Priyanka Joshi",
    compname: "Utsav Labs",
    valid: true,
  },
];

const jobs = [
  {
    jtitle: "React Developer",
    compname: "TechMahima Solutions",
    minsal: 600000,
    maxsal: 900000,
    gender: "Any",
    education: "B.Tech",
    location: "Pune",
    field: "Software Development",
    englvl: "Advanced",
    experience: "2 Years",
    shift: ["Day Shift"],
    workplace: ["Hybrid"],
    emptype: ["Full Time"],
    jobdesc:
      "Build modern React interfaces, integrate APIs, and improve performance for customer-facing web apps.",
  },
  {
    jtitle: "Node.js Backend Engineer",
    compname: "TechMahima Solutions",
    minsal: 700000,
    maxsal: 1100000,
    gender: "Any",
    education: "B.Tech",
    location: "Bengaluru",
    field: "Backend Development",
    englvl: "Advanced",
    experience: "3 Years",
    shift: ["Day Shift"],
    workplace: ["Work from Office"],
    emptype: ["Full Time"],
    jobdesc:
      "Design REST APIs, optimize MongoDB queries, and build secure authentication flows in Node.js.",
  },
  {
    jtitle: "Data Analyst",
    compname: "Utsav Labs",
    minsal: 500000,
    maxsal: 850000,
    gender: "Any",
    education: "B.Sc / M.Sc",
    location: "Hyderabad",
    field: "Data Analytics",
    englvl: "Advanced",
    experience: "2 Years",
    shift: ["Day Shift"],
    workplace: ["Remote"],
    emptype: ["Full Time"],
    jobdesc:
      "Work with SQL and BI tools to deliver actionable dashboards and business reports.",
  },
  {
    jtitle: "Store Operations Lead",
    compname: "NayiDisha Retail",
    minsal: 450000,
    maxsal: 700000,
    gender: "Any",
    education: "Graduate",
    location: "Mumbai",
    field: "Operations",
    englvl: "Intermediate",
    experience: "4 Years",
    shift: ["Day Shift", "Night Shift"],
    workplace: ["Work from Office"],
    emptype: ["Full Time"],
    jobdesc:
      "Manage store operations, teams, and inventory while meeting monthly targets.",
  },
  {
    jtitle: "UI UX Designer",
    compname: "Utsav Labs",
    minsal: 550000,
    maxsal: 800000,
    gender: "Any",
    education: "B.Des",
    location: "Chennai",
    field: "Design",
    englvl: "Advanced",
    experience: "1 Year",
    shift: ["Day Shift"],
    workplace: ["Remote"],
    emptype: ["Contract"],
    jobdesc:
      "Create wireframes, prototypes, and polished interface designs for web and mobile products.",
  },
];

async function seed() {
  try {
    const passwordHash = await bcrypt.hash(seedPassword, saltRounds);

    if (shouldReset) {
      await Promise.all([
        candidateModel.deleteMany({}),
        employerModel.deleteMany({}),
        jobModel.deleteMany({}),
        interviewModel.deleteMany({}),
      ]);
      console.log("Existing data cleared.");
    }

    const seededCandidates = candidates.map((candidate) => ({
      ...candidate,
      passwordHash,
      authProvider: "local",
    }));

    const seededEmployers = employers.map((employer) => ({
      ...employer,
      passwordHash,
      authProvider: "local",
    }));

    const insertedCandidates = await candidateModel.insertMany(seededCandidates, {
      ordered: true,
    });
    const insertedEmployers = await employerModel.insertMany(seededEmployers, {
      ordered: true,
    });

    const employerByCompany = new Map(
      insertedEmployers.map((emp) => [emp.compname, emp])
    );

    const jobsToInsert = jobs.map((job) => {
      const employer = employerByCompany.get(job.compname);
      return {
        ...job,
        compimg: employer?.compimg,
      };
    });

    const insertedJobs = await jobModel.insertMany(jobsToInsert, {
      ordered: true,
    });

    const jobsByTitle = new Map(insertedJobs.map((job) => [job.jtitle, job]));
    const candidatesByName = new Map(
      insertedCandidates.map((cand) => [cand.candname, cand])
    );

    const aarav = candidatesByName.get("Aarav Sharma");
    const meera = candidatesByName.get("Meera Nair");
    const ravi = candidatesByName.get("Ravi Verma");
    const kavya = candidatesByName.get("Kavya Iyer");

    const reactJob = jobsByTitle.get("React Developer");
    const dataJob = jobsByTitle.get("Data Analyst");
    const opsJob = jobsByTitle.get("Store Operations Lead");
    const designJob = jobsByTitle.get("UI UX Designer");

    if (aarav && reactJob) {
      reactJob.applicants.unshift({
        id: aarav.id,
        resume: "/Upload/sample-aarav-react.pdf",
        jtitle: reactJob.jtitle,
        jid: reactJob.id,
      });
      reactJob.appliedcount += 1;
      aarav.applied.unshift({ job: reactJob.id, status: "In Review" });
    }

    if (meera && dataJob) {
      dataJob.applicants.unshift({
        id: meera.id,
        resume: "/Upload/sample-meera-data.pdf",
        jtitle: dataJob.jtitle,
        jid: dataJob.id,
      });
      dataJob.appliedcount += 1;
      meera.applied.unshift({ job: dataJob.id, status: "In Review" });
    }

    if (ravi && opsJob) {
      ravi.applied.unshift({
        job: opsJob.id,
        status: "Interview Scheduled",
        date: "2026-04-05",
        time: "11:00",
        location: "Navi Mumbai Office",
      });
    }

    if (kavya && designJob) {
      kavya.applied.unshift({
        job: designJob.id,
        status: "Interview Scheduled",
        date: "2026-04-08",
        time: "14:30",
        location: "Virtual",
      });
    }

    const opsInterview =
      ravi &&
      opsJob &&
      (await interviewModel.create({
        candimg: ravi.img,
        candname: ravi.candname,
        jobrole: opsJob.jtitle,
        contmail: ravi.contactmail,
        date: "2026-04-05",
        time: "11:00",
        location: "Navi Mumbai Office",
      }));

    const designInterview =
      kavya &&
      designJob &&
      (await interviewModel.create({
        candimg: kavya.img,
        candname: kavya.candname,
        jobrole: designJob.jtitle,
        contmail: kavya.contactmail,
        date: "2026-04-08",
        time: "14:30",
        location: "Virtual",
      }));

    const postedJobsByEmployer = insertedEmployers.map((emp) => {
      const posted = insertedJobs
        .filter((job) => job.compname === emp.compname)
        .map((job) => job._id);
      return {
        employerId: emp._id,
        posted,
      };
    });

    for (const item of postedJobsByEmployer) {
      const updates = { postedjobs: item.posted };

      if (
        item.posted.length &&
        employerByCompany.get("NayiDisha Retail")?._id.toString() ===
          item.employerId.toString()
      ) {
        updates.interviews = [opsInterview?._id].filter(Boolean);
      }

      if (
        item.posted.length &&
        employerByCompany.get("Utsav Labs")?._id.toString() ===
          item.employerId.toString()
      ) {
        updates.interviews = [designInterview?._id].filter(Boolean);
      }

      await employerModel.findByIdAndUpdate(item.employerId, updates);
    }

    await Promise.all([
      reactJob?.save(),
      dataJob?.save(),
      aarav?.save(),
      meera?.save(),
      ravi?.save(),
      kavya?.save(),
    ]);

    const summary = {
      candidates: await candidateModel.countDocuments(),
      employers: await employerModel.countDocuments(),
      jobs: await jobModel.countDocuments(),
      interviews: await interviewModel.countDocuments(),
    };

    console.log("Seed complete:", summary);
    console.log("Seed user login password:", seedPassword);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seed();
