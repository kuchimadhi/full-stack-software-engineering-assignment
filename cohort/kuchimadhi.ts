interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Kuchi Madi",
  location: "Nakuru, Kenya",
  goals: [
    "Build strong full-stack software engineering skills",
    "Become confident with TypeScript and modern web development",
    "Collaborate with other developers using Git and GitHub",
  ],
  githubUrl: "https://github.com/kuchimadhi",
};

function introduce(member: CohortMember): string {
  const goals = member.goals.join(", ");
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${goals}.`;
}

console.log(introduce(member));
