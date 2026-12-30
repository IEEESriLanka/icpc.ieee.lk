import { TrophyIcon } from '@heroicons/react/24/outline';

export default function CompetitionAnnouncement() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full max-w-2xl mx-auto bg-white/10 backdrop-blur-md border border-[#FDBC1D]/50 rounded-2xl px-5 py-4 sm:px-8 sm:py-6 shadow-2xl"
    >
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-[#FDBC1D] rounded-xl shadow-lg shrink-0">
          <TrophyIcon className="w-7 h-7 text-[#143C68]" />
        </div>
        <div className="text-center sm:text-left">
          <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#FDBC1D] tracking-tight">
            The Competition Has Ended!
          </p>
          <p className="text-xs sm:text-sm text-white/90 font-medium">
            ICPC Sri Lanka 2026/27 Regional Onsite Round Results are Revealed!
          </p>
        </div>
      </div>
    </div>
  );
}
