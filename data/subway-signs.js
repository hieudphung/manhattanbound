/* subway-signs lesson: three teaching sections, then guided practice. */
window.LESSONS = window.LESSONS || {};
window.QUESTION_BANKS = window.QUESTION_BANKS || {};
window.LESSONS["subway-signs"] = {
  "sections": [
    {
      "title": "Read the route, then the direction",
      "paragraphs": [
        "A colored circle identifies a route, such as the purple 7. Read its destination as well: the same 7 route runs in two directions.",
        "From 74 St-Broadway, Grand Central is in the Manhattan direction toward 34 St-Hudson Yards. Flushing-Main St is the opposite direction."
      ],
      "visual": {
        "kind": "signs",
        "type": "direction",
        "options": [
          {
            "title": "7",
            "sub": "Manhattan / 34 St-Hudson Yards",
            "lines": [
              "Manhattan",
              "34 St-Hudson Yards"
            ],
            "routes": [
              "7"
            ]
          },
          {
            "title": "7",
            "sub": "Flushing / Flushing-Main St",
            "lines": [
              "Flushing",
              "Flushing-Main St"
            ],
            "routes": [
              "7"
            ]
          }
        ]
      },
      "caption": "Compare the destinations; both circles identify the same 7 route."
    },
    {
      "title": "Check local and express service",
      "paragraphs": [
        "Local trains stop at every station on their local route. Express trains skip some stations, so a faster service may miss your stop.",
        "The 7 uses a circle for local and a diamond for express service in Queens. Our plan uses the local at 74 St-Broadway. For 51 St in Manhattan, use the 6 local during regular weekday daytime service."
      ],
      "visual": {
        "kind": "service"
      },
      "caption": "Simplified weekday daytime Lexington Avenue example; service changes and late nights can differ."
    },
    {
      "title": "Tap to enter with OMNY",
      "paragraphs": [
        "At the subway reader, tap your supported contactless credit or debit card, mobile wallet on a phone or watch, or an OMNY Card with value. Wait for confirmation, then enter.",
        "Use the same card or device consistently for transfers and fare capping. The free Q70 ride does not make subway entry free."
      ],
      "visual": {
        "kind": "payment"
      },
      "caption": "Illustrative reader and tap gesture, not an exact model of a station reader."
    }
  ]
};
window.QUESTION_BANKS["subway-signs"] = [
  {
    "tag": "Ride toward Grand Central",
    "context": "At 74 St-Broadway, a friend points out that both platforms show a purple 7. You still need the right direction.",
    "question": "Which sign gets you to Grand Central?",
    "type": "direction",
    "options": [
      {
        "title": "7",
        "sub": "Flushing / Flushing-Main St",
        "lines": [
          "Flushing",
          "Flushing-Main St"
        ],
        "routes": [
          "7"
        ]
      },
      {
        "title": "7",
        "sub": "Manhattan / 34 St-Hudson Yards",
        "lines": [
          "Manhattan",
          "34 St-Hudson Yards"
        ],
        "routes": [
          "7"
        ]
      },
      {
        "title": "E",
        "sub": "Manhattan / World Trade Center",
        "lines": [
          "Manhattan",
          "World Trade Center"
        ],
        "routes": [
          "E"
        ]
      }
    ],
    "answer": 1,
    "explanation": "Take the Manhattan-bound 7 toward 34 St-Hudson Yards. Grand Central is on that route.",
    "feedback": [
      "Flushing-Main St is away from Manhattan. Use the Manhattan destination toward Hudson Yards.",
      "Manhattan / 34 St-Hudson Yards is the correct 7 direction for Grand Central.",
      "The E does not stop at Grand Central. Match the 7 route as well as the Manhattan direction."
    ]
  },
  {
    "tag": "Enter the subway",
    "context": "You have reached the subway turnstile after leaving the free airport bus.",
    "question": "How should you pay to enter?",
    "type": "action",
    "options": [
      {
        "title": "Tap a supported card or device",
        "sub": "Contactless card, phone, watch, or funded OMNY Card",
        "icon": "tap"
      },
      {
        "title": "Insert cash at the turnstile",
        "sub": "Put bills into the gate",
        "icon": "cash"
      },
      {
        "title": "Walk through without paying",
        "sub": "The airport bus was free",
        "icon": "walk"
      }
    ],
    "answer": 0,
    "explanation": "Tap a supported contactless payment method on the OMNY reader and wait for confirmation.",
    "feedback": [
      "Tap a supported contactless method; a funded OMNY Card is also supported.",
      "Turnstiles do not accept bills directly. An OMNY vending machine can load an OMNY Card with value, then you tap that card at the gate.",
      "Only the Q70 ride is free in this plan. Pay the subway fare at the reader before entering."
    ]
  },
  {
    "tag": "Pick a service that stops",
    "context": "During regular weekday daytime service, you need to travel north from Grand Central to 51 St. Compare the stop patterns below.",
    "question": "Which service reaches your stop?",
    "type": "action",
    "options": [
      {
        "title": "4 / 5 Express",
        "sub": "Uptown"
      },
      {
        "title": "Either service",
        "sub": "Uptown"
      },
      {
        "title": "6 Local",
        "sub": "Uptown"
      }
    ],
    "answer": 2,
    "explanation": "Choose the local. A train is useful only if it serves the station where you need to get off.",
    "feedback": [
      "The express skips the stop you need. Take the local even if the express arrives first.",
      "These services do not make the same stops. Only the local serves your destination in this scenario.",
      "The local serves the destination, so it is the correct service."
    ],
    "visual": {
      "kind": "pattern"
    }
  }
];
