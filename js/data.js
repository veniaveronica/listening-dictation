/**
 * Listen & Type — Topics & Lesson Data
 * "Stories for Kids" (Video) & "Conversations" (Audio) from DailyDictation
 */

const TOPICS = [
  {
    id: "stories-for-kids",
    title: "Stories for Kids",
    levels: "Levels: A2-B2",
    lessonCount: "13 lessons",
    image: "https://dailydictation.com/images/dd-fairy-tales.jpeg",
    fallbackIcon: "🧚",
    desc: "Learn English through famous fairy tales and stories for children with synchronized video clips.",
    isVideo: true,
    lessons: [
      {
        t: "1. Snow White",
        lv: "Level B1",
        youtubeVideoId: "wtMUy_3NGl4",
        s: [
          { text: "Once upon a time, in a kingdom very far away,", timeStart: 10.26, timeEnd: 14.09 },
          { text: "there lived a king and a queen.", timeStart: 14.09, timeEnd: 16.17 },
          { text: "The king was handsome and kind.", timeStart: 16.44, timeEnd: 18.93 },
          { text: "Everybody loved him.", timeStart: 18.93, timeEnd: 20.58 },
          { text: "But the real ruler of the kingdom was his wife... the queen.", timeStart: 20.58, timeEnd: 25.45 },
          { text: "Before she became queen, she worked in the castle kitchen.", timeStart: 25.75, timeEnd: 30.06 },
          { text: "She was very poor.", timeStart: 30.27, timeEnd: 32.5 },
          { text: "But she was also very beautiful, and funny,", timeStart: 32.62, timeEnd: 35.93 },
          { text: "and very good at Scrabble.", timeStart: 35.93, timeEnd: 37.92 },
          { text: "So the king fell in love with her, and married her.", timeStart: 38.31, timeEnd: 42.36 },
          { text: "The king loved the queen very much.", timeStart: 43.28, timeEnd: 46.33 },
          { text: "Luckily, the queen had a magic mirror.", timeStart: 52.72, timeEnd: 56.26 },
          { text: "\"Magic mirror on the wall, who is the most beautiful of all?\"", timeStart: 64.66, timeEnd: 69.03 },
          { text: "And the mirror replied: \"You are, my Queen!\"", timeStart: 69.19, timeEnd: 72.57 }
        ]
      },
      {
        t: "2. Rapunzel",
        lv: "Level B1",
        youtubeVideoId: "ki_DGMh2r0c",
        s: [
          { text: "Once upon a time there was a girl named Rapunzel.", timeStart: 5.0, timeEnd: 8.55 },
          { text: "Rapunzel lived in a tall tower in the middle of a forest.", timeStart: 8.55, timeEnd: 12.82 },
          { text: "The tower had no ladder no stairs", timeStart: 12.82, timeEnd: 15.78 },
          { text: "and definitely no elevator.", timeStart: 15.78, timeEnd: 18.18 },
          { text: "There was no way to get up or down.", timeStart: 18.18, timeEnd: 21.05 },
          { text: "So... why did Rapunzel live in a tower?", timeStart: 21.38, timeEnd: 24.71 },
          { text: "Well, it all started with a witch.", timeStart: 24.71, timeEnd: 28.45 },
          { text: "As you know, witches can be very jealous.", timeStart: 28.45, timeEnd: 32.36 },
          { text: "They especially hate people stealing herbs from their gardens.", timeStart: 32.36, timeEnd: 36.54 },
          { text: "Unfortunately Rapunzel's mother didn't know this about witches.", timeStart: 36.54, timeEnd: 41.14 }
        ]
      },
      {
        t: "3. The Bear and the Bee",
        lv: "Level A2",
        youtubeVideoId: "jKi2SvWOCXc",
        s: [
          { text: "Everybody knows that bears love honey.", timeStart: 10.07, timeEnd: 13.92 },
          { text: "One day Mr Bear looks in his cupboard", timeStart: 14.52, timeEnd: 17.65 },
          { text: "and he can't find any honey.", timeStart: 17.65, timeEnd: 22.15 },
          { text: "\"Oh no! No honey!\" he says.", timeStart: 22.15, timeEnd: 26.63 },
          { text: "So he goes into the forest to find some.", timeStart: 26.98, timeEnd: 30.58 },
          { text: "He sees a beehive in a tree.", timeStart: 32.99, timeEnd: 36.26 },
          { text: "He smells the honey.", timeStart: 36.53, timeEnd: 39.07 },
          { text: "\"Mmmmm! Honey!\"", timeStart: 39.07, timeEnd: 41.94 },
          { text: "He sticks his paw into the beehive.", timeStart: 42.12, timeEnd: 45.79 }
        ]
      }
    ]
  },
  {
    id: "conversations",
    title: "Conversations",
    levels: "Levels: A1-B1",
    lessonCount: "100 lessons",
    image: "https://dailydictation.com/images/dd-con.jpg",
    fallbackIcon: "💬",
    desc: "Short and fun English conversations in common situations you may experience in daily life. You will learn casual phrases & expressions that native speakers use.",
    isVideo: false,
    lessons: [
      {
        t: "1. At home (1)",
        lv: "Level A1",
        fullAudio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/1-at-home.mp3",
        s: [
          { text: "Where is Jane?", audio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/1.mp3" },
          { text: "She is in the living room.", audio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/2.mp3" },
          { text: "What is she doing?", audio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/3.mp3" },
          { text: "She is playing the piano.", audio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/4.mp3" },
          { text: "Where is the car?", audio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/5.mp3" },
          { text: "It is in the garage.", audio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/6.mp3" },
          { text: "Where is the dog?", audio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/7.mp3" },
          { text: "The dog is in front of the door.", audio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/8.mp3" },
          { text: "What is the dog doing?", audio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/9.mp3" },
          { text: "The dog is eating.", audio: "https://dailydictation.com/upload/english-conversations/1.at-home-1-2022-03-07-20-50-26/10.mp3" }
        ]
      },
      {
        t: "2. At home (2)",
        lv: "Level A1",
        fullAudio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/0-2.at-home-2.mp3",
        s: [
          { text: "Where are you?", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/1.mp3" },
          { text: "I am in the kitchen.", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/2.mp3" },
          { text: "What are you doing?", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/3.mp3" },
          { text: "I am cooking dinner.", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/4.mp3" },
          { text: "Where are Bill and Mary?", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/5.mp3" },
          { text: "They are in the living room.", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/6.mp3" },
          { text: "What are they doing?", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/7.mp3" },
          { text: "They are watching TV.", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/8.mp3" },
          { text: "Where is the cat?", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/9.mp3" },
          { text: "She is in the dining room.", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/10.mp3" },
          { text: "What is she doing?", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/11.mp3" },
          { text: "She is sleeping.", audio: "https://dailydictation.com/upload/english-conversations/2.at-home-2-2022-03-07-20-50-45/12.mp3" }
        ]
      },
      {
        t: "3. At the Restaurant",
        lv: "Level A2",
        s: [
          { text: "Good evening. Do you have a table for two?" },
          { text: "Yes, right this way by the window." },
          { text: "Thank you. May I see the menu, please?" },
          { text: "Here you are. Would you like something to drink?" },
          { text: "I would like a glass of iced tea, please." },
          { text: "And what would you like to order for dinner?" },
          { text: "I will have the grilled chicken with rice." },
          { text: "Great choice. Your food will be ready soon." }
        ]
      }
    ]
  },
  {
    id: "short-stories",
    title: "Short Stories",
    levels: "Levels: A1-B1",
    lessonCount: "3 lessons",
    image: "https://dailydictation.com/images/dd-stories.jpg",
    fallbackIcon: "📖",
    desc: "Short narrative stories about nature, seasons, and everyday adventures to build your listening and spelling skills.",
    isVideo: false,
    lessons: [
      {
        t: "1. First Snowfall",
        lv: "Level A1",
        s: [
          { text: "Today is November twenty-sixth." },
          { text: "It snowed all day today." },
          { text: "The snow is beautiful." },
          { text: "The snow finally stopped." },
          { text: "My sister and I are excited." },
          { text: "My mom doesn't like the snow." },
          { text: "She has to shovel the driveway." },
          { text: "My sister and I get to play." },
          { text: "We put on our hats and mittens." },
          { text: "We build a big snowman in the yard." }
        ]
      },
      {
        t: "2. My Flower Garden",
        lv: "Level A1",
        s: [
          { text: "My name is Anne." },
          { text: "I love flowers." },
          { text: "I have a flower garden." },
          { text: "My garden is in front of my house." },
          { text: "My neighbor has a garden too." },
          { text: "My garden has different types of flowers." },
          { text: "I have roses in my garden." },
          { text: "I water my flowers every morning." }
        ]
      },
      {
        t: "3. Going Camping",
        lv: "Level A2",
        s: [
          { text: "The Bright family went camping on the weekend." },
          { text: "The Bright family went to Silent Lake." },
          { text: "They left on Friday morning." },
          { text: "They arrived at the lake at noon." },
          { text: "They put up their tent near the trees." },
          { text: "In the evening, they cooked dinner over a campfire." },
          { text: "They looked at the bright stars in the sky." },
          { text: "Everyone had a wonderful time together." }
        ]
      }
    ]
  },
  {
    id: "school-daily-life",
    title: "School & Daily Life",
    levels: "Levels: A1-B1",
    lessonCount: "2 lessons",
    image: "",
    fallbackIcon: "🏫",
    desc: "Practical English listening exercises about school routines, classmates, and weekend hobbies.",
    isVideo: false,
    lessons: [
      {
        t: "1. First Day at School",
        lv: "Level A1",
        s: [
          { text: "Today is my first day of high school." },
          { text: "I wake up early and pack my bag." },
          { text: "My classroom is on the second floor." },
          { text: "The teacher smiles and welcomes everyone." },
          { text: "I sit next to a friendly classmate." },
          { text: "We talk about our favorite subjects." },
          { text: "At lunchtime, we eat together in the cafeteria." },
          { text: "I am excited to learn new things this year." }
        ]
      },
      {
        t: "2. Weekend Hobbies",
        lv: "Level A2",
        s: [
          { text: "What do you usually do on the weekend?" },
          { text: "On Saturday morning, I like to go jogging in the park." },
          { text: "After that, I practice English by listening to short stories." },
          { text: "In the afternoon, I sometimes play badminton with my friends." },
          { text: "On Sunday, I help my parents clean the house." },
          { text: "Then I prepare my homework for Monday morning." }
        ]
      }
    ]
  }
];

// Contractions map for flexible answering
const CONTRACTIONS = {
  "where's": "where is",
  "she's": "she is",
  "he's": "he is",
  "it's": "it is",
  "what's": "what is",
  "who's": "who is",
  "there's": "there is",
  "that's": "that is",
  "here's": "here is",
  "i'm": "i am",
  "you're": "you are",
  "we're": "we are",
  "they're": "they are",
  "can't": "cannot",
  "don't": "do not",
  "doesn't": "does not",
  "didn't": "did not",
  "won't": "will not",
  "wouldn't": "would not",
  "isn't": "is not",
  "aren't": "are not",
  "wasn't": "was not",
  "weren't": "were not"
};
