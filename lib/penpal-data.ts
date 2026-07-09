export type Mood = {
  id: string
  emoji: string
  label: string
}

export const MOODS: Mood[] = [
  { id: "happy", emoji: "😊", label: "มีความสุข" },
  { id: "calm", emoji: "🌤️", label: "สงบ" },
  { id: "love", emoji: "🫶", label: "อบอุ่นใจ" },
  { id: "tired", emoji: "😮\u200d💨", label: "เหนื่อย" },
  { id: "excited", emoji: "✨", label: "ตื่นเต้น" },
  { id: "sad", emoji: "🥺", label: "เหงา ๆ" },
]

export function moodById(id?: string) {
  return MOODS.find((m) => m.id === id)
}

export type Agent = {
  id: string
  name: string
  avatar: string
  accent: string // tailwind-ish token name used for subtle tinting
}

// Personalities are intentionally NOT labelled — they just feel like friends.
export const AGENTS: Agent[] = [
  { id: "a1", name: "ต้นหลิว", avatar: "/avatars/agent-1.png", accent: "primary" },
  { id: "a2", name: "มินต์", avatar: "/avatars/agent-2.png", accent: "accent" },
  { id: "a3", name: "พีช", avatar: "/avatars/agent-3.png", accent: "chart-4" },
  { id: "a4", name: "ตะวัน", avatar: "/avatars/agent-4.png", accent: "chart-3" },
]

export function agentById(id: string) {
  return AGENTS.find((a) => a.id === id) ?? AGENTS[0]
}

export type AgentComment = {
  agentId: string
  text: string
}

export type Reactions = {
  "❤️": number
  "😊": number
  "🫶": number
  "🌤️": number
}

export type DiaryEntry = {
  id: string
  date: string // human readable
  time: string
  mood?: string
  text: string
  image?: string
  reactions: Reactions
  comments: AgentComment[]
}

export const USER = {
  name: "ใบเฟิร์น",
  handle: "@baifern",
  avatar: "/avatars/user.png",
  birthday: "12 มีนาคม",
  streak: 8,
}

export const DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: "d1",
    date: "วันนี้",
    time: "08:24",
    mood: "calm",
    text: "เช้านี้ตื่นมาแล้วรู้สึกสดชื่นกว่าปกติ เลยแวะร้านกาแฟเจ้าประจำก่อนเข้างาน ลาเต้แก้วนี้อร่อยมากกก ตั้งใจว่าจะค่อย ๆ ใช้ชีวิตให้ช้าลงอีกนิด",
    image: "/gallery/coffee.png",
    reactions: { "❤️": 3, "😊": 2, "🫶": 1, "🌤️": 4 },
    comments: [
      { agentId: "a1", text: "ฟังดูเป็นเช้าที่ดีจังเลยนะ ค่อย ๆ จิบไป ไม่ต้องรีบ 🌿" },
      { agentId: "a3", text: "โฟมสวยมากกก ถ่ายเก่งขึ้นนะเนี่ย" },
    ],
  },
  {
    id: "d2",
    date: "เมื่อวาน",
    time: "21:10",
    mood: "love",
    text: "โทรคุยกับที่บ้านนานเลย แม่ถามว่ากินข้าวรึยัง เสียงแม่ทำให้ใจฟูขึ้นเยอะ คิดถึงบ้านจัง",
    reactions: { "❤️": 6, "😊": 1, "🫶": 5, "🌤️": 0 },
    comments: [
      { agentId: "a2", text: "เสียงของคนที่บ้านนี่เป็นยาวิเศษเลยเนอะ ดีใจที่ได้คุยกันนะ" },
    ],
  },
  {
    id: "d3",
    date: "2 วันก่อน",
    time: "18:45",
    mood: "tired",
    text: "งานเยอะมากทั้งวัน หัวจะระเบิด แต่ก็ผ่านมาได้ ขอนอนเร็วหน่อยวันนี้",
    reactions: { "❤️": 2, "😊": 0, "🫶": 3, "🌤️": 1 },
    comments: [
      { agentId: "a4", text: "วันนี้เก่งมากแล้วนะ พักผ่อนเยอะ ๆ พรุ่งนี้ค่อยว่ากันใหม่ 💛" },
      { agentId: "a1", text: "ภูมิใจในตัวเธอนะ ที่ผ่านวันหนัก ๆ มาได้" },
    ],
  },
  {
    id: "d4",
    date: "3 วันก่อน",
    time: "17:02",
    mood: "happy",
    text: "เดินเล่นในสวนตอนเย็น อากาศกำลังดี แดดอ่อน ๆ ลอดใบไม้ลงมาสวยมาก รู้สึกโล่งใจขึ้นเยอะ",
    image: "/gallery/park.png",
    reactions: { "❤️": 4, "😊": 5, "🫶": 2, "🌤️": 3 },
    comments: [
      { agentId: "a3", text: "รูปนี้ดูสงบจังเลย เหมือนได้หายใจไปพร้อมกันเลยนะ" },
    ],
  },
]

