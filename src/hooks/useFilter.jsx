import { useState } from "react";
import { useMemo } from "react";
const JOBS_PER_PAGE = 5;

export function useFilter(jobs = []) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [modeFilter, setModeFilter] = useState('All');
    const [levelFilter, setLevelFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);

    const filteredJobs = useMemo(() => {
        
        return jobs.filter(job => {
            
            if (typeFilter !== 'All' && job.type !== typeFilter) return false;

            if (modeFilter !== 'All' && job.workMode !== modeFilter) return false;

            if (levelFilter !== 'All' && job.level !== levelFilter) return false;

            if (search) {
                const q = search.toLowerCase();
                const matches = job.title.toLowerCase().includes(q) || job.company.toLowerCase().includes(q) || job.stack.join(' ').toLowerCase().includes(q) || job.location.toLowerCase().includes(q);
                if (!matches) return false;
            }

            return true;

        })

    }, [jobs, search, typeFilter, levelFilter, modeFilter]);

    const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);

    const startIndex = (currentPage - 1) * JOBS_PER_PAGE;

    const paginatedJobs = filteredJobs.slice(startIndex, startIndex + JOBS_PER_PAGE);

    const handleFilterChange = (setter) => (value) => {
        setter(value);
        setCurrentPage(1);
    }

    return {
        search,
        typeFilter, levelFilter, modeFilter, currentPage,
        setSearch: handleFilterChange(setSearch),
        setModeFilter: handleFilterChange(setModeFilter),
        setLevelFilter: handleFilterChange(setLevelFilter),
        setTypeFilter: handleFilterChange(setTypeFilter),
        setCurrentPage,

        filteredJobs,
        paginatedJobs,
        totalPages,
        totalCount: filteredJobs.length,

    }


}