// Education.jsx
// --------------
// Education page that highlights Education.
// Uses a SideBySideSection component to show image alongside academic details.
// Each card shows the degree, school and year up top, with highlights as badges below.

import mcmaster from "../assets/mcmaster.jpeg";
import texas from "../assets/texas.jpeg";
import SideBySideSection from "../components/SideBySideSection"; // SideBySide layout component

// Header + highlights layout for a single degree
function EducationCard({ degree, school, location, year, detail, highlights = [] }) {
  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <h2 className="min-w-0 text-xl font-bold text-[#F6B17A]">{degree}</h2>
        <span className="shrink-0 pt-1 text-sm font-semibold text-gray-300">
          {year}
        </span>
      </div>

      <p className="mt-1 text-sm text-gray-300">
        {school} <span className="text-gray-500">·</span> {location}
      </p>

      {detail && <p className="mt-1 text-sm text-gray-400">{detail}</p>}

      {highlights.length > 0 && (
        <>
          <hr className="my-4 border-white/10" />
          <ul className="flex flex-wrap gap-2">
            {highlights.map((h) => (
              <li
                key={h}
                className="rounded-full border border-[#F6B17A]/40 bg-[#F6B17A]/10 px-3 py-1 text-xs font-medium text-[#F6B17A]"
              >
                {h}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default function Education() {
  return (
    <div className="relative">
      {/* Content */}
      <section className="mx-auto max-w-6xl px-4 py-12 flex flex-col gap-10">
        <SideBySideSection
          imgSrc={texas}
          imgAlt="University of Texas at Austin"
          reverse
          contentClassName=""
        >
          <EducationCard
            degree="M.S. Artificial Intelligence"
            school="University of Texas at Austin"
            location="Austin, TX"
            year="Expected 2027"
            highlights={["Current GPA 4.0"]}
          />
        </SideBySideSection>

        <SideBySideSection
          imgSrc={mcmaster}
          imgAlt="McMaster University"
          contentClassName=""
        >
          <EducationCard
            degree="B.A.Sc Honours Computer Science"
            school="McMaster University"
            location="Hamilton, ON"
            year="2025"
            detail="Minor in Business"
            highlights={["3.9 GPA", "Dean's Honours List", "Graduated With Distinction"]}
          />
        </SideBySideSection>
      </section>
    </div>
  );
}