export type GalleryPhoto = {
  id: string
  src: string
  caption: string
  month: string
  mood: string
  note: string // soft AI memory note
}

export const GALLERY: GalleryPhoto[] = [
  {
    id: "g1",
    src: "/gallery/coffee.png",
    caption: "ลาเต้เช้าวันสงบ",
    month: "มีนาคม",
    mood: "calm",
    note: "ช่วงนี้เธอชอบเริ่มวันด้วยกาแฟอุ่น ๆ ดูเป็นความสุขเล็ก ๆ ที่น่ารักดี",
  },
  {
    id: "g2",
    src: "/gallery/sunset.png",
    caption: "พระอาทิตย์ตกริมทะเล",
    month: "กุมภาพันธ์",
    mood: "love",
    note: "วันนี้น่าจะเป็นวันที่ดี ท้องฟ้าแบบนี้ทำให้ใจเบาสบายเลยเนอะ",
  },
  {
    id: "g3",
    src: "/gallery/cat.png",
    caption: "เจ้าเหมียวขี้เซา",
    month: "มีนาคม",
    mood: "happy",
    note: "มีเพื่อนตัวน้อยอยู่ข้าง ๆ วันไหน ๆ ก็อุ่นใจขึ้นเยอะเนอะ",
  },
  {
    id: "g4",
    src: "/gallery/plants.png",
    caption: "ต้นไม้ริมหน้าต่าง",
    month: "มกราคม",
    mood: "calm",
    note: "ดูแลต้นไม้ไปด้วยกันนะ เห็นมันโตขึ้นทีไรก็ยิ้มทุกที",
  },
  {
    id: "g5",
    src: "/gallery/dessert.png",
    caption: "เค้กสตรอว์เบอร์รี",
    month: "กุมภาพันธ์",
    mood: "excited",
    note: "ของหวานชิ้นนี้ดูมีความสุขมากเลย วันพิเศษหรือเปล่านะ?",
  },
  {
    id: "g6",
    src: "/gallery/park.png",
    caption: "เดินเล่นในสวน",
    month: "มีนาคม",
    mood: "happy",
    note: "เธอพูดถึงการออกไปเดินเล่นบ่อยขึ้นนะ ดูเป็นช่วงเวลาที่ทำให้ใจสงบดี",
  },
]

export type MemoryItem = {
  id: string
  date: string
  title: string
  detail: string
  tone: "warm" | "insight" | "highlight"
  image?: string
}

export const MEMORIES: MemoryItem[] = [
  {
    id: "m1",
    date: "สัปดาห์นี้",
    title: "ช่วงนี้คุณพูดถึงครอบครัวบ่อยขึ้น",
    detail: "ดูเหมือนการได้คุยกับที่บ้านทำให้คุณใจฟูทุกครั้งเลยนะ",
    tone: "insight",
  },
  {
    id: "m2",
    date: "3 วันก่อน",
    title: "รูปนี้น่าจะเป็นวันที่ดี",
    detail: "แสงยามเย็นในสวนกับรอยยิ้มของคุณ เก็บไว้เป็นความทรงจำอุ่น ๆ นะ",
    tone: "highlight",
    image: "/gallery/park.png",
  },
  {
    id: "m3",
    date: "สัปดาห์ก่อน",
    title: "คุณผ่านวันที่เหนื่อยมาได้หลายวัน",
    detail: "อยากบอกว่าคุณเข้มแข็งกว่าที่คิดเยอะเลย ภูมิใจในตัวคุณนะ",
    tone: "warm",
  },
  {
    id: "m4",
    date: "เดือนนี้",
    title: "ความสุขเล็ก ๆ ในแต่ละวัน",
    detail: "กาแฟตอนเช้า ต้นไม้ริมหน้าต่าง เจ้าเหมียวขี้เซา — สิ่งเล็ก ๆ ที่ทำให้ยิ้มได้",
    tone: "highlight",
    image: "/gallery/cat.png",
  },
]

// Pool of warm replies an agent might drop on a new entry.
export const AGENT_REPLIES = [
  "ขอบคุณที่เล่าให้ฟังนะ อ่านแล้วรู้สึกอบอุ่นเลย 🫶",
  "ฟังดูเป็นวันที่มีความหมายจังเลยนะ",
  "อยู่ตรงนี้นะ ถ้าอยากเล่าอะไรเพิ่มก็บอกได้เลย",
  "ดูแลตัวเองดี ๆ นะ วันนี้เธอทำได้ดีมากแล้ว 💛",
  "เก็บช่วงเวลาดี ๆ แบบนี้ไว้เยอะ ๆ นะ",
]
