import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useJobs } from "../hooks/useJobs";
import { Link } from "react-router-dom";
import Button from "../Components/UI/Button";
import StatCard from "../Components/UI/StatCard";
import SkeletonCard from "../Components/UI/SkeletonCard";
import Card from "../Components/UI/Card";
import Badge from "../Components/UI/Badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
export default function DashboardPage() {
  const { user, isEmployer } = useContext(AuthContext);
  const { data: jobs = [], isLoading } = useJobs();

  const myJobs = jobs.filter((j) => j.companyId === user.id);
  const appliedIds = JSON.parse(localStorage.getItem("applied_jobs") || "[]");
  const appliedJobs = jobs.filter((j) => appliedIds.includes(j.id));

  return (
    <>
      <div className="space-y-8">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="text">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Welcome, {user.name}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 capitalize">
              {user.role} Account
            </p>
          </div>
          {isEmployer && (
            <Link to='/jobs/create'>
              <Button>Post a Job</Button>
            </Link>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {isEmployer ? (
            <>
              <StatCard label={"Jobs Posted"} value={myJobs.length} />
              <StatCard
                label={"Total Applicants"}
                value={myJobs.reduce((a, j) => a + j.applicants, 0)}
              />
              <StatCard
                label={"Remote Jobs"}
                value={myJobs.filter((j) => j.workMode === "Remote").length}
              />
              <StatCard label={"Active Jobs"} value={myJobs.length} />
            </>
          ) : (
            <>
              <StatCard label={"Applied Jobs"} value={appliedJobs.length} />
              <StatCard label={"Total Jobs"} value={jobs.length} />
              <StatCard
                label={"Remote Jobs"}
                value={jobs.filter((j) => j.workMode === "Remote").length}
              />
              <StatCard
                label={"Junior Roles"}
                value={jobs.filter((j) => j.level === "Junior").length}
              />
            </>
          )}
        </div>
        <div className="space-y-4">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            {isEmployer ? "Your Job Postings" : "Applied Jobs"}
          </h2>
          {isLoading && [1, 2, 3, 4, 5].map((i) => <SkeletonCard key={i} />)}
          {!isLoading && (isEmployer ? myJobs : appliedJobs).length === 0 && (
            <Card className="p-8 text-center">
              <p className="text-gray-400 text-sm mb-3">
                {isEmployer
                  ? "No Jobs Posted Yet"
                  : "You Haven't Applied to Any Jobs Yet."}
              </p>
              <Link to={isEmployer ? "/jobs/create" : "/jobs"}>
                <Button variant="secondary" size="sm">
                  {isEmployer ? "Post Your First Job" : "Browse Jobs"}
                </Button>
              </Link>
            </Card>
          )}
          {!isLoading &&
            (isEmployer ? myJobs : appliedJobs).map((job) => (
              <Card key={job.id} className="p-5">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                      {job.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {job.company} . {job.location}
                    </p>
                    <div className="flex gap-2 mt-3 flex-wrap">
                      <Badge variant="gray">{job.workMode}</Badge>
                      <Badge variant="gray">{job.level}</Badge>
                      {isEmployer && (
                        <Badge variant="blue">
                          {job.applicants} Applicants
                        </Badge>
                      )}
                      {!isEmployer && (
                        <Badge variant="green">
                          <FontAwesomeIcon
                            icon={faCheck}
                            className="text-green-500 text-sm"
                          />
                          Applied
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Link to={`/jobs/${job.id}`}>
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
        </div>
      </div>
    </>
  );
}
