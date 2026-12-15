interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const malou: CohortMember = {
  name: "Malou Yien",
  location: "Kakuma Refugee Camp, Turkana County, Kenya",
  goals: [
    "Build strong full-stack software engineering skills",
    "Develop useful web applications that solve real-world problems",
    "Use technology to contribute positively to my community",
  ],
  githubUrl: "https://github.com/malouyienpuot",
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am based in ${member.location}, and my goals are to ${member.goals.join(", to ")}.`;
}

console.log(introduce(malou));
