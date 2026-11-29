/* Pretest questions. Edit prompts, choices, correct answers, and explanations here.
   answer is the zero-based option index: 0 = first choice, 1 = second, 2 = third.
   See SOURCES.md for signage source notes. */
/* Educational sign recreations. Sources and layout limits are in SOURCES.md. */
window.QUESTION_BANKS = window.QUESTION_BANKS || {};
window.QUESTION_BANKS.pretest = [
  {
    "scene": "01 / AIRPORT",
    "tag": "Find your bus",
    "type": "airport",
    "context": "You're at LaGuardia Terminal B and want to connect to the subway at 74 St\u2013Broadway.",
    "question": "Which bus area should you follow?",
    "options": [
      {
        "title": "Local MTA Buses",
        "sub": "Q90 / Q72",
        "location": "1",
        "heading": "Local MTA Buses",
        "busRoutes": [
          "Q90",
          "Q72"
        ]
      },
      {
        "title": "MTA Buses to Subway",
        "sub": "Q70 / M60",
        "location": "2",
        "heading": "MTA Buses to Subway",
        "busRoutes": [
          "Q70",
          "M60"
        ]
      },
      {
        "title": "Rental Car Shuttles",
        "sub": "Rental cars",
        "location": "3",
        "heading": "Rental Car Shuttles",
        "busRoutes": [
          "Rental cars"
        ]
      }
    ],
    "answer": 1,
    "explanation": "Choose the panel listing Q70 and M60, then board the free Q70 LaGuardia Link toward Jackson Heights / 74 St-Broadway. M60 is a different, paid route. Q90 goes toward Flushing and Q72 serves a different route through Queens. Rental car shuttles serve rental car facilities rather than this planned subway connection. The numbered panels are educational recreations, not verified boarding locations.",
    "reviewExplanation": "Take the free Q70 LaGuardia Link to Jackson Heights / 74 St-Broadway. M60 is a different, paid route. Local MTA routes and rental car shuttles are not this planned connection.",
    "visualNote": "Educational boarding-area panels. Numbers and groupings are illustrative, not verified current LaGuardia signs.",
    "feedback": [
      "Q90 heads toward Flushing and Q72 follows a different Queens route. Neither is the planned Q70 connection to Jackson Heights / 74 St-Broadway.",
      "Take the free Q70 LaGuardia Link to Jackson Heights / 74 St-Broadway. M60 is a different, paid route. Local MTA routes and rental car shuttles are not this planned connection.",
      "Rental car shuttles take passengers to rental car facilities. They are not the free Q70 connection to Jackson Heights / 74 St-Broadway."
    ]
  },
  {
    "scene": "02 / SUBWAY",
    "tag": "Find the right platform",
    "type": "direction",
    "context": "You're at 74 St\u2013Broadway and need to reach Grand Central.",
    "question": "Which subway sign should you follow?",
    "options": [
      {
        "title": "7",
        "sub": "Manhattan \u00b7 34 St\u2013Hudson Yards",
        "lines": [
          "Manhattan",
          "34 St\u2013Hudson Yards"
        ],
        "routes": [
          "7"
        ]
      },
      {
        "title": "7",
        "sub": "Flushing \u00b7 Flushing\u2013Main St",
        "lines": [
          "Flushing",
          "Flushing\u2013Main St"
        ],
        "routes": [
          "7"
        ]
      },
      {
        "title": "E",
        "sub": "Manhattan \u00b7 World Trade Center",
        "lines": [
          "Manhattan",
          "World Trade Center"
        ],
        "routes": [
          "E"
        ]
      }
    ],
    "answer": 0,
    "explanation": "Choose the 7 toward 34 St\u2013Hudson Yards in Manhattan and get off at Grand Central\u201342 St. Flushing\u2013Main St is the opposite direction. The E serves the connected Jackson Hts\u2013Roosevelt Av station, but it does not stop at Grand Central. The 7 local serves 74 St\u2013Broadway; do not assume the diamond 7 express stops there.",
    "reviewExplanation": "Take the Manhattan bound 7 toward 34 St-Hudson Yards. The Flushing bound 7 goes the other way. The E does not stop at Grand Central."
  },
  {
    "scene": "03 / TRANSFER",
    "tag": "Choose your transfer",
    "type": "direction",
    "context": "You've arrived at Grand Central and need to reach the station near your hotel on East 52nd Street.",
    "question": "Which train should you take?",
    "options": [
      {
        "title": "6",
        "sub": "Uptown and The Bronx \u00b7 Local",
        "lines": [
          "Uptown &",
          "The Bronx"
        ],
        "routes": [
          "6"
        ],
        "service": "Local"
      },
      {
        "title": "4 / 5",
        "sub": "Uptown and The Bronx \u00b7 Express",
        "lines": [
          "Uptown &",
          "The Bronx"
        ],
        "routes": [
          "4",
          "5"
        ],
        "service": "Express"
      },
      {
        "title": "4 / 5 / 6",
        "sub": "Downtown and Brooklyn",
        "lines": [
          "Downtown &",
          "Brooklyn"
        ],
        "routes": [
          "4",
          "5",
          "6"
        ]
      }
    ],
    "answer": 0,
    "explanation": "The uptown 6 local stops at 51 St. During regular weekday daytime service, the 4 and 5 are express in Manhattan and skip 51 St. Downtown is the opposite direction. On a combined Downtown & Brooklyn sign, the 6 serves downtown Manhattan only; the 4 and 5 provide Brooklyn service. Late-night service and planned changes can differ.",
    "reviewExplanation": "During regular weekday daytime service, the uptown 6 local stops at 51 St. The 4 and 5 express trains skip it. Downtown is the opposite direction; the 6 does not serve Brooklyn."
  },
  {
    "scene": "04 / ARRIVAL",
    "tag": "Recognize your stop",
    "type": "station",
    "context": "You're riding the uptown 6 train. Your hotel is the Hilton Garden Inn at 206 East 52nd Street. You want to get off at the closest subway station to your hotel.",
    "question": "Which station should you exit at for your hotel?",
    "options": [
      {
        "title": "51 St",
        "sub": "51 St",
        "lines": [
          "51 St"
        ]
      },
      {
        "title": "59 St",
        "sub": "59 St",
        "lines": [
          "59 St"
        ]
      },
      {
        "title": "Grand Central\u201342 St",
        "sub": "Grand Central\u201342 St",
        "lines": [
          "Grand Central",
          "42 St"
        ]
      }
    ],
    "answer": 0,
    "explanation": "Get off at 51 St. Grand Central\u201342 St is where you transferred, and 59 St is farther uptown. Match the station name to your route rather than counting stops alone.",
    "reviewExplanation": "Exit at 51 St for the hotel on East 52nd Street. Grand Central is where you transferred, and 59 St is farther uptown."
  },
  {
    "scene": "05 / STREET",
    "tag": "Read the street signs",
    "type": "street",
    "context": "You've exited at 51 St and need to reach 206 East 52nd Street.",
    "question": "Which street sign should you follow?",
    "options": [
      {
        "title": "E 52 ST",
        "sub": "East 52nd Street",
        "street": "E 52"
      },
      {
        "title": "W 52 ST",
        "sub": "West 52nd Street",
        "street": "W 52"
      },
      {
        "title": "E 42 ST",
        "sub": "East 42nd Street",
        "street": "E 42"
      }
    ],
    "answer": 0,
    "explanation": "E 52 ST means East 52nd Street. W 52 ST is on the west side, and E 42 ST is a different numbered street. Also check the avenue, building number, and walking direction to reach 206 East 52nd Street.",
    "reviewExplanation": "E 52 ST means East 52nd Street. Check the avenue and building number as well to find 206 East 52nd Street."
  }
];
