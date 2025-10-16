import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <div className="border rounded-xl p-5 shadow-md hover:shadow-lg bg-white dark:bg-gray-800">
      <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
      <p className="text-gray-600 dark:text-gray-300 mb-2">{job.company}</p>
      <p className="text-gray-500 text-sm mb-3">{job.location}</p>
       <div className="border p-4 rounded mb-2">
      <h2 className="font-bold">{job.title}</h2>
      <p>{job.company}</p>
    </div>
      {/* <p className="text-sm mb-4">const shortDescription = job?.description?.slice(0, 100) || "";
</p> */}
      <Link
        to={`/job/${job.id}`}
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        View Details
      </Link>
    </div>
  );
}
