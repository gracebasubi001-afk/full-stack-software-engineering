interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Grace Basubi",
  location: "Kakuma",
  goals: ["become a full-stack developer", "build projects that help my community"],
  githubUrl: "https://github.com/gracebasubi001-afk",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(" and ")}.`;
}

console.log(introduce(me));