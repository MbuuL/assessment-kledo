export default function Breadcrumbs({
  breadcrumbs,
}: {
  breadcrumbs: string[];
}) {
  return (
    <nav aria-label="breadcrumb" className="breadcrumb">
      <ol className="flex items-center gap-1.5 text-sm">
        {breadcrumbs.map((crumb, i) => {
          const isLast = i === breadcrumbs.length - 1;
          return (
            <li key={crumb} className="flex items-center gap-1.5">
              {i > 0 && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3.5 h-3.5 text-slate-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 18l6-6-6-6"
                  />
                </svg>
              )}
              <span
                className={
                  isLast
                    ? "font-semibold text-blue-600"
                    : "text-slate-400 hover:text-slate-600 cursor-pointer"
                }
              >
                {crumb}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
