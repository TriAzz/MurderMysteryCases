// ============================================================
// MYSTERY CASES — Case Data
// Noir Dossier design: all content is written as dossier artifacts
// ============================================================

export interface Character {
  name: string;
  role: string;
  description: string;
  details: string;
}

export interface EvidenceItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  detail: string;
  image?: string;
  images?: string[];
  isDecoy?: boolean;
}

export interface TestimonyEntry {
  speaker: string;
  role: string;
  transcript: string;
}

export interface AccusationQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Case {
  id: string;
  title: string;
  subtitle: string;
  difficulty: 'Novice' | 'Intermediate' | 'Expert';
  status: 'Open' | 'Cold' | 'Solved';
  summary: string;
  story: string[];
  characters: Character[];
  testimonies: TestimonyEntry[];
  evidence: EvidenceItem[];
  accusation: AccusationQuestion[];
  solution: string;
}

export const cases: Case[] = [
  {
    id: 'dead-end-hallway',
    title: 'Dead-End Hallway',
    subtitle: 'A murder. A vanishing killer. An impossible alibi.',
    difficulty: 'Intermediate',
    status: 'Open',
    summary:
      'A man is found stabbed in a corporate office hallway. The only witness claims the killer fled into a dead-end corridor — yet when the hallway was searched, it was completely empty. No killer. No weapon. No mask. The witness is now the prime suspect. But is the truth really that simple?',

    story: [
      `Detective's Log — Tuesday, 10:42 PM. The call came in just as I was finishing a cold cup of coffee at my desk. A stabbing at the Caldwell & Associates building downtown, fourth floor. I arrived to find the corridor already taped off and a pair of uniformed officers looking uncertain about what to do next.`,

      `The fourth floor of the Caldwell building is a long, straight main hallway lined with office doors and the occasional potted fern — the kind of corporate décor that is meant to suggest life but never quite manages it. About two-thirds of the way down this hallway, a perpendicular side corridor branches off to the right. It is short, poorly lit by a single flickering overhead tube, and it leads nowhere. A dead end. The only features of this side corridor are two doors facing each other: Storage Room A on the left and Storage Room B on the right.`,

      `Arthur Pendelton, 44, a mid-level accounts manager, was found face-down on the floor of the main hallway, approximately six feet from the entrance to the side corridor. He had been stabbed once, deeply, in the back. The paramedics had already confirmed there was nothing they could do. His briefcase lay open beside him, papers scattered. His reading glasses were still on his face, one lens cracked.`,

      `Standing near the body, wrapped in a paper cup of water and a borrowed jacket from one of the officers, was Clara Higgins — a marketing executive who works on the same floor. She was visibly distressed. Her mascara had run, and she kept pressing her fingers to her lips as though trying to hold something in. She told me she had been working late to finish a client presentation and had been the first to find Arthur.`,

      `Nearby, sitting stiffly on a bench outside the elevator lobby, was Daniel Vance — a young man, perhaps 24 or 25, with wire-rimmed glasses and an expensive-looking camera hanging around his neck. He introduced himself as a freelance photojournalist who had been commissioned to photograph the building's architecture for a design magazine. He had been in the building since early evening. He was pale and kept adjusting his glasses with his right hand, the camera resting in the crook of his right arm.`,

      `The third person on scene was Marcus Thorne, the building's night security guard — a broad-shouldered man in his late forties with close-cropped grey hair and the kind of stillness that comes from years of watching and waiting. He was stationed at the entrance to the side corridor, arms crossed, refusing to let anyone pass. He told me he was preserving the scene.`,

      `I examined the side corridor myself. Marcus stepped aside without a word. The hallway was narrow — perhaps four feet wide — and smelled faintly of cleaning fluid and old cardboard. Storage Room B was unlocked and cluttered: filing cabinets, stacked chairs, a broken office fan, several boxes of holiday decorations. Storage Room A was also unlocked, and noticeably more sparse — a mop, a bucket, a shelf of cleaning supplies, and bare concrete walls. As I paced the length of both rooms, something nagged at me. Storage Room A felt smaller than B. Not dramatically, but measurably. I stood in the doorway of each and compared the depth. A was definitely shorter.`,

      `I also noticed, near the entrance of the main hallway, a spilled paper cup of coffee on the floor — not near Arthur's body, but closer to the elevator bank, as though someone had been startled and dropped it while rushing. The coffee had already spread into a wide, dark stain. None of the three people present admitted to dropping it. I also found, snagged on the arm of a chair near the hallway's water cooler, a small torn piece of blue fabric — perhaps from a scarf or a coat. No one present was wearing blue.`,

      `Clara's account was the most dramatic. She told me she had been walking back from the printer room when she turned the corner and saw it: a figure in a dark mask, standing over Arthur, pulling a knife free. She was certain the killer was right-handed — she could see the hand clearly in the light from the overhead panel. The killer saw her, hesitated for a fraction of a second, then bolted down the side corridor. Clara screamed. Marcus appeared from the far end of the main hallway, and Daniel came from the direction of the elevator lobby. Clara pointed them toward the side corridor and told them the killer had gone in. Marcus took charge immediately, telling Daniel to come with him. Together, they went in to search. They came out a few minutes later saying the corridor was completely empty. No person, no mask, no knife.`,

      `Because of this apparent impossibility — a killer who vanished into a dead-end corridor — the responding officers quickly concluded that Clara must be lying. She became the prime suspect. But as I stood in that narrow side hallway, looking at the slightly-too-small Storage Room A, I was not so sure.`,
    ],

    characters: [
      {
        name: 'Arthur Pendelton',
        role: 'Victim',
        description:
          'Accounts manager at Caldwell & Associates. Age 44. Known for working late and keeping to himself.',
        details:
          'Arthur had been with the firm for eleven years. Colleagues described him as diligent but private. He had recently been assigned to a sensitive internal audit — a review of departmental expenses that had made at least one person uncomfortable. His notepad, recovered from his jacket pocket, contained a column of figures and the handwritten phrase "Audit tomorrow — confront C." The identity of "C" is widely assumed to be Clara. Arthur was not known to have any personal enemies, though the audit had apparently generated some quiet resentment on the floor.',
      },
      {
        name: 'Clara Higgins',
        role: 'Prime Suspect',
        description:
          'Marketing executive at Caldwell & Associates. Age 38. Found near the body. Claims to have witnessed the murder.',
        details:
          'Clara has worked at Caldwell for six years. She is well-regarded professionally, though she and Arthur were known to have had a tense exchange in the break room two weeks prior — the subject of which no one seems to know. She was working late on a client presentation and says she had no reason to harm Arthur. She is insistent that she saw a masked figure commit the murder and that the killer fled into the side corridor. She appeared genuinely shaken at the scene, though the officers noted she was the only person present without a clear alibi for the minutes immediately before the body was discovered.',
      },
      {
        name: 'Marcus Thorne',
        role: 'Witness — Security Guard',
        description:
          'Night security guard for the Caldwell building. Age 49. Has worked the building for three years.',
        details:
          'Marcus is a former private security contractor. He is methodical, authoritative, and not particularly forthcoming. He arrived on the scene from the far end of the main hallway, claiming he heard a scream. After searching the side corridor with Daniel, he took up a position at the corridor entrance and refused to leave it — citing the need to preserve the scene. He was the one who directed Daniel to accompany him into the search, rather than, for instance, calling for backup or waiting for police.',
      },
      {
        name: 'Daniel Vance',
        role: 'Witness — Photojournalist',
        description:
          'Freelance photojournalist. Age 24. Commissioned to photograph the building for an architectural design feature.',
        details:
          'Daniel is a recent journalism graduate. He arrived at the building earlier in the evening, signed in at the lobby desk, and spent several hours photographing the building\'s common areas. He carries a high-end DSLR camera and a canvas shoulder bag. He appeared nervous throughout the investigation — fidgeting with his glasses, tapping his camera, signing his witness statement with his right hand. He was cooperative but gave short, careful answers.',
      },
    ],

    testimonies: [
      {
        speaker: 'Clara Higgins',
        role: 'Prime Suspect',
        transcript: `"I was coming back from the printer room — it's at the far end of the floor, past the side corridor. I had a stack of papers under my arm. I turned the corner and I saw them. A person in a black mask, crouched over Arthur. They were pulling the knife out. I could see their hand clearly in the light — their right hand. They looked up at me and then they just ran. Straight into the side hallway. I ran to Arthur. I could see he was — I knew it was bad. Then Marcus came from one end of the hall and Daniel from the other. I told them the killer went into the side hall. Marcus took Daniel and they went in. They came back out and said there was no one there. I don't understand it. I know what I saw."`,
      },
      {
        speaker: 'Marcus Thorne',
        role: 'Witness — Security Guard',
        transcript: `"I was doing my rounds on the floor below when I heard a scream — female, from above. I took the stairs. When I came out onto the fourth floor, I saw Clara standing over the body. She was pointing at the side corridor, saying the killer went in there. I told the young man — Daniel — to come with me. We went in together. We checked both storage rooms, every corner. The hallway is a dead end. There was no one there. No weapon, no mask, nothing. After we came out, I held position at the corridor entrance to make sure the scene wasn't disturbed before the police arrived. That's standard procedure."`,
      },
      {
        speaker: 'Daniel Vance',
        role: 'Witness — Photojournalist',
        transcript: `"I was near the elevator lobby when I heard someone shout. I came around the corner and saw Clara by the body. She said the killer went into the side hall. Marcus told me to follow him and we went in to search. We checked both rooms. It was empty. Just storage. We came back out. That's all I can tell you. I didn't see anything before that — I was on the other side of the floor taking photos of the atrium windows."`,
      },
    ],

    evidence: [
      {
        id: 'blueprints',
        title: 'Architectural Blueprints — 4th Floor',
        tag: 'DOCUMENT',
        description:
          'Official architectural drawings of the fourth floor of the Caldwell & Associates building, filed with the city planning office at the time of the building\'s last renovation.',
        detail: '',
        image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663763393926/UbRcduS4vgDBakWTEqrDZK/evidence-blueprint-7RfBxLZUNxaSuKaYzAnobS.webp',
      },
      {
        id: 'camera',
        title: "Daniel Vance's Camera",
        tag: 'PHYSICAL',
        description:
          'A professional-grade DSLR camera belonging to Daniel Vance. Found hanging around his neck at the time of the investigation.',
        detail:
          'The photo gallery contains 34 images: exterior shots, lobby architecture, corridor perspectives. File numbering runs IMG_0001 through IMG_0041, then resumes at IMG_0044. Camera metadata shows the two missing files were removed at 10:38 PM.',
      },
      {
        id: 'cctv',
        title: 'Security Camera Footage — Lobby Entrance',
        tag: 'FOOTAGE',
        description:
          'Video recording from the ground-floor lobby security camera, covering the hours between 5:00 PM and 10:00 PM on the night of the incident.',
        detail: '',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663763393926/UbRcduS4vgDBakWTEqrDZK/cctv-still-1-CcCBmcxCjqYJkz5B6NxNfz.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663763393926/UbRcduS4vgDBakWTEqrDZK/cctv-still-2-exP8NKszoYHHtnrzVgGw9h.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663763393926/UbRcduS4vgDBakWTEqrDZK/cctv-still-3-8wZHjifC67dRp87SYN5j2q.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663763393926/UbRcduS4vgDBakWTEqrDZK/cctv-still-4-J5pRs2qjL8Ai32kHUhTsQg.webp',
        ],
      },
      {
        id: 'notepad',
        title: "Arthur Pendelton's Notepad",
        tag: 'DOCUMENT',
        description:
          'A small spiral-bound notepad recovered from the inside pocket of Arthur Pendelton\'s jacket.',
        detail:
          'The notepad contains several pages of figures and accounting shorthand. The final page reads: "Audit tomorrow — confront C." The preceding pages reference departmental expense account codes, though no department name is written out in full.',
        isDecoy: true,
      },
      {
        id: 'blue-fabric',
        title: 'Torn Blue Fabric',
        tag: 'PHYSICAL',
        description:
          'A small piece of torn fabric, approximately 3 cm by 5 cm, found snagged on the arm of a chair near the water cooler in the main hallway.',
        detail:
          'The fabric is a medium-weight wool blend, dyed a deep cobalt blue. The edges are irregular. None of the individuals present at the scene were wearing blue clothing.',
        isDecoy: true,
      },
      {
        id: 'coffee',
        title: 'Spilled Coffee — Elevator Lobby',
        tag: 'PHYSICAL',
        description:
          'A paper cup, now empty, found on the floor near the elevator lobby on the fourth floor. A large coffee stain extends across the floor tiles.',
        detail:
          'The cup is a standard building-issue paper cup. The spill pattern is elongated rather than circular. No fingerprints of value were recovered from the cup. None of the three individuals on scene admitted to dropping it.',
        isDecoy: true,
      },
    ],

    accusation: [
      {
        id: 'q1',
        question: 'Who is the killer?',
        options: [
          'Clara Higgins',
          'Marcus Thorne',
          'Daniel Vance',
          'An unidentified fifth party',
        ],
        correctIndex: 2,
      },
      {
        id: 'q2',
        question: "What was the killer's primary goal during the incident?",
        options: [
          'To silence Arthur before the audit',
          'To frame Clara Higgins for murder',
          'Deletion of the photographs',
          'To steal the building\'s architectural plans',
        ],
        correctIndex: 2,
      },
      {
        id: 'q3',
        question: "Where are the killer's mask and weapon hidden?",
        options: [
          'In the ceiling tiles of the main hallway',
          'Storage Room A',
          'Storage Room B',
          "In Daniel's camera bag",
        ],
        correctIndex: 1,
      },
    ],

    solution: `The killer is Daniel Vance — or rather, the person posing as Daniel Vance.

The real Daniel Vance was the true target of the crime, not Arthur Pendelton. Arthur's murder in the main hallway was staged as a crisis to draw Daniel into the side corridor — or Arthur simply encountered the killer preparing the trap and had to be silenced.

The killer had previously constructed a hidden space behind a false wall inside Storage Room A. This accounts for the discrepancy between the official blueprints — which show both rooms as identical in size — and the noticeably smaller physical dimensions of Room A as observed during the investigation.

After stabbing Arthur, the killer retreated behind the false wall. When Marcus Thorne led the real Daniel into the side corridor, the killer ambushed him, killed him, and concealed his body behind the false wall. The killer then changed into Daniel's clothing, took his camera, and walked out of the corridor alongside Marcus — impersonating the journalist.

The handedness discrepancy is the key. The security footage from the lobby shows the real Daniel Vance signing in with his left hand. The "Daniel" present during the investigation used his right hand for everything. The killer is right-handed — which perfectly matches Clara's description of the masked figure she saw stabbing Arthur.

The deleted photographs are the second pillar of the case. The real Daniel, a journalist by instinct, managed to photograph the killer or the hidden wall before he was killed. The impostor had to delete those images immediately.

Marcus Thorne's insistence on "holding post" at the corridor entrance was not about preserving the scene. It was about ensuring no investigator wandered into Storage Room A and discovered the false wall — or the real Daniel's body — before the killer could arrange a clean exit.`,
  },
];
