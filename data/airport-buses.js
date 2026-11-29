/* airport-buses lesson: three teaching sections, then guided practice. */
window.LESSONS = window.LESSONS || {};
window.QUESTION_BANKS = window.QUESTION_BANKS || {};
window.LESSONS["airport-buses"] = {
  "sections": [
    {
      "title": "Find the free Q70",
      "paragraphs": [
        "At Terminal B, look for the Q70 LaGuardia Link route number and name. This bus connects the airport to the subway at Jackson Heights.",
        "The Q70 is fare free. M60 and Q90 are different services; a bus at the airport is not automatically the right bus."
      ],
      "visual": {
        "kind": "signs",
        "type": "bus",
        "options": [
          {
            "title": "Q70",
            "sub": "LaGuardia Link",
            "destination": "Woodside / via Jackson Heights"
          }
        ]
      },
      "caption": "Educational bus-sign example; check the actual route number before boarding."
    },
    {
      "title": "Read route and destination together",
      "paragraphs": [
        "First match Q70. Then check that you are leaving the airport toward Jackson Heights and Woodside, not boarding an airport-bound bus.",
        "The destination may say Woodside or 61 St. That is the later end of the route; Jackson Heights is the transfer you need first."
      ],
      "visual": {
        "kind": "signs",
        "type": "bus",
        "options": [
          {
            "title": "Q70",
            "sub": "LaGuardia Link",
            "destination": "Woodside / via Jackson Heights"
          }
        ]
      },
      "caption": "Route number identifies the service; destination confirms which way it is traveling."
    },
    {
      "title": "Transfer at Jackson Heights",
      "paragraphs": [
        "Leave the Q70 at the Jackson Hts-Roosevelt Av / 74 St-Broadway subway complex. Follow the 7 route identifier for our planned journey.",
        "Woodside-61 St also connects to the 7, but our planned transfer is 74 St-Broadway. Subway entry has a fare even though the Q70 is free."
      ],
      "visual": {
        "kind": "journey",
        "stops": [
          "Terminal B",
          "Q70 to Jackson Heights",
          "74 St-Broadway: 7"
        ]
      },
      "caption": "Planned travel sequence, not directions to a particular doorway."
    }
  ]
};
window.QUESTION_BANKS["airport-buses"] = [
  {
    "tag": "Choose your airport bus",
    "context": "Your plan connects Terminal B with the subway at Jackson Heights. You want the fare-free bus.",
    "question": "Which bus should you board?",
    "type": "bus",
    "options": [
      {
        "title": "M60",
        "sub": "Select Bus Service",
        "destination": "Manhattan / 125 St"
      },
      {
        "title": "Q70",
        "sub": "LaGuardia Link",
        "destination": "Woodside / via Jackson Heights"
      },
      {
        "title": "Q90",
        "sub": "Limited",
        "destination": "Flushing"
      }
    ],
    "answer": 1,
    "explanation": "Q70 LaGuardia Link is the free service for our planned airport-to-subway connection. Match both the Q70 number and LaGuardia Link name.",
    "feedback": [
      "M60 serves a different route toward Upper Manhattan and is not fare free. Look for the Q70 instead.",
      "Q70 is the fare-free LaGuardia Link connection to Jackson Heights.",
      "Q90 heads toward Flushing. It replaced the former Q48 airport route, but it is not the free Q70 connection."
    ]
  },
  {
    "tag": "Choose the planned transfer",
    "context": "On the Q70, you are choosing where to leave the bus for the 7 train on our planned route.",
    "question": "Which transfer stop should you use?",
    "type": "station",
    "options": [
      {
        "title": "61 St-Woodside",
        "sub": "61 St-Woodside",
        "lines": [
          "61 St-Woodside"
        ]
      },
      {
        "title": "74 St-Broadway",
        "sub": "74 St-Broadway",
        "lines": [
          "74 St-Broadway"
        ]
      },
      {
        "title": "Flushing-Main St",
        "sub": "Flushing-Main St",
        "lines": [
          "Flushing-Main St"
        ]
      }
    ],
    "answer": 1,
    "explanation": "Use 74 St-Broadway at the Jackson Heights subway complex for our planned transfer.",
    "feedback": [
      "Woodside also connects to the 7, but the planned transfer in this lesson is the earlier Jackson Heights / 74 St-Broadway stop.",
      "74 St-Broadway is the planned 7 train connection at Jackson Heights.",
      "Flushing-Main St is not the Q70 transfer in our plan. Choose Jackson Heights / 74 St-Broadway."
    ]
  }
];
