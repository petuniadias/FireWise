export const QUESTIONS = [
  {
    _id: "a00000000000000000000001",
    text: "When is the best time to clear dry vegetation?",
    topic: "prevention",
    explanation: "Clearing before summer removes fuel before the high-risk season.",
    options: [
      {
        text: "Before summer",
        is_correct: true
      },
      {
        text: "In August",
        is_correct: false
      },
      {
        text: "After a fire",
        is_correct: false
      },
      {
        text: "Never",
        is_correct: false
      }
    ]
  },
  {
    _id: "a00000000000000000000002",
    text: "Which tree resists fire best?",
    topic: "vegetation",
    explanation: "Cork oak bark insulates the tree from heat.",
    options: [
      {
        text: "Eucalyptus",
        is_correct: false
      },
      {
        text: "Maritime pine",
        is_correct: false
      },
      {
        text: "Cork oak",
        is_correct: true
      }
    ]
  },
  {
    _id: "a00000000000000000000003",
    text: "What number do you call to report a fire in Portugal?",
    topic: "emergency",
    explanation: "112 is the European emergency number.",
    options: [
      {
        text: "118",
        is_correct: false
      },
      {
        text: "112",
        is_correct: true
      },
      {
        text: "800",
        is_correct: false
      }
    ]
  }
];

export const EVENTS = [
  {
    _id: "e00000000000000000000001",
    description: "A neighbour wants to burn leftovers on a windy day.",
    options: [
      {
        text: "Ask them to wait",
        outcome: "positive",
        message: "Good call: wind spreads fire quickly.",
        consequence: {
          coins: 10
        }
      },
      {
        text: "Ignore it",
        outcome: "negative",
        message: "The fire got close to your land.",
        consequence: {
          fire_risk: 10
        }
      }
    ]
  }
];
