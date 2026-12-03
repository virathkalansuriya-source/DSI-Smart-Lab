interface FooterProps {
  onNavigateDirectory: () => void;
}

export function Footer({ onNavigateDirectory }: FooterProps) {
  return (
    <footer className="bg-primary text-on-primary border-t border-primary-hover">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
        <div className="font-body text-body-sm text-primary-container">
          DSI Smart Lab | Footwear Testing &amp; Quality Assurance Information System
        </div>
        <div className="flex items-center gap-gutter-lg">
          <button
            type="button"
            onClick={onNavigateDirectory}
            className="font-label text-label-md text-on-primary hover:underline cursor-pointer whitespace-nowrap"
          >
            Standards (SATRA / ISO)
          </button>
          <button
            type="button"
            onClick={onNavigateDirectory}
            className="font-label text-label-md text-on-primary hover:underline cursor-pointer whitespace-nowrap"
          >
            Master Directory
          </button>
        </div>
        <div className="font-body text-body-sm text-primary-container">
          Copyright © DSI Samson Industries. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
