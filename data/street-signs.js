/* street-signs lesson: three teaching sections, then guided practice. */
window.LESSONS = window.LESSONS || {};
window.QUESTION_BANKS = window.QUESTION_BANKS || {};
window.LESSONS["street-signs"] = {
  "sections": [
    {
      "title": "Read the whole street name",
      "paragraphs": [
        "E 52 ST means East 52nd Street. Match the East or West prefix and the street number, not just 52.",
        "In Midtown, Fifth Avenue separates East and West street addresses. West 52nd Street is not the street in your hotel address."
      ],
      "visual": {
        "kind": "signs",
        "type": "street",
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
          }
        ]
      },
      "caption": "Classic street-sign style; real signs can use different lettering or suffix layouts."
    },
    {
      "title": "Use the numbered grid",
      "paragraphs": [
        "In this part of Manhattan, numbered streets increase as you walk north: East 51st, then East 52nd, then East 53rd.",
        "Avenues generally run north and south, while streets run east and west. Confirm your direction with successive street signs instead of trusting a phone compass alone."
      ],
      "visual": {
        "kind": "journey",
        "stops": [
          "E 51 St",
          "E 52 St",
          "E 53 St"
        ]
      },
      "caption": "Numbered street sequence when walking north; not a street-level turn instruction."
    },
    {
      "title": "Walk to 206 East 52nd Street",
      "paragraphs": [
        "Check the exit signs at 51 St. If you emerge at East 51st Street and Lexington Avenue, walk one block north to East 52nd Street. An exit already on East 52nd Street shortens that step.",
        "Walk east along East 52nd Street toward number 206 and confirm the Hilton Garden Inn name and building number. Exit positions vary; use marked crossings and current street signs."
      ],
      "visual": {
        "kind": "journey",
        "stops": [
          "51 St / Lexington Av",
          "Find E 52 St",
          "206 E 52 St: hotel"
        ]
      },
      "caption": "Illustrative walking sequence. This does not identify a particular station exit or crossing."
    }
  ]
};
window.QUESTION_BANKS["street-signs"] = [
  {
    "tag": "Find the hotel street",
    "context": "Your booking says 206 East 52nd Street. At an intersection, you compare three street names.",
    "question": "Which sign matches the address?",
    "type": "street",
    "options": [
      {
        "title": "E 53 ST",
        "sub": "East 53rd Street",
        "street": "E 53"
      },
      {
        "title": "W 52 ST",
        "sub": "West 52nd Street",
        "street": "W 52"
      },
      {
        "title": "E 52 ST",
        "sub": "East 52nd Street",
        "street": "E 52"
      }
    ],
    "answer": 2,
    "explanation": "Choose E 52 ST: East 52nd Street. Then confirm the building number 206.",
    "feedback": [
      "East 53rd Street is one numbered street north of the street you need.",
      "The number matches, but West is the wrong side for an East 52nd Street address.",
      "Both the East prefix and 52 match the hotel street."
    ]
  },
  {
    "tag": "Check your walking direction",
    "context": "You are at East 51st Street and walking north on an avenue.",
    "question": "Which numbered street comes next?",
    "type": "street",
    "options": [
      {
        "title": "E 50 ST",
        "sub": "East 50th Street",
        "street": "E 50"
      },
      {
        "title": "E 52 ST",
        "sub": "East 52nd Street",
        "street": "E 52"
      },
      {
        "title": "E 53 ST",
        "sub": "East 53rd Street",
        "street": "E 53"
      }
    ],
    "answer": 1,
    "explanation": "East 52nd Street comes immediately after East 51st Street when heading north.",
    "feedback": [
      "Street numbers decrease toward 50 when walking south here, not north.",
      "Heading north, the next numbered street after East 51st is East 52nd.",
      "East 53rd is after East 52nd; it is not the very next numbered street."
    ]
  }
];
