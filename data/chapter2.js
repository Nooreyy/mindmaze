// The full story of Chapter 2.
// Only server files may import this file, because it contains the answers.
export const chapter2 = {
  title: "The Unfinished Story",
  briefing: [
    "Mahnoor Tariq, the editor of the student magazine, did not come home on Thursday night. Her backpack was found outside her old college in Lahore.",
    "She was working on the biggest story of the year. Somebody did not want her to finish it.",
    "Four people knew about her story. One of them is lying. Find out who, before it is too late.",
  ],

  scenes: [
    {
      key: "campus",
      name: "The Campus",
      image: "/images/auth-campus.jpg",
      text: "The rain stopped at nine thirty. The old clock tower is always locked, and only a riddle opens it.",
      hint: "Look at the backpack, the brick pillar and the stone bench. Then look up at the tower.",
    },
    {
      key: "office",
      name: "The Magazine Office",
      image: "/images/scene-office.jpg",
      text: "Mahnoor left her desk lamp on. She planned to come back.",
      hint: "Check the wall, the desk and the pile of magazines. Her laptop needs a password.",
    },
  ],

  suspects: [
    {
      key: "salman",
      name: "Prof. Salman Mirza",
      age: 52,
      role: "Head of the scholarship committee",
      image: "/images/suspect-salman.jpg",
      statement:
        "A bright girl. I hope she is safe. On Thursday I gave my evening lecture until ten. Forty students saw me there.",
      followUp: {
        clue: "phone",
        text: "My pen? Yes, the Class of 2019 gave it to me. Anybody could have taken it from my desk. I have nothing more to say.",
      },
    },
    {
      key: "saad",
      name: "Saad Mehmood",
      age: 38,
      role: "Accounts officer",
      image: "/images/suspect-saad.jpg",
      statement:
        "She asked me many questions about the scholarship money. I told her I only make the payments. I went home at five for my daughter's birthday.",
      followUp: {
        clue: "email",
        text: "You read my email? Then you know. I was afraid to lose my job, but I told her the truth.",
      },
    },
    {
      key: "hira",
      name: "Hira Saleem",
      age: 24,
      role: "Roommate and best friend",
      image: "/images/suspect-hira.jpg",
      statement:
        "She went out at 8:45 with her backpack. She said she would be back by ten, with the biggest story of the year.",
      followUp: {
        clue: "list",
        text: "She checked every name on that list. She told me: “Hira, these students do not exist.”",
      },
    },
    {
      key: "danish",
      name: "Danish Ali",
      age: 25,
      role: "Former editor",
      image: "/images/suspect-danish.jpg",
      statement:
        "Everybody knows we argued. She took my place as editor. But I was in the hostel all evening, playing Ludo with my friends.",
      followUp: {
        clue: "backpack",
        text: "A ticket to Karachi? Her family lives in Multan, and she hates long bus trips. Somebody else bought that ticket.",
      },
    },
  ],

  // x and y are the place on the picture, in percent
  clues: [
    {
      key: "backpack",
      scene: "campus",
      title: "Mahnoor's backpack",
      description:
        "Inside is a bus ticket to Karachi, bought at 9:40 pm. The bag is dry, so somebody put it here after the rain stopped.",
      type: "Object",
      x: 34,
      y: 77,
    },
    {
      key: "notice",
      scene: "campus",
      title: "Wet notice",
      description:
        "“Thursday: no electricity tonight. All classes after 8 pm are cancelled.”",
      type: "Document",
      x: 82,
      y: 65,
    },
    {
      key: "log",
      scene: "campus",
      title: "Guard's log book",
      description:
        "Thursday, cars. Mr. Saad: out 5:10 pm. Prof. Mirza: in 7:30 pm, out 9:35 pm, in again 9:50 pm.",
      type: "Document",
      x: 91,
      y: 71,
    },
    {
      key: "list",
      scene: "office",
      title: "Scholarship list",
      description:
        "Six names are marked in red. Mahnoor wrote next to them: “Not in the student register. Who takes their money?”",
      type: "Document",
      x: 20,
      y: 35,
    },
    {
      key: "notebook",
      scene: "office",
      title: "Mahnoor's notebook",
      description:
        "The last line says: “S.M. will explain the list. Clock tower, Thursday, 9 pm. Come alone.”",
      type: "Document",
      x: 56,
      y: 62,
    },
    {
      key: "magazine",
      scene: "office",
      title: "The student magazine",
      description:
        "The magazine is called AWAAZ. On the cover Mahnoor wrote: “To find the truth, read everything backwards.”",
      type: "Object",
      x: 85,
      y: 67,
    },
    // These two clues are the prizes for the puzzles
    {
      key: "email",
      scene: "",
      title: "Email from Saad Mehmood",
      description:
        "“I only pay the names that the head of the committee sends me. I told him about the six names. He said I should forget them.”",
      type: "Document",
    },
    {
      key: "phone",
      scene: "",
      title: "Inside the clock tower",
      description:
        "Mahnoor's phone lies on the stairs. Next to it is a gold pen with the words “Class of 2019”. Higher up, a second door is locked.",
      type: "Object",
    },
  ],

  puzzles: [
    {
      key: "laptop",
      title: "Mahnoor's laptop",
      question:
        "The laptop asks for a password. A yellow note on the screen says: “Our name, but read it my way.”",
      hint: "Find the magazine in the office. Write its name backwards.",
      answer: "ZAAWA",
      needsClue: "",
      prize: "email",
      scene: "office",
      x: 46,
      y: 54,
    },
    {
      key: "tower",
      title: "The clock tower door",
      question:
        "The lock needs three digits. An old riddle is carved in the door: “The first is three times the second. The third is the first and the second together. All three together make sixteen.”",
      hint: "Try 2 for the second digit. Then the first digit is 6.",
      answer: "628",
      needsClue: "",
      prize: "phone",
      scene: "campus",
      x: 56.5,
      y: 23,
    },
  ],

  minimumClues: 5,
  culprits: ["salman"],
  ending: [
    "Mahnoor is found behind the second door of the clock tower. She is cold and tired, but she is safe.",
    "For three years, Professor Salman Mirza sent six false names to the accounts office and kept their scholarship money. Mahnoor found the list, and he promised to explain everything at the tower.",
    "His lecture was cancelled, but he forgot that the notice said so. He locked her in, took her backpack, bought a bus ticket to Karachi and left the bag outside after the rain. He wanted everybody to think that she ran away.",
    "On Monday, AWAAZ prints her story on the first page.",
  ],
};
