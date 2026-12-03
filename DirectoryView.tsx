import { CATEGORIES, TEST_METHODS, type TestCategoryId } from '../data/testMethods';

interface DirectoryViewProps {
  activeCategory: TestCategoryId | 'All';
  searchQuery: string;
  onCategoryChange: (category: TestCategoryId | 'All') => void;
  onSearchChange: (query: string) => void;
  onSelectTest: (testId: string) => void;
}

export function DirectoryView({
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onSelectTest,
}: DirectoryViewProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredMethods = TEST_METHODS.filter((m) => {
    const catMatch = activeCategory === 'All' || m.cat === activeCategory;
    const textMatch =
      !q ||
      m.id.toLowerCase().includes(q) ||
      m.name.toLowerCase().includes(q) ||
      m.machine.toLowerCase().includes(q) ||
      m.std.toLowerCase().includes(q) ||
      m.cat.toLowerCase().includes(q);
    return catMatch && textMatch;
  });

  const filterOptions: Array<{ id: TestCategoryId | 'All'; label: string }> = [
    { id: 'All', label: `All (${TEST_METHODS.length})` },
    ...CATEGORIES.map((c) => ({
      id: c.id,
      label: `${c.id} (${c.count})`,
    })),
  ];

  return (
    <div className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-lg text-on-surface">
            Master Test Directory
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Complete inventory of standardized SATRA, ISO, and DSI custom footwear testing equipment.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-surface border border-outline-variant self-start md:self-auto">
          <span className="material-symbols-outlined text-[16px] text-success" aria-hidden="true">
            verified
          </span>
          <span className="font-mono text-mono-sm text-on-surface tabular-nums whitespace-nowrap">
            Showing {filteredMethods.length} of {TEST_METHODS.length} Methods
          </span>
        </div>
      </div>

      {/* Search & Category Filters */}
      <div className="bg-surface rounded-md border border-outline-variant p-gutter-md flex flex-col gap-gutter-md">
        <div className="relative flex items-center">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[20px] text-on-surface-variant absolute left-3 pointer-events-none"
          >
            search
          </span>
          <input
            id="dir-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Filter test directory by standard code, Machine ID, or keyword"
            placeholder="Filter by standard code (e.g. TM 161, ISO 4649), Machine ID (DSI-MC-001), or keyword..."
            className="w-full pl-10 pr-24 py-2.5 rounded bg-background text-on-surface border border-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-body text-body-md placeholder:text-on-surface-variant"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 px-2.5 py-1 rounded-sm text-label-md font-label text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Filter by testing category"
        >
          {filterOptions.map((option) => {
            const isActive = activeCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onCategoryChange(option.id)}
                className={`px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-surface rounded-md border border-outline-variant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container border-b border-outline-variant">
              <tr>
                <th
                  scope="col"
                  className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant uppercase tracking-wide whitespace-nowrap"
                >
                  Machine ID
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant uppercase tracking-wide"
                >
                  Test Name &amp; Apparatus
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant uppercase tracking-wide whitespace-nowrap"
                >
                  Standard Number
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant uppercase tracking-wide whitespace-nowrap"
                >
                  Category
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant uppercase tracking-wide text-right whitespace-nowrap"
                >
                  Quick View
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filteredMethods.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-gutter-md py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <p className="font-body text-body-md text-on-surface-variant">
                        No laboratory methods match your current search or category filter.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onCategoryChange('All');
                          onSearchChange('');
                        }}
                        className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover transition-colors cursor-pointer"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredMethods.map((m) => (
                  <tr
                    key={m.id}
                    onClick={() => onSelectTest(m.id)}
                    className="hover:bg-surface-container transition-colors duration-100 cursor-pointer"
                  >
                    <td className="px-gutter-md py-3.5 tabular-nums whitespace-nowrap">
                      <span className="font-mono text-mono-sm text-primary font-medium">
                        {m.id}
                      </span>
                    </td>
                    <td className="px-gutter-md py-3.5">
                      <div className="font-title text-title-md text-on-surface">
                        {m.name}
                      </div>
                      <div className="font-body text-body-sm text-on-surface-variant">
                        {m.machine}
                      </div>
                    </td>
                    <td className="px-gutter-md py-3.5 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-accent-container text-on-accent-container font-mono text-mono-sm">
                        {m.std}
                      </span>
                    </td>
                    <td className="px-gutter-md py-3.5 whitespace-nowrap">
                      <span className="font-body text-body-md text-on-surface-variant">
                        {m.cat}
                      </span>
                    </td>
                    <td className="px-gutter-md py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectTest(m.id);
                        }}
                        className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:underline cursor-pointer"
                      >
                        <span>Quick View</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          open_in_new
                        </span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
