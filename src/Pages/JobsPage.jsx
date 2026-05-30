import { useFilter } from "../hooks/useFilter";
import { useJobs } from "../hooks/useJobs";
import Input from "../Components/UI/Input";
import FilterSidebar from "../Components/Jobs/FilterSidebar";
import SkeletonCard from "../Components/UI/SkeletonCard";
import Pagination from "../Components/Jobs/Pagination";
import ErrorState from "../Components/UI/ErrorState";
import EmptyState from "../Components/UI/EmptyState";
import JobCard from '../Components/Jobs/JobCard'
export default function JobsPage() {
  const { data: jobs = [], isLoading, isError, error, refetch } = useJobs();
  const {
    search,
    setSearch,
    typeFilter,
    levelFilter,
    modeFilter,
    setTypeFilter,
    setModeFilter,
    setLevelFilter,
    totalCount,
    currentPage,
    setCurrentPage,
    totalPages,
    paginatedJobs,
  } = useFilter(jobs);
  return (
    <>
      <div className="space-y-6">
        <div className="text">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Browse Jobs
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Find your next frontend opportunity
          </p>
        </div>
        <Input
          placeholder="Search by title, company, skill or location..."
          type="search"
          value={search}
          onChange={(e)=> setSearch(e.target.value)}
        />
        <div className="flex gap-8">
          <aside className="hidden sm:block w-1/4">
            <FilterSidebar
              totalCount={totalCount}
              typeFilter={typeFilter}
              onTypeChange={setTypeFilter}
              modeFilter={modeFilter}
              onModeChange={setModeFilter}
              levelFilter={levelFilter}
              onLevelChange={setLevelFilter}
            />
          </aside>
          <div className="job-list flex-1 space-y-3">
            {isLoading &&
              Array(5)
                .fill(0)
                .map((_, i) => <SkeletonCard key={i} />)}
            {isError && (
              <ErrorState message={error?.message} onRetry={refetch} />
            )}
            {!isLoading && !isError && paginatedJobs.length === 0 && (
              <EmptyState
                title={"No Jobs Found"}
                description={"Try Adjusting Your Search Or Filters"}
              />
            )}
            {!isLoading && !isError && paginatedJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </>
  );
}
