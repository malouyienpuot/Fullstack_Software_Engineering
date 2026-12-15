export interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const malou: CohortMember = {
  name: "Malou Yien Puot",
  location: "Kakuma, Turkana County, Kenya",
  goals: ["Help build the digital world"],
  githubUrl: "https://github.com/malouyienpuot",
};

function introduce(member: CohortMember): string {
  const goals = member.goals
    .map((goal) => goal.trim())
    .filter((goal) => goal.length > 0)
    .map((goal) => goal.charAt(0).toLowerCase() + goal.slice(1));
  const goalLabel = goals.length <= 1 ? "my goal is to" : "my goals are to";
  const goalDescription = goals.length
    ? goals.join(", and to ")
    : "continue growing as a full-stack software engineer";

  return `Hello, my name is ${member.name}, I am based in ${member.location}, and ${goalLabel} ${goalDescription}.`;
}

console.log(introduce(malou));
