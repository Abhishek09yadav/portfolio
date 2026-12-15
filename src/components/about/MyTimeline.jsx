"use client";
import React from "react";
import { Timeline } from "primereact/timeline";

// PrimeUI license banner is suppressed via NEXT_PUBLIC_PRIMEUI_LICENSE in .env

export default function MyTimeline() {
  const events = [
    {
      status: "Ramaiah Institute of Technology",
      date: "Aug 2018 – June 2022",
      icon: "pi pi-graduation-cap",
      color: "#42A5F5",
      details:
        "Bachelor of Engineering(B.E) in Computer Science and Engineering - Bengaluru, KA",
    },
    {
      status: "Intern at SkillVertex",
      date: "Sept 2021 – Nov 2021",
      icon: "pi pi-briefcase",
      color: "#66BB6A",
      details:
        "Built user interfaces and improved client engagement through reward interfaces.",
    },
    {
      status: "Full Stack Developer at Istakapaza",
      date: "Apr 2023 – Feb 2024",
      icon: "pi pi-briefcase",
      color: "#FFA726",
      details: "Led front-end development using React.js.",
    },
    {
      status: "Full Stack Developer at Mphasis",
      date: "Feb 2024 – May 2024",
      icon: "pi pi-briefcase",
      color: "#AB47BC",
      details:
        "Developed REST APIs, backend services and participated in agile ceremonies.",
    },
    {
      status: "Full Stack Developer at JeeVijay",
      date: "Nov 2024 – Aug 2025",
      icon: "pi pi-briefcase",
      color: "#EC407A",
      details:
        "Built scalable MERN stack apps, integrated Razorpay, deployed on Render/Vercel.",
    },
    {
      status: "Frontend Developer at Nobel Software Systems",
      date: "Nov 2025 – Dec 2026",
      icon: "pi pi-briefcase",
      color: "#26A69A",
      details:
        "Optimized GIS rendering for 60,000+ records and built reusable React components for API-driven dashboards.",
    },
  ];

  return (
    <div className="card mx-auto mt-6 w-full">
      <h2 className="text-4xl py-4 font-bold mb-6">
        Education and Work Timeline
      </h2>
      <Timeline.Root align="alternate" className="w-full">
        {events.map((item, index) => (
            <Timeline.Event
              key={item.status}
              className={`flex w-full items-stretch ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
            <Timeline.Opposite className="hidden w-[calc(50%-12px)] shrink-0 md:block" />
              <Timeline.Separator className="flex w-6! shrink-0 flex-col items-center">
                <Timeline.Marker className="z-10 flex items-center justify-center rounded-full p-2 bg-transparent!">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    <i className={item.icon}></i>
                  </span>
                </Timeline.Marker>
              {index !== events.length - 1 && (
                  <Timeline.Connector className="w-0.5! flex-1 bg-purple-500/60" />
                )}
              </Timeline.Separator>
            <Timeline.Content className="w-[calc(100%-24px)] shrink-0 px-4 md:w-[calc(50%-12px)]">
                <div className="text-left py-4">
                  <h4 className="font-semibold">{item.status}</h4>
                  <p className="text-sm text-yellow-500">{item.date}</p>
                  <p className="mt-1">{item.details}</p>
                </div>
              </Timeline.Content>
            </Timeline.Event>
        ))}
      </Timeline.Root>
    </div>
  );
}
