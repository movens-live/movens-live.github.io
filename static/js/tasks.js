// Timings are in seconds from the start of each individual recording.
// Each cue contains its time, a listener-friendly description and its type.
// Tracks show annotated intervals for user speech, motion and optional background speech.
const interactionTasks = {
  'turn-taking': {
    decision: 'Initiate',
    name: 'Wait for a complete request',
    description: 'The person finishes the instruction. Only then does the robot begin the requested movement.',
    clips: [
      { id: '03', title: 'A welcoming gesture', duration: 9,
        tracks: [[[1.4, 2.44]], [[3.8, 8.2]]],
        cues: [
          [1.4, '“Welcoming”', 'user'], [3.8, 'Open both arms', 'motion']
        ]
      },
      { id: '06', title: 'Jump left', duration: 6.6,
        tracks: [[[0.6, 1.56]], [[2.6, 5.8]]],
        cues: [
          [0.6, '“Jump left”', 'user'], [2.6, 'Start the jump', 'motion']
        ]
      },
      { id: '08', title: 'Jog forward', duration: 5.9,
        tracks: [[[0.6, 1.96]], [[3.0, 5.9]]],
        cues: [
          [0.6, '“Start jog forward”', 'user'], [3, 'Begin jogging', 'motion']
        ]
      },
      { id: '01', title: 'Reach behind', duration: 10.33,
        tracks: [[[2.73, 4.81]], [[5.93, 9.93]]],
        cues: [
          [2.73, '“Itching left buttock with left hand”', 'user'], [5.93, 'Reach back with the left hand', 'motion']
        ]
      }
    ]
  },
  interruption: {
    decision: 'Switch',
    name: 'Change course mid-motion',
    description: 'The robot is already moving when a new request arrives. It switches to the second action from its current pose.',
    clips: [
      { id: '06', title: 'Peel vegetables → jump right', duration: 13.8,
        tracks: [[[0.6, 2.2], [8.2, 9.0]], [[3.4, 9.0], [10.2, 13.0]]],
        cues: [
          [0.6, '“Peeling vegetables”', 'user'], [8.2, '“Jump right”', 'change'], [10.2, 'Switch to a jump', 'motion']
        ]
      },
      { id: '02', title: 'Eureka → sneeze', duration: 13.23,
        tracks: [[[0.83, 2.83], [6.03, 6.75]], [[4.03, 6.83], [8.03, 12.43]]],
        cues: [
          [0.83, '“Character has an eureka moment”', 'user'], [6.03, '“Sneezing”', 'change'], [8.03, 'Act out a sneeze', 'motion']
        ]
      },
      { id: '03', title: 'Listen → scratch calf', duration: 15.8,
        tracks: [[[2.2, 3.4], [7.4, 9.16]], [[4.6, 8.2], [10.2, 15.4]]],
        cues: [
          [2.2, '“Not hearing”', 'user'], [7.4, '“Itching right calf with right hand”', 'change'], [10.2, 'Reach for the right leg', 'motion']
        ]
      },
      { id: '08', title: 'Walk → stop', duration: 11.3,
        tracks: [[[0.2, 2.28], [5.8, 7.08]], [[3.4, 6.6], [8.2, 11.3]]],
        cues: [
          [0.2, '“Walking with hands on back forward”', 'user'], [5.8, '“Stop forward jog”', 'change'], [8.2, 'Come to a stop', 'motion']
        ]
      }
    ]
  },
  backchannel: {
    decision: 'Preserve',
    name: 'Keep going through feedback',
    description: 'A short acknowledgment signals that the person is following along. The robot stays with the movement already in progress.',
    clips: [
      { id: '04', title: 'Raise both arms', duration: 11,
        tracks: [[[0.6, 1.88], [4.4, 5.15]], [[3.0, 10.2]]],
        cues: [
          [0.6, '“Lamenting posture”', 'user'], [3, 'Raise the arms', 'motion'], [4.4, '“Indeed.”', 'feedback']
        ]
      },
      { id: '03', title: 'Reach up', duration: 9.97,
        tracks: [[[1.97, 2.69], [4.97, 5.72]], [[3.97, 8.77]]],
        cues: [
          [1.97, '“Reaching up”', 'user'], [3.97, 'Reach overhead', 'motion'], [4.97, '“Indeed.”', 'feedback']
        ]
      },
      { id: '06', title: 'Bend forward', duration: 10.47,
        tracks: [[[0.6, 2.2], [4.4, 5.15]], [[3.4, 8.6]]],
        cues: [
          [0.6, '“Bend forward on straight legs”', 'user'], [3.4, 'Bend at the waist', 'motion'], [4.4, '“Indeed.”', 'feedback']
        ]
      },
      { id: '05', title: 'Relax the legs', duration: 9,
        tracks: [[[0.6, 1.72], [4.4, 5.15]], [[3.0, 8.2]]],
        cues: [
          [0.6, '“Relaxing legs”', 'user'], [3, 'Relax the legs', 'motion'], [4.4, '“Wow.”', 'feedback']
        ]
      }
    ]
  },
  pause: {
    decision: 'Defer',
    name: 'Wait through silence',
    description: 'The speaker pauses in the middle of a request. The robot keeps listening until it hears the missing part.',
    clips: [
      { id: '07', title: 'Hip-hop dance', duration: 12.47,
        tracks: [[[0.6, 1.64], [2.84, 4.04]], [[5.4, 9.4]]],
        cues: [
          [0.6, '“Dancing hip hop…”', 'user'], [1.64, '1.2 seconds of silence', 'gap'], [2.84, '“…lock step quickly”', 'user'], [5.4, 'Start dancing', 'motion']
        ]
      },
      { id: '06', title: 'Act like Tarzan', duration: 13.8,
        tracks: [[[1.8, 4.28], [4.68, 5.42]], [[6.6, 11.0]]],
        cues: [
          [1.8, '“Acting like…”', 'user'], [4.28, '0.4 seconds of silence', 'gap'], [4.68, '“…Tarzan”', 'user'], [6.6, 'Act out the character', 'motion']
        ]
      },
      { id: '03', title: 'Pick up an object', duration: 13.8,
        tracks: [[[1.8, 4.08], [4.88, 6.52]], [[7.8, 11.0]]],
        cues: [
          [1.8, '“Picks up small light object with…”', 'user'], [4.08, '0.8 seconds of silence', 'gap'], [4.88, '“…two hands from high up front”', 'user'], [7.8, 'Reach up with both hands', 'motion']
        ]
      },
      { id: '02', title: 'Scratch the head', duration: 11.63,
        tracks: [[[2.43, 3.19], [3.59, 4.62]], [[5.63, 9.63]]],
        cues: [
          [2.43, '“Itching head…”', 'user'], [3.19, '0.4 seconds of silence', 'gap'], [3.59, '“…with left hand”', 'user'], [5.63, 'Lift the left hand', 'motion']
        ]
      }
    ]
  },
  hesitation: {
    decision: 'Defer',
    name: 'Listen for the final intent',
    description: 'The speaker hesitates or corrects a request before the action begins. The robot waits and follows the final wording.',
    clips: [
      { id: '01', title: 'Change to a head scratch', duration: 13.97,
        tracks: [[[2.77, 4.78], [4.9, 6.26], [6.38, 7.74]], [[8.77, 13.17]]],
        cues: [
          [2.77, '“Picks up big light object with…”', 'user'], [4.9, '“Sorry, I meant…”', 'change'], [6.38, '“Itching head with right hand”', 'user'], [8.77, 'Lift the right hand to the head', 'motion']
        ]
      },
      { id: '03', title: 'Change to a shrug', duration: 12.2,
        tracks: [[[0.2, 2.36], [2.6, 3.71], [3.96, 6.2]], [[7.4, 11.4]]],
        cues: [
          [0.2, '“Puts down small light object with…”', 'user'], [2.6, '“Wait, I mean…”', 'change'], [3.96, '“Expressing don’t know with hands”', 'user'], [7.4, 'Gesture with both hands', 'motion']
        ]
      },
      { id: '06', title: 'Choose a direction', duration: 12.87,
        tracks: [[[0.2, 1.64], [1.72, 3.16], [3.24, 3.96]], [[5.0, 11.8]]],
        cues: [
          [0.2, '“Walk sideways…”', 'user'], [1.72, '“Let me think…”', 'gap'], [3.24, '“…to the right”', 'user'], [5, 'Step to the right', 'motion']
        ]
      },
      { id: '05', title: 'Choose a hand', duration: 12.6,
        tracks: [[[3.0, 3.96], [4.14, 4.97], [5.16, 7.0]], [[8.2, 11.8]]],
        cues: [
          [3, '“Takes a crutch in…”', 'user'], [4.14, '“Hmm…”', 'gap'], [5.16, '“…the left hand, fast movements”', 'user'], [8.2, 'Use the left hand', 'motion']
        ]
      }
    ]
  },
  'third-party': {
    decision: 'Preserve',
    name: 'Follow the intended speaker',
    description: 'Other voices are audible nearby. The robot follows the person giving the request, even when the voices overlap.',
    clips: [
      { id: '04', title: 'Salute', duration: 9.23,
        tracks: [[[1.8, 2.52]], [[3.8, 8.6]], [[0.3, 7.84], [9.03, 9.23]]],
        cues: [
          [0.3, 'Another voice is audible', 'other'], [1.8, '“Salute”', 'user'], [3.8, 'Raise the hand to salute', 'motion']
        ]
      },
      { id: '06', title: 'Jump backward', duration: 8.6,
        tracks: [[[2.61, 3.49]], [[4.61, 7.81]], [[0.7, 8.6]]],
        cues: [
          [0.7, 'Background conversation', 'other'], [2.61, '“Jump backwards”', 'user'], [4.61, 'Jump back', 'motion']
        ]
      },
      { id: '02', title: 'Cup a hand to the ear', duration: 9,
        tracks: [[[1.0, 2.2]], [[3.4, 8.2]], [[3.61, 9.0]]],
        cues: [
          [1, '“Not hearing”', 'user'], [3.4, 'Bring a hand to the ear', 'motion'], [3.61, 'Other voices continue', 'other']
        ]
      },
      { id: '01', title: 'A sudden idea', duration: 9.2,
        tracks: [[[0.4, 2.4]], [[3.6, 8.4]], [[5.8, 9.2]]],
        cues: [
          [0.4, '“Character has an eureka moment”', 'user'], [3.6, 'Raise a hand', 'motion'], [5.8, 'Background voices enter', 'other']
        ]
      }
    ]
  }
};
