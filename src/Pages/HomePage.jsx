import { useContext } from "react";
import Button from "../Components/UI/Button";
import { useJobs } from "../hooks/useJobs"
import { AuthContext } from "../Context/AuthContext";
import { faBriefcase, faLaptopHouse, faUserGraduate } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SkeletonCard from "../Components/UI/SkeletonCard";
import JobCard from "../Components/Jobs/JobCard";
import { Link } from "react-router-dom";


export default function HomePage() {

    const { isLoggedIn, isEmployer } = useContext(AuthContext);
    const { data: jobs = [], isLoading } = useJobs();
  const FeaturedJobs = jobs.filter(j => j.isNew).slice(0, 3);
    const stats = [
      { label: "Open Position", value: jobs.length, icon: faBriefcase },
      {
        label: "Remote Jobs",
        value: jobs.filter((j) => j.workMode === "Remote").length,
        icon: faLaptopHouse,
      },
      {
        label: "Junior Roles",
        value: jobs.filter((j) => (j.level === "Junior")).length,
        icon: faUserGraduate,
      },
    ];

    return (
      <>
        <div className="space-y-16">
          <section
            style={{ minHeight: "calc(100vh - 150px)" }}
            className="text-center py-16 space-y-6 flex flex-col justify-center items-center"
          >
            <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-xs font-medium px-3 py-1.5 rounded-full border border-blue-200 dark:border-blue-800">
              <span className="font-bold">{jobs.length}+</span> Jobs Avaliable
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              Find Your Next
            </h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
              Discover top frontend opportunities at Egypt's leading tech
              companies. Remote, hybrid, and on-site roles available.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Link to='/jobs'>
                <Button size="lg">Browser All Jobs</Button>
              </Link>
              {!isLoggedIn && (
                <Link to="/register">
                  <Button variant="secondary" size="lg">
                    Create Account
                  </Button>
                </Link>
              )}
              {isEmployer && (
                <a href="#">
                  <Button variant="secondary" size="lg">
                    Post a Job
                  </Button>
                </a>
              )}
            </div>
          </section>
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-center rounded-xl"
              >
                <div className="p-5">
                  <FontAwesomeIcon
                    className="text-5xl text-blue-600 dark:text-blue-400"
                    icon={s.icon}
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-5">
                    {s.label}
                  </p>
                </div>
                <p className="text-lg text-gray-500 dark:text-gray-400 flex justify-between items-center border-t border-gray-300 dark:border-gray-400 p-3">
                  Length: <span className="text-xl font-bold">{s.value}</span>
                </p>
              </div>
            ))}
          </section>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Latest Opportunities
              </h2>
              <Link
                to={"/jobs"}
                className="text-sm tet-blue-600 dark:text-blue-400 hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {isLoading
                ? Array(3)
                    .fill(0)
                    .map((_, i) => <SkeletonCard key={i} />)
                : FeaturedJobs.map((job) => <JobCard key={job.id} job={job} />)}
              <div></div>
            </div>
          </section>
        </div>
      </>
    );
}