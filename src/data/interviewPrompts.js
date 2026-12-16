export const INTERVIEW_AWARENESS = {
  sectionLabel: '12 / COMMUNICATION AND PERSPECTIVE',
  heading: 'Confidence Through Understanding.',
  description:
    'Interview preparation can involve thoughtful communication, awareness of public issues, personal reflection and the ability to engage respectfully with different perspectives.',
  image: '/assets/images/upsc/stage-interview.jpg',
  imageAlt: 'Academic seminar room illustrating thoughtful discussion and interview preparation awareness',
  areas: [
    { number: '01', title: 'Self-Awareness', description: 'Reflecting on interests, motivations and experiences.' },
    { number: '02', title: 'Public Service Motivation', description: 'Exploring reasons for considering a career in public service.' },
    { number: '03', title: 'Current-Affairs Discussion', description: 'Discussing contemporary public issues using reliable information.' },
    { number: '04', title: 'Structured Communication', description: 'Communicating ideas clearly and logically.' },
    { number: '05', title: 'Ethical Reasoning', description: 'Considering responsibilities, competing interests and possible consequences.' },
    { number: '06', title: 'Administrative Awareness', description: 'Developing general awareness of public institutions and administrative responsibilities.' },
    { number: '07', title: 'Listening and Interpretation', description: 'Understanding questions before developing a response.' },
    { number: '08', title: 'Professional Conduct', description: 'Exploring respectful interaction, appropriate presentation and responsible communication.' },
  ],
  prompts: [
    {
      id: 'ip-1',
      prompt: 'What interests you about public service?',
      reflectionAngle: 'Consider connecting personal academic interests, civic observation and long-term administrative curiosity rather than offering generic slogans.',
    },
    {
      id: 'ip-2',
      prompt: 'How can technology support better public administration?',
      reflectionAngle: 'Discuss service clarity, recordkeeping and accessibility while acknowledging digital divides, privacy safeguards and human oversight.',
    },
    {
      id: 'ip-3',
      prompt: 'Why is accountability important in public institutions?',
      reflectionAngle: 'Explore how answerability builds citizen trust, strengthens procedural fairness and supports continuous institutional learning.',
    },
    {
      id: 'ip-4',
      prompt: 'What are some challenges associated with urban development?',
      reflectionAngle: 'Examine housing, water stewardship, public transit, waste management and coordination among urban local bodies.',
    },
    {
      id: 'ip-5',
      prompt: 'How can public institutions encourage citizen participation?',
      reflectionAngle: 'Reflect on accessible local forums, clear public communication, multilingual outreach and responsive feedback channels.',
    },
  ],
  notice:
    'These prompts are illustrative discussion examples only. No actual mock interview appointments, official board simulations or automated personality evaluations are provided.',
};

export default INTERVIEW_AWARENESS;
