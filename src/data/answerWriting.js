export const ANSWER_WRITING_DATA = {
  sectionLabel: '09 / THINK CLEARLY. WRITE EFFECTIVELY.',
  heading: 'A Good Answer Begins With Clear Thinking.',
  description:
    'Descriptive examination preparation can involve understanding questions, organising relevant information, developing balanced arguments and communicating ideas clearly.',
  stages: [
    {
      id: 'understand',
      number: '01',
      title: 'Understand the Question',
      description: 'Identify the topic, instructions and scope of the question.',
      tip: 'Underline the core keywords ("transparency", "accountability") and the directive ("Discuss") before drafting.',
    },
    {
      id: 'organise',
      number: '02',
      title: 'Organise Relevant Ideas',
      description: 'Select meaningful concepts, examples and supporting information.',
      tip: 'Group ideas logically—decision clarity, responsibility, institutional oversight and practical balance—so points do not repeat.',
    },
    {
      id: 'introduction',
      number: '03',
      title: 'Develop an Introduction',
      description: 'Provide concise context appropriate to the question.',
      tip: 'Define or frame public administration in two clear sentences without drifting into unrelated history.',
    },
    {
      id: 'discussion',
      number: '04',
      title: 'Structure the Main Discussion',
      description: 'Present relevant arguments, considerations and examples in an organised manner.',
      tip: 'Use distinct sub-points covering both institutional strengths and implementation nuances such as privacy and security balance.',
    },
    {
      id: 'conclusion',
      number: '05',
      title: 'Conclude Thoughtfully',
      description: 'Summarise the central discussion and provide an appropriate concluding perspective.',
      tip: 'Close with a measured synthesis linking procedures, institutional oversight and ethical conduct.',
    },
  ],
  sampleQuestion: {
    reference: 'ILLUSTRATIVE DESCRIPTIVE PROMPT — GENERAL STUDIES / GOVERNANCE',
    question: 'Discuss the importance of transparency and accountability in public administration.',
    annotations: [
      {
        id: 'intro',
        label: 'Introduction',
        stageRef: 'Stage 03 — Context Framing',
        text: 'Public administration involves the organisation and implementation of public responsibilities through institutions and administrative processes.',
        commentary: 'Establishes the institutional context concisely in one clear, neutral sentence.',
      },
      {
        id: 'main',
        label: 'Main Discussion',
        stageRef: 'Stage 04 — Balanced Analytical Points',
        points: [
          'Transparency can help make decisions and processes understandable.',
          'Accountability concerns responsibility for actions and decisions.',
          'Clear procedures may support administrative consistency.',
          'Accessible information can encourage informed public participation.',
          'Appropriate oversight mechanisms may help address administrative concerns.',
          'Implementation requires balancing openness with legitimate privacy and security considerations.',
        ],
        commentary:
          'Covers conceptual meaning, civic participation, oversight and a balanced consideration of privacy and security without exaggeration.',
      },
      {
        id: 'conclusion',
        label: 'Conclusion',
        stageRef: 'Stage 05 — Thoughtful Synthesis',
        text: 'Transparent and accountable administrative practices can contribute to responsible governance when supported by appropriate institutions, procedures and ethical decision-making.',
        commentary: 'Brings together institutional design, clear procedures and ethical leadership in a measured closing statement.',
      },
    ],
  },
  disclaimer:
    'Original illustrative answer-writing example. This does not represent an official model answer, examiner evaluation or guaranteed scoring strategy.',
};

export default ANSWER_WRITING_DATA;
