import { Link } from "react-router-dom";
import Badge from "../UI/Badge";
import Card from "../UI/Card";

const modeColor = { Remote: "green", "On-site": "red", Hybrid: "amber" };
const levelColor = { Junior: "blue", Mid: "purple", Senior: "gray" };

export default function JobCard({ job }) {
  console.log(job);
  return (
    <>
      <Link to={`/jobs/${job.id}`}>
        <Card className="p-5 hover:border-blue-300 dark:hover:border-blue-700 hover:translate-y-0.5 hover:shadow-sm transition-all duration-200 cursor-pointer">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                <span className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                  {job.company.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {job.title}
                  </h3>
                  {job.isNew && <Badge variant="blue">New</Badge>}
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {job.company} . {job.location}
                </p>
              </div>
            </div>
            <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap hidden sm:block">
              {job.salary}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-4 flex-wrap">
            <Badge variant={modeColor[job.workMode] || "gray"}>
              {job.workMode}
            </Badge>
            <Badge variant={levelColor[job.level] || "gray"}>{job.level}</Badge>
            <Badge variant="gray">{job.type}</Badge>
            {job.stack.map((tech) => (
              <Badge variant="gray" key={tech}>
                {tech}
              </Badge>
            ))}
            <span className="ml-auto text-xs text-gray-400">
              {job.applicants} Applicants
            </span>
          </div>
        </Card>
      </Link>
    </>
  );
}
