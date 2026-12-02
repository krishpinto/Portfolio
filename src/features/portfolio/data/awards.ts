import type { Award } from "../types/awards"

export const AWARDS: Award[] = [
  {
    id: "hack4innovation-1st",
    prize: "1st Place",
    title: "Hack4Innovation @ VesIT",
    date: "2025-01",
    grade: "University",
    description:
      "- 1st of 1,700+ participants\n- Built [Sentinel](https://github.com/krishpinto/Sentinel), an on-device Android system that detects scam calls\n- Custom Android launcher with system-level call interception and real-time ML inference (TensorFlow Lite)\n- Runs with no cloud dependency, at sub-200ms detection latency\n- Hybrid React Native + Kotlin app on Android's native telephony APIs, with a foreground service that persists across the device lifecycle",
    referenceLink: "/documents/certificates/hack4innovation.pdf",
    image: {
      src: "/images/certificates/hack4innovation.webp",
      width: 1600,
      height: 1100,
    },
  },
  {
    id: "innovex-1st",
    prize: "1st Place",
    title: "Innovex Hackathon @ FCRIT E-Summit",
    date: "2025-03",
    grade: "University",
    description:
      "- Hackathon competition at FCRIT's annual E-Summit\n- Organized by IIC & E-Cell, Fr. C. Rodrigues Institute of Technology",
    referenceLink: "/documents/certificates/innovex.pdf",
    image: {
      src: "/images/certificates/innovex.webp",
      width: 1596,
      height: 1190,
    },
  },
  {
    id: "sparkathon-2nd",
    prize: "2nd Place",
    title: "Spark-A-Thon Hackathon @ FCRIT",
    date: "2024-10",
    grade: "University",
    description:
      "- Open Innovation domain Hackathon\n- Organized by IIC & E-Cell, Fr. C. Rodrigues Institute of Technology",
    referenceLink: "/documents/certificates/sparkathon.pdf",
    image: {
      src: "/images/certificates/sparkathon.webp",
      width: 1600,
      height: 1150,
    },
  },
]
