import { ArrowTopRightOnSquareIcon, DocumentTextIcon, TableCellsIcon } from '@heroicons/react/24/outline';

export const metadata = {
  title: 'Downloads',
  description: 'Download ICPC Sri Lanka contest reports and results from Google Drive.',
};

const folders = [
  {
    title: "Directors' Report",
    description: 'Reports from the regional contest directors.',
    href: 'https://drive.google.com/drive/folders/19XGTyeHQ-u1PVfsYEAfPJyAMWCAcyiub?usp=sharing',
    icon: DocumentTextIcon,
  },
  {
    title: 'Results',
    description: 'ICPC Sri Lanka contest results in Excel format.',
    href: 'https://drive.google.com/drive/folders/1TRRiNEE0jg4SOrUNQNR0u9RxczAnGxkm?usp=sharing',
    icon: TableCellsIcon,
  },
];

export default function DownloadsPage() {
  return (
    <main className="bg-gray-50">
      <header className="bg-[#143C68] px-4 py-16 sm:py-20 text-center text-white">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">Downloads</h1>
        <div className="mx-auto my-5 h-2 w-20 rounded-full bg-[#FDBC1D]" />
        <p className="text-lg text-white/90">Open a folder in Google Drive to view or download files.</p>
      </header>
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-12 sm:grid-cols-2 sm:px-6 sm:py-16">
        {folders.map(({ title, description, href, icon: Icon }) => (
          <a
            key={title}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-start rounded-2xl border border-gray-200 bg-white p-6 text-[#143C68] shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-4 focus-visible:outline-[#143C68] sm:p-8"
          >
            <Icon className="mb-5 size-14 rounded-xl bg-[#FDBC1D] p-3" aria-hidden="true" />
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="mb-6 mt-2 text-gray-600">{description}</p>
            <span className="mt-auto flex items-center gap-2 font-semibold group-hover:underline">
              Open in Google Drive
              <ArrowTopRightOnSquareIcon className="size-5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </a>
        ))}
      </div>
    </main>
  );
}
