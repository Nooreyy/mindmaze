// The full story of Chapter 1.
// Only server files may import this file, because it contains the answers.
export const chapter1 = {
  title: "The Last Cup of Chai",
  briefing: [
    "A storm hits Lahore. At 11:30 pm, the antique dealer Seth Kamal Haider is found dead in the study of his old haveli.",
    "His last cup of chai was poisoned. The next morning, he was going to sign a new will and make an important call to the police.",
    "Six people had a reason to stop him. Two of them worked together. Find both.",
  ],

  scenes: [
    {
      key: "study",
      name: "The Study",
      image: "/images/auth-haveli.jpg",
      text: "The lamp is still burning. A chair lies on its side, as if someone fell.",
      hint: "Look closely at the desk and at the fallen chair.",
    },
    {
      key: "library",
      name: "The Library",
      image: "/images/scene-library.jpg",
      text: "Dr. Faisal left his bag here during dinner. The old iron safe is locked.",
      hint: "Check the doctor's bag and the waste paper basket. The safe needs a code.",
    },
    {
      key: "gate",
      name: "The Haveli Gate",
      image: "/images/scene-gate.jpg",
      text: "Rain has washed the courtyard, but the guard writes everything down.",
      hint: "The guard booth is on the left. Something was dropped on the right.",
    },
  ],

  suspects: [
    {
      key: "zara",
      name: "Zara Haider",
      age: 27,
      role: "Niece, art restorer",
      image: "/images/suspect-zara.jpg",
      statement:
        "Uncle Kamal and I argued about the will, I admit it. But I was on a video call in my room until eleven. Just before that, I heard glass break.",
      followUp: {
        clue: "will",
        text: "Yes, I lose everything in the new will. So do Nadia and Hamza. Ask them how they feel about it.",
      },
    },
    {
      key: "faisal",
      name: "Dr. Faisal Qureshi",
      age: 45,
      role: "Family doctor",
      image: "/images/suspect-faisal.jpg",
      statement:
        "I checked Kamal's heart at nine thirty and left at 10:20. He was tired, but he was fine. I left my bag in the library during dinner.",
      followUp: {
        clue: "bag",
        text: "My heart medicine is gone! In a large dose it kills. During dinner only Bilal left the table. He said he had a phone call to make.",
      },
    },
    {
      key: "rafiq",
      name: "Rafiq Ahmed",
      age: 58,
      role: "Servant for 30 years",
      image: "/images/suspect-rafiq.jpg",
      statement:
        "I made his chai at 10:30, like every night. At 11:30 I came to take the cup, and I found him on the floor.",
      followUp: {
        clue: "teacup",
        text: "I made it, but I did not carry it in. Begum Nadia took the tray from me in the corridor. She had never done that before.",
      },
    },
    {
      key: "bilal",
      name: "Bilal Sheikh",
      age: 35,
      role: "Business partner",
      image: "/images/suspect-bilal.jpg",
      statement:
        "We had dinner, we talked about business, and I left at 10:15. I hardly know the rest of the family.",
      followUp: {
        clue: "register",
        text: "The register says 11:05? The guard must be wrong. It was dark, and it was raining. I have nothing more to say.",
      },
    },
    {
      key: "nadia",
      name: "Nadia Haider",
      age: 38,
      role: "Second wife",
      image: "/images/suspect-nadia.jpg",
      statement:
        "I had a headache, so I went to sleep at ten. Rafiq took him the chai, as always. I heard nothing.",
      followUp: {
        clue: "earring",
        text: "My earring? I must have lost it there last week. No, wait, I wore it at dinner tonight. I do not remember.",
      },
    },
    {
      key: "hamza",
      name: "Hamza Haider",
      age: 24,
      role: "Son",
      image: "/images/suspect-hamza.jpg",
      statement:
        "We shouted at dinner, everybody heard it. I owe people money and he refused to help. I left at 9:40 to cool down.",
      followUp: {
        clue: "register",
        text: "You saw the register. Out at 9:40, back at 11:30. I was angry with my father, but I was not even here.",
      },
    },
  ],

  // x and y are the place on the picture, in percent
  clues: [
    {
      key: "watch",
      scene: "study",
      title: "Broken pocket watch",
      description:
        "The glass cracked when Kamal fell. The hands stopped at 10:50. On the back: “To my son Kamal, 14 August 1987.”",
      type: "Object",
      x: 69,
      y: 63,
    },
    {
      key: "teacup",
      scene: "study",
      title: "Cold cup of chai",
      description:
        "A bitter smell under the cardamom. Somebody dissolved a large dose of medicine in it.",
      type: "Object",
      x: 61,
      y: 51,
    },
    {
      key: "earring",
      scene: "study",
      title: "Gold earring",
      description:
        "It lies under the fallen chair. One gold earring, with a small letter N on the clasp.",
      type: "Object",
      x: 20,
      y: 76,
    },
    {
      key: "will",
      scene: "study",
      title: "Draft of a new will",
      description:
        "The haveli goes to a charity school. Nadia, Zara and Hamza get nothing. The signing was planned for tomorrow at 9:00 am.",
      type: "Document",
      x: 88,
      y: 62,
    },
    {
      key: "bag",
      scene: "library",
      title: "Open doctor's bag",
      description:
        "Every bottle has its own place. The place for the heart medicine is empty.",
      type: "Object",
      x: 49,
      y: 57,
    },
    {
      key: "note",
      scene: "library",
      title: "Coded note",
      description:
        "A crumpled paper from the basket: “NFFU BU UFO GPSUZ. CVSO UIJT. O” It makes no sense yet.",
      type: "Document",
      x: 75,
      y: 75,
    },
    {
      key: "register",
      scene: "gate",
      title: "Gate register",
      description:
        "Hamza: out 9:40, in 11:30. Dr. Faisal: out 10:20. Bilal Sheikh: out 11:05.",
      type: "Document",
      x: 9,
      y: 54,
    },
    {
      key: "umbrella",
      scene: "gate",
      title: "Black umbrella",
      description:
        "Dropped by someone in a hurry. On the handle are the letters B.S.",
      type: "Object",
      x: 90,
      y: 72,
    },
    // These two clues are the prizes for the puzzles
    {
      key: "ledger",
      scene: "",
      title: "Secret ledger",
      description:
        "A list of fake antiques sold as real ones. Every profit is divided between “Bilal” and “Nadia”. Kamal wrote on the last page: “I know everything.”",
      type: "Document",
    },
    {
      key: "message",
      scene: "",
      title: "The decoded message",
      description:
        "“Meet at ten forty. Burn this. N” Somebody was not asleep at ten.",
      type: "Document",
    },
  ],

  puzzles: [
    {
      key: "safe",
      title: "The iron safe",
      question:
        "A four digit code opens the safe. A card on the door says: “The year my father gave me time.”",
      hint: "A father gave Kamal something that shows the time. Read the back of it.",
      answer: "1987",
      needsClue: "",
      prize: "ledger",
      scene: "library",
      x: 15,
      y: 44,
    },
    {
      key: "code",
      title: "The coded note",
      question:
        "The note says: “NFFU BU UFO GPSUZ”. Every letter has moved one step forward in the alphabet. What does it really say?",
      hint: "Go one step back: N becomes M, F becomes E. The first word is MEET.",
      answer: "MEET AT TEN FORTY",
      needsClue: "note",
      prize: "message",
    },
  ],

  minimumClues: 6,
  culprits: ["bilal", "nadia"],
  ending: [
    "Kamal had discovered that Bilal and Nadia were selling fake antiques in his name. In the morning, he was going to tell the police.",
    "During dinner, Bilal stole the medicine from the doctor's bag. At 10:30, Nadia took the tray from Rafiq and put the medicine in the chai.",
    "They met in the study at 10:40 to make sure it worked. Kamal fell at 10:50, and his watch stopped. Bilal ran to his car and dropped his umbrella. Nadia never noticed her missing earring.",
  ],
};
