import logo from "../../assets/logo.webp";
import { PiListBold } from "react-icons/pi";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import { IoHomeOutline } from "react-icons/io5";
import { PiBagSimple } from "react-icons/pi";
import { RxCross1 } from "react-icons/rx";
import { CiLogout } from "react-icons/ci";
import { IoPerson } from "react-icons/io5";
import { TbLogout } from "react-icons/tb";
import { CiBookmark } from "react-icons/ci";
import { GrSchedules } from "react-icons/gr";
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { headerSliceAction } from "./headerSlice";
import axios from "axios";
import Spinner from "../Spinner/Spinner";

const Header = () => {
  const [showSideBar, setShowSideBar] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authError, setAuthError] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [loading, setLoading] = useState(false);
  const { isInEmployerSection } = useSelector((store) => store.Header);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loginType = useRef("");
  const { loginInfo } = useSelector((store) => store.Header);

  const handleShowOptClick = () => {
    isInEmployerSection
      ? dispatch(headerSliceAction.setShowEmployerOpt(true))
      : setShowSideBar(true);
  };

  const handleCloseOptClick = () => {
    setShowSideBar(false);
  };

  const handleShowProfile = () => {
    setShowProfile(true);
  };

  const handleHideProfile = () => {
    setShowProfile(false);
  };

  const handleLoginOpt = (type) => {
    loginType.current = type;
    setAuthMode("login");
    setAuthError("");
    setShowLogin(true);
  };

  const handleHideLogin = () => {
    setShowLogin(false);
    setAuthError("");
  };

  const getAuthErrorText = (reason) => {
    switch (reason) {
      case "already_exists":
        return "Account already exists. Please login.";
      case "invalid_credentials":
        return "Invalid email or password.";
      case "invalid_password":
        return "Password must be at least 6 characters.";
      case "invalid_email":
        return "Please enter a valid gmail address.";
      case "invalid_type":
        return "Invalid account type.";
      default:
        return "Unable to authenticate right now.";
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");

    const role = loginType.current;
    const mail = e.target.mail.value.trim().toLowerCase();
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword?.value;

    if (authMode === "register" && password !== confirmPassword) {
      setAuthError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const endpoint =
        authMode === "register"
          ? "http://localhost:8080/register"
          : "http://localhost:8080/login";

      const res = await axios.post(endpoint, {
        mail,
        password,
        type: role,
      });

      if (res.data.status) {
        localStorage.setItem("auth", res.data.auth);
        setShowLogin(false);
        setAuthError("");

        if (!res.data.valid) {
          if (res.data.candidate) {
            navigate("/CandidateLogin");
          } else {
            navigate("/EmployerLogin");
          }
        }

        dispatch(
          headerSliceAction.setLoginInfo({
            Authenticated: true,
            role,
            mail,
          })
        );
      } else {
        setAuthError(getAuthErrorText(res.data.reason));
      }
    } catch (error) {
      setAuthError("Unable to connect to server.");
    }

    setLoading(false);
  };

  const handleLogout = () => {
    handleHideProfile();
    localStorage.removeItem("auth");
    dispatch(headerSliceAction.setLoginInfo({ Authenticated: false }));
    dispatch(headerSliceAction.setLoginInfo({ role: "" }));
    navigate("/");
  };

  return (
    <>
      <nav
        className={`sticky top-0 left-0 right-0 lg:px-32 py-1 px-5 pt-4 md:pt-0 w-full flex items-center justify-between z-50 ${
          isInEmployerSection ? "bg-white" : "bg-faintGray"
        }`}
      >
        {/* left section of header */}
        <div className="flex justify-between w-26 items-center py-5">
          <PiListBold
            className="text-2xl mr-2  md:hidden"
            onClick={handleShowOptClick}
          />
          {/* for logo */}
          <Link to="/">
            <div className="w-10 mr-0 md:mr-14 md:w-16 rounded-lg md:rounded-2xl overflow-hidden">
              <img src={logo} alt="hello world" className="w-full " />
            </div>
          </Link>
          {/* ul for options */}
          {!isInEmployerSection && (
            <ul className="hidden md:flex space-x-8 text-slate-900 text-base leading-10  font-semibold  ">
              <li>
                <Link to="/" className="cursor-pointer">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/Jobs" className="cursor-pointer">
                  Jobs
                </Link>
              </li>
              <li>
                <Link to="/Companies" className="cursor-pointer">
                  Companies
                </Link>
              </li>
              <li>
                <Link to="/BookMarks" className="cursor-pointer">
                  BookMarks
                </Link>
              </li>
              <li>
                <Link to="/MyJobs" className="cursor-pointer">
                  MyJobs
                </Link>
              </li>
            </ul>
          )}
        </div>

        {/* Right section */}
        {loginInfo.Authenticated ? (
          <div className="relative">
            {showProfile ? (
              <div
                className="bg-white w-12 h-12 flex justify-center items-center rounded-full cursor-pointer"
                onClick={handleHideProfile}
              >
                <RxCross1 className="text-lg" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-full cursor-pointer overflow-hidden">
                <img
                  src={`http://localhost:8080${loginInfo.img}`}
                  alt="Profile Pic"
                  onClick={handleShowProfile}
                  className="h-full w-full"
                />
              </div>
            )}
            <div
              className={`${
                showProfile ? "absolute" : "hidden"
              } bg-white w-[300px] rounded-xl shadow-xl border border-slate-200 -bottom-48 right-0 p-4 transition-all duration-300`}
            >
              <div className="flex gap-3 items-center pb-3 border-b border-b-black border-opacity-25">
                <div className="w-11 h-11 rounded-full cursor-pointer overflow-hidden">
                  <img
                    src={`http://localhost:8080${
                      loginInfo.img
                    }?n=${Date.now()}`}
                    alt=""
                    className="h-full w-full"
                  />
                </div>
                <div>
                  <div className="font-semibold">{loginInfo.name}</div>
                  <div className="text-sm font-semibold opacity-60 leading-6">
                    {loginInfo.mail}
                  </div>
                </div>
              </div>
              <div
                className="flex gap-3 items-center py-3 cursor-pointer"
                onClick={() => {
                  if (loginInfo.role === "candidate") {
                    handleHideProfile();
                    navigate("/CandidateProfile");
                  } else if (loginInfo.role === "employer") {
                    handleHideProfile();
                    navigate("/Employer/Profile");
                  }
                }}
              >
                <IoPerson className="text-lg opacity-75" />{" "}
                <h1 className=" font-semibold opacity-60">View Profile</h1>
              </div>
              <div
                className="flex gap-3 items-center py-1 cursor-pointer"
                onClick={handleLogout}
              >
                <TbLogout className="text-xl text-red-600" />{" "}
                <h1 className=" font-semibold opacity-60">Logout</h1>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <button
              className="text-xs bg-transparent text-green-900 font-semibold md:text-base md:w-20 lg:w-fit leading-10"
              onClick={() => {
                handleLoginOpt("employer");
              }}
            >
              Employer Login
            </button>
            <button
              className="text-white py-2 px-3 text-xs md:text-base md:w-32 lg:w-fit bg-faintGreen  rounded  font-semibold text-[.95rem] ml-4 hover:text-faintGreen hover:bg-faintGray border-2 border-faintGreen"
              onClick={() => {
                handleLoginOpt("candidate");
              }}
            >
              Candidate Login
            </button>
          </div>
        )}
      </nav>

      {/* This section is for small screens only visible when three lines are clicked*/}
      <nav
        className={`w-full h-full fixed z-50 top-0 bottom-0 duration-700 ${
          showSideBar ? "left-0" : "left-[-110%]"
        } md:hidden flex gap-20`}
      >
        <div className="h-full w-full bg-white py-9 rounded-r-3xl space-y-4 z-50">
          <Link to="/" onClick={handleCloseOptClick}>
            <div className="overflow-hidden pl-6">
              <img src={logo} alt="" className="w-14 rounded-2xl" />
            </div>
          </Link>

          {/* Options list */}
          <div>
            <ul className="space-y-1 text-slate-900 text-base leading-10 py-5 font-semibold  ">
              <li onClick={handleCloseOptClick}>
                <Link to="/" className="flex gap-3 items-center pl-6">
                  <IoHomeOutline className="text-xl" />
                  Home
                </Link>
              </li>
              <li onClick={handleCloseOptClick}>
                <Link to="/Jobs" className="flex gap-3 items-center pl-6">
                  <PiBagSimple className="text-xl" />
                  Jobs
                </Link>
              </li>
              <li onClick={handleCloseOptClick}>
                <Link to="/Companies" className="flex gap-3 items-center pl-6">
                  <HiOutlineBuildingOffice2 className="text-xl" />
                  Companies
                </Link>
              </li>
              <li onClick={handleCloseOptClick}>
                <Link to="/BookMarks" className="flex gap-3 items-center pl-6">
                  <CiBookmark className="text-xl" />
                  BookMarks
                </Link>
              </li>
              <li onClick={handleCloseOptClick}>
                <Link to="/MyJobs" className="flex gap-3 items-center pl-6">
                  <GrSchedules className="text-xl opacity-85" />
                  MyJobs
                </Link>
              </li>
            </ul>
            {loginInfo.Authenticated ? (
              <>
                <div className="border-b border-b-black border-opacity-20"></div>
                <div
                  className="flex gap-3 items-center pl-6 pt-5"
                  onClick={() => {
                    handleLogout();
                    handleCloseOptClick();
                  }}
                >
                  <CiLogout className="text-xl text-red-700" /> Logout
                </div>
              </>
            ) : (
              ""
            )}
          </div>
        </div>
        <div className="bg-white h-fit w-fit mt-10 mr-8 p-2 rounded-full">
          {showSideBar && <RxCross1 onClick={handleCloseOptClick} />}
        </div>
      </nav>

      {/* Login Popup */}

      <section
        className={`fixed ${
          showLogin ? "flex" : "hidden"
        } w-full h-full bg-[#08080876] top-0 left-0 right-0 bottom-0 z-50 justify-center items-end md:items-center`}
      >
        <form onSubmit={handleAuthSubmit}>
          <div className="w-[100vw] md:max-w-md relative bg-white p-8 rounded-lg flex flex-col gap-4">
            <h1 className="text-xl font-bold capitalize">
              {loginType.current} {authMode}
            </h1>

            <input
              type="email"
              name="mail"
              placeholder="Eg: xyz@gmail.com"
              className="outline-faintGreen border border-slate-300 p-2 rounded-lg"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              className="outline-faintGreen border border-slate-300 p-2 rounded-lg"
              required
            />

            {authMode === "register" ? (
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                className="outline-faintGreen border border-slate-300 p-2 rounded-lg"
                required
              />
            ) : (
              ""
            )}

            <p className="text-sm opacity-65">
              {authMode === "register"
                ? "Create your account to continue"
                : "Use your email and password to continue"}
            </p>

            {authError ? (
              <p className="text-sm text-red-600 font-semibold">{authError}</p>
            ) : (
              ""
            )}

            <hr />

            <input
              type="submit"
              value={authMode === "register" ? "Create Account" : "Login"}
              className="bg-faintGreen text-white p-2 w-full rounded-md outline-none font-semibold text-lg"
            />

            <button
              type="button"
              className="text-faintGreen font-semibold"
              onClick={() => {
                setAuthError("");
                setAuthMode((prev) => (prev === "login" ? "register" : "login"));
              }}
            >
              {authMode === "login"
                ? "New user? Create account"
                : "Already have an account? Login"}
            </button>

            <div className="absolute bg-black text-white md:text-black md:bg-transparent p-2 rounded-full right-5 -top-10 md:top-5 cursor-pointer">
              <RxCross1
                className="text-base md:text-lg"
                onClick={handleHideLogin}
              />
            </div>

            <div
              className={`${
                loading ? "absolute" : "hidden"
              } z-50 bg-white rounded-lg flex justify-center items-center top-0 left-0 right-0 bottom-0 `}
            >
              <Spinner />
            </div>
          </div>
        </form>
      </section>
    </>
  );
};

export default Header;
