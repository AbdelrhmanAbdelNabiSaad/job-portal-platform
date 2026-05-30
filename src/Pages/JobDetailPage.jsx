import { Link, useParams } from "react-router-dom";
import Card from "../Components/UI/Card";
import { useApplyJob, useJob } from "../hooks/useJobs";
import Spinner from "../Components/UI/Spinner";
import Badge from "../Components/UI/Badge";
import Button from "../Components/UI/Button";
import { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

const modeColor = { Remote: "green", "On-site": "red", Hybrid: "amber" };
const levelColor = { Junior: "blue", Mid: "purple", Senior: "gray" };

export default function JobDetailPage() {
  const { id } = useParams();
  const { data: job, isLoading, isError } = useJob(id);
  const { isLoggedIn, user } = useContext(AuthContext);

  const applyMutation = useApplyJob();

  const [applied, setApplied] = useState(() => {
    const stored = JSON.parse(localStorage.getItem(`applied_jobs`) || "[]");
    return stored.includes(id);
  });

  const handleApply = async () => {
    if (!isLoading || applied) {
      await applyMutation.mutateAsync({ jobId: id, userId: user.id });
      setApplied(true);
    }
  };

  if (isLoading) {
    return (
      <>
        <div className="flex items-center justify-center">
          <Spinner size="lg" />
        </div>
      </>
    );
  }

  if (isError || !job) {
    return (
      <>
        <div className="text-center py-20">
          <p className="text-gray-500 dark:text-gray-400">Job Not Found</p>
          <Link
            to={"/jobs"}
            className="px-10 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-400 dark:hover:bg-blue-500 transition-colors rounded-lg"
          >
            Back
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          to={"/jobs"}
          className="px-10 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-400 dark:hover:bg-blue-500 transition-colors rounded-lg"
        >
          Back
        </Link>
        <Card className="p-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                <span className="text-base font-bold text-blue-700 dark:text-blue-400">
                  {job.company.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  {job.title}
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  {job.company} . {job.location}
                </p>
                <div className="flex gap-2 mt-3 flex-wrap">
                  <Badge variant={modeColor[job.workMode]}>
                    {job.workMode}
                  </Badge>
                  <Badge variant={levelColor[job.level]}>{job.level}</Badge>
                  <Badge variant="gray">{job.type}</Badge>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {job.salary}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Per Month</p>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-6">
            {!isLoggedIn ? (
              <>
                <Link to="/login">
                  <Button>Login To Apply</Button>
                </Link>
              </>
            ) : applied ? (
              <>
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm font-medium">
                  Applied Successfully
                </div>
              </>
            ) : (
              <>
                <Button onClick={handleApply} loading={applyMutation.isPending}>
                  Apply Now
                </Button>
              </>
            )}
            <span className="text-xs text-gray-400">
              {job.applicants} Applicants
            </span>
          </div>
        </Card>
        <Card className="p-6 space-y-4">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            About The Role
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {job.description}
          </p>
        </Card>
        <Card className="p-6 space-y-4">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Requirements
          </h2>
          <ul className="space-y-2">
            {job.requirements.map((req, i) => (
              <li
                className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                key={i}
              >
                <FontAwesomeIcon
                  className="text-blue-600 dark:text-blue-400"
                  icon={faCheck}
                />
                {req}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-6 space-y-4">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {job.stack.map((t) => (
              <Badge variant="blue" key={t}>
                {t}
              </Badge>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
