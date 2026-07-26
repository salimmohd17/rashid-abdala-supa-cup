import {
  FaFutbol,
  FaFlag,
  FaClipboardCheck,
  FaUsers,
} from "react-icons/fa";

export const getOfficials = (team) => {
  const { referee } = team.final;

  return [
    {
      title: "Referee",
      value:
        typeof referee === "string"
          ? referee
          : referee?.main || "Not Available",
      icon: FaFutbol,
      color: "bg-amber-100 text-amber-500",
    },
    {
      title: "Assistant 1",
      value: referee?.assistant1 || "Not Available",
      icon: FaFlag,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Assistant 2",
      value: referee?.assistant2 || "Not Available",
      icon: FaFlag,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Fourth Official",
      value: referee?.fourthOfficial || "Not Available",
      icon: FaClipboardCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Commissioner",
      value: referee?.commissioner || "Not Available",
      icon: FaUsers,
      color: "bg-purple-100 text-purple-600",
    },
  ];
};

export const getOfficialsSummary = (team) => [
  {
    label: "Weather",
    value: team.final.weather,
  },
  {
    label: "Attendance",
    value: team.final.attendance.toLocaleString(),
  },
  {
    label: "Kickoff",
    value: team.final.kickoff,
  },
];