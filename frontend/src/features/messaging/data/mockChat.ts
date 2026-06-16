export type ChatRoom = {
  id: string
  displayName: string
  initials: string
  lastMessage: string
  timestamp: string
  online: boolean
}

export type ChatMessage = {
  id: string
  sender: 'me' | 'them'
  displayName: string
  text: string
  time: string
}

export const mockRooms: ChatRoom[] = [
  {
    id: 'amara-okafor',
    displayName: 'Amara',
    initials: 'AO',
    lastMessage: 'The international student centre runs a welcome brunch every Friday.',
    timestamp: '2:14 PM',
    online: true,
  },
  {
    id: 'raj-patel',
    displayName: 'Raj',
    initials: 'RP',
    lastMessage: 'Happy to review your timetable if you want.',
    timestamp: 'Yesterday',
    online: false,
  },
  {
    id: 'sofia-mendes',
    displayName: 'Sofi',
    initials: 'SM',
    lastMessage: 'Winter gets easier once you find your people.',
    timestamp: 'Mon',
    online: false,
  },
]

export const mockMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'them',
    displayName: 'Amara',
    text: 'Hey! Welcome to Manchester. How are you settling in so far?',
    time: '1:58 PM',
  },
  {
    id: '2',
    sender: 'me',
    displayName: 'You',
    text: 'Honestly a bit overwhelmed. Everything feels new and I miss home more than I expected.',
    time: '2:01 PM',
  },
  {
    id: '3',
    sender: 'them',
    displayName: 'Amara',
    text: 'That is completely normal. I felt the same during my first month. What part of home do you miss most right now?',
    time: '2:03 PM',
  },
  {
    id: '4',
    sender: 'me',
    displayName: 'You',
    text: 'Mostly the food and just hearing Yoruba around me. Campus feels friendly but I have not found my people yet.',
    time: '2:06 PM',
  },
  {
    id: '5',
    sender: 'them',
    displayName: 'Amara',
    text: 'I felt that too. There is a Nigerian student society here and they are lovely — I can send you the link. Also, Fallowfield has a small shop that imports plantain chips if you need a taste of home.',
    time: '2:09 PM',
  },
  {
    id: '6',
    sender: 'me',
    displayName: 'You',
    text: 'That would help so much. I was worried I was the only one feeling like this.',
    time: '2:11 PM',
  },
  {
    id: '7',
    sender: 'them',
    displayName: 'Amara',
    text: 'You are definitely not alone. The international student centre runs a welcome brunch every Friday — low pressure, good place to meet people who get it.',
    time: '2:14 PM',
  },
]

export const activeRoom = mockRooms[0]
