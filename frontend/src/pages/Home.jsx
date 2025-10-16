import JobCard from "../components/JobCard.jsx";
import { jobsData } from "../utils/data.js";
import SearchBar from "../components/SearchBar.jsx";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredJobs = jobsData.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Welcome to Job Listing Portal</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <div>
        {filteredJobs.length ? (
          filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
        ) : (
          <p>No jobs found.</p>
        )}
      </div>
    </div>
  );
}
