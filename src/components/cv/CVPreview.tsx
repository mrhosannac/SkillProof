import React, { useEffect, useRef, useState } from "react";
import type { CVData } from "@/types/cv";
import type { FieldOfInterest } from "@/context/AppContext";
import { getFieldLabels } from "@/types/cv";

interface CVPreviewProps {
  data: CVData;
  field: FieldOfInterest;
  previewRef: React.RefObject<HTMLDivElement>;
}

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;
const MARGIN = 30; // ~0.8cm at 96dpi

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-5 mb-2">
    <h2 className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "#111" }}>{children}</h2>
    <div className="h-px mt-1" style={{ backgroundColor: "rgba(0,0,0,0.2)" }} />
  </div>
);

const textStyle: React.CSSProperties = {
  wordWrap: "break-word",
  overflowWrap: "break-word",
  wordBreak: "break-word",
  minWidth: 0,
};

const CVPreview = ({ data, field, previewRef }: CVPreviewProps) => {
  const labels = getFieldLabels(field);
  const { header } = data;
  const contentRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(1);

  const contactParts = [
    header.phone, header.email, header.linkedin, header.githubOrPortfolio, header.cityCountry,
  ].filter(Boolean);

  const hasSkills = data.skillCategories.some((c) => c.name && c.skills);
  const hasExperience = data.workExperience.some((e) => e.jobTitle || e.company);
  const hasProjects = data.projects.some((p) => p.title);
  const hasEducation = !!(data.education.degree || data.education.institution);
  const hasCertifications = data.certifications.some((c) => c.name);
  const hasAwards = data.awards.some((a) => a.description);

  const usableHeight = A4_HEIGHT - MARGIN * 2;

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      const h = el.scrollHeight;
      setPageCount(Math.max(1, Math.ceil(h / usableHeight)));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [usableHeight]);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Hidden full-content div for PDF export */}
      <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
        <div
          ref={previewRef}
          style={{
            width: A4_WIDTH,
            padding: MARGIN,
            backgroundColor: "white",
            color: "#111",
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            lineHeight: 1.6,
            ...textStyle,
          }}
        >
          <CVContent
            data={data}
            header={header}
            contactParts={contactParts}
            labels={labels}
            hasSkills={hasSkills}
            hasExperience={hasExperience}
            hasProjects={hasProjects}
            hasEducation={hasEducation}
            hasCertifications={hasCertifications}
            hasAwards={hasAwards}
          />
        </div>
      </div>

      {/* Visible paginated preview */}
      {Array.from({ length: pageCount }, (_, pageIdx) => (
        <div
          key={pageIdx}
          className="shadow-lg border border-border/30 rounded-sm"
          style={{
            width: A4_WIDTH,
            height: A4_HEIGHT,
            backgroundColor: "white",
            overflow: "hidden",
            position: "relative",
            flexShrink: 0,
          }}
        >
          <div
            ref={pageIdx === 0 ? contentRef : undefined}
            style={{
              position: pageIdx === 0 ? "relative" : "absolute",
              top: pageIdx === 0 ? 0 : 0,
              left: 0,
              width: A4_WIDTH,
              padding: MARGIN,
              color: "#111",
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              lineHeight: 1.6,
              transform: pageIdx > 0 ? `translateY(-${pageIdx * usableHeight}px)` : undefined,
              ...textStyle,
            }}
          >
            <CVContent
              data={data}
              header={header}
              contactParts={contactParts}
              labels={labels}
              hasSkills={hasSkills}
              hasExperience={hasExperience}
              hasProjects={hasProjects}
              hasEducation={hasEducation}
              hasCertifications={hasCertifications}
              hasAwards={hasAwards}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

interface CVContentProps {
  data: CVData;
  header: CVData["header"];
  contactParts: string[];
  labels: ReturnType<typeof getFieldLabels>;
  hasSkills: boolean;
  hasExperience: boolean;
  hasProjects: boolean;
  hasEducation: boolean;
  hasCertifications: boolean;
  hasAwards: boolean;
}

const CVContent = ({
  data, header, contactParts, labels,
  hasSkills, hasExperience, hasProjects, hasEducation, hasCertifications, hasAwards,
}: CVContentProps) => (
  <>
    {/* Header */}
    <div className="text-center mb-1" style={textStyle}>
      <h1 className="text-2xl font-bold tracking-tight" style={{ color: "#111", ...textStyle }}>
        {header.fullName || "Your Name"}
      </h1>
      {header.roleTitle && (
        <p className="text-sm font-medium mt-0.5" style={{ color: "hsl(153,100%,26%)", ...textStyle }}>{header.roleTitle}</p>
      )}
      {contactParts.length > 0 && (
        <p className="text-[11px] mt-1.5" style={{ color: "#888", ...textStyle }}>{contactParts.join("  |  ")}</p>
      )}
    </div>

    {/* Summary */}
    {data.summary && (
      <>
        <SectionHeading>Professional Summary</SectionHeading>
        <p className="text-[12.5px]" style={{ color: "#444", ...textStyle }}>{data.summary}</p>
      </>
    )}

    {/* Skills */}
    {hasSkills && (
      <>
        <SectionHeading>{labels.skillsHeading}</SectionHeading>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1">
          {data.skillCategories.filter((c) => c.name && c.skills).map((cat, i) => (
            <div key={i} className="flex text-[12px]" style={{ minWidth: 0 }}>
              <span className="font-semibold mr-1.5 whitespace-nowrap shrink-0" style={{ color: "#333" }}>{cat.name}:</span>
              <span style={{ color: "#666", ...textStyle }}>{cat.skills}</span>
            </div>
          ))}
        </div>
      </>
    )}

    {/* Experience */}
    {hasExperience && (
      <>
        <SectionHeading>{labels.experienceHeading}</SectionHeading>
        {data.workExperience.filter((e) => e.jobTitle || e.company).map((exp, i) => (
          <div key={i} className="mb-3" style={textStyle}>
            <div className="flex justify-between items-baseline gap-2" style={{ minWidth: 0 }}>
              <p className="text-[12.5px] min-w-0 flex-1" style={textStyle}>
                <span className="font-bold" style={{ color: "#111" }}>{exp.jobTitle}</span>
                {exp.company && <span style={{ color: "#666" }}>{" — "}{exp.company}</span>}
                {exp.location && <span style={{ color: "#999" }}>, {exp.location}</span>}
              </p>
              {(exp.startDate || exp.endDate) && (
                <span className="text-[11px] whitespace-nowrap shrink-0" style={{ color: "#999" }}>
                  {exp.startDate}{exp.endDate && ` – ${exp.endDate}`}
                </span>
              )}
            </div>
            <ul className="list-disc ml-4 mt-1 space-y-0.5">
              {exp.achievements.filter(Boolean).map((ach, j) => (
                <li key={j} className="text-[12px]" style={{ color: "#444", ...textStyle }}>{ach}</li>
              ))}
            </ul>
          </div>
        ))}
      </>
    )}

    {/* Projects */}
    {hasProjects && (
      <>
        <SectionHeading>{labels.projectsHeading}</SectionHeading>
        {data.projects.filter((p) => p.title).map((proj, i) => (
          <div key={i} className="mb-3" style={textStyle}>
            <p className="text-[12.5px]" style={textStyle}>
              <span className="font-bold" style={{ color: "#111" }}>{proj.title}</span>
            </p>
            {proj.tools && <p className="text-[11px] italic" style={{ color: "#999", ...textStyle }}>{proj.tools}</p>}
            <ul className="list-disc ml-4 mt-0.5 space-y-0.5">
              {proj.description && <li className="text-[12px]" style={{ color: "#444", ...textStyle }}>{proj.description}</li>}
              {proj.keyResult && <li className="text-[12px] font-medium" style={{ color: "#444", ...textStyle }}>{proj.keyResult}</li>}
            </ul>
          </div>
        ))}
      </>
    )}

    {/* Education */}
    {hasEducation && (
      <>
        <SectionHeading>Education</SectionHeading>
        <div className="flex justify-between items-baseline gap-2" style={{ minWidth: 0 }}>
          <p className="text-[12.5px] min-w-0 flex-1" style={textStyle}>
            <span className="font-bold" style={{ color: "#111" }}>{data.education.degree}</span>
            {data.education.institution && <span style={{ color: "#666" }}>{" — "}{data.education.institution}</span>}
            {data.education.location && <span style={{ color: "#999" }}>, {data.education.location}</span>}
          </p>
          {data.education.graduationYear && (
            <span className="text-[11px] whitespace-nowrap shrink-0" style={{ color: "#999" }}>{data.education.graduationYear}</span>
          )}
        </div>
        {data.education.coursework && (
          <p className="text-[11px] mt-0.5" style={{ color: "#888", ...textStyle }}>Relevant Coursework: {data.education.coursework}</p>
        )}
      </>
    )}

    {/* Certifications */}
    {hasCertifications && (
      <>
        <SectionHeading>Certifications</SectionHeading>
        <ul className="list-disc ml-4 space-y-0.5">
          {data.certifications.filter((c) => c.name).map((cert, i) => (
            <li key={i} className="text-[12px]" style={{ color: "#444", ...textStyle }}>
              <span className="font-medium">{cert.name}</span>
              {cert.issuingBody && <span style={{ color: "#888" }}> — {cert.issuingBody}</span>}
              {cert.year && <span style={{ color: "#999" }}> ({cert.year})</span>}
            </li>
          ))}
        </ul>
      </>
    )}

    {/* Tools & Technologies */}
    {data.toolsTechnologies && (
      <>
        <SectionHeading>Tools & Technologies</SectionHeading>
        <p className="text-[12px]" style={{ color: "#666", ...textStyle }}>{data.toolsTechnologies}</p>
      </>
    )}

    {/* Awards */}
    {hasAwards && (
      <>
        <SectionHeading>Awards, Leadership & Memberships</SectionHeading>
        <ul className="list-disc ml-4 space-y-0.5">
          {data.awards.filter((a) => a.description).map((award, i) => (
            <li key={i} className="text-[12px]" style={{ color: "#444", ...textStyle }}>
              <span className="font-medium" style={{ color: "#888" }}>[{award.type}]</span> {award.description}
            </li>
          ))}
        </ul>
      </>
    )}
  </>
);

export default CVPreview;
