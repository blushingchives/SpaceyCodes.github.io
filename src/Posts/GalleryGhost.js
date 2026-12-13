// Source: https://github.com/blushingchives/galleryghost/blob/main/DEVPOST.md
const galleryGhostContent = [
  {
    type: "subtitle",
    cont: "Try GalleryGhost",
  },
  {
    type: "text",
    cont: (<>Follow the <a href="https://github.com/blushingchives/galleryghost" style={{ textDecoration: "underline" }}>setup instructions on GitHub</a> to run GalleryGhost in Lens Studio Preview.</>),
  },
  {
    type: "subtitle",
    cont: "Problem Statement",
  },
  {
    type: "text",
    cont: "I’ve always enjoyed visiting museums and learning about the history of a place, the events that shaped it, or the animals that once lived there. One frustration, though, is how often the tools meant to help visitors understand an exhibit end up drawing their attention away from it.",
  },
  {
    type: "text",
    cont: "Using an audio guide often starts with a hunt for a QR code to scan or a number to key in. Even after finding the right track, a visitor might hear a whole explanation of a figure in a painting and still wonder which figure the narrator meant. A human guide standing beside the visitor could simply point to the figure.",
  },
  {
    type: "text",
    cont: "Some AR-enabled exhibits ask museum-goers to download an app and hold up their phones to see the content. When visitors are standing in front of a painting, it feels a little strange to ask them to look at it through a phone. With their attention on a small screen, visitors may miss the true scale of the artwork and the chance to appreciate how the curator has arranged the space around it. Holding a phone steady can also be difficult for visitors with limited strength or dexterity, including some older adults.",
  },
  {
    type: "text",
    cont: "What’s missing from both experiences is the back-and-forth conversation between the visitor and a human guide. A visitor can ask, “Why is that figure facing the other way?” The guide can point to a detail in the painting, explain why it matters, and answer whatever the visitor asks next. That kind of exchange inspired GalleryGhost.",
  },
  {
    type: "subtitle",
    cont: "Proposed Solution",
  },
  {
    type: "text",
    cont: "GalleryGhost brings the narration of an audio guide and the visual cues of AR together in a personal virtual museum guide on Snap’s Specs AR glasses. When a visitor looks towards a supported exhibit, such as a painting or sculpture, the glasses recognise the exhibit and a virtual guide appears beside the artwork to tell its story.",
  },
  {
    type: "image",
    cont: "galleryghost-standing-pair.png",
    alt: "GalleryGhost standing beside The Scream and David.",
  },
  {
    type: "text",
    cont: "Visitors can ask questions as they look around. If someone asks, “Why is that figure facing the other way?”, the virtual guide can point to the figure and highlight a detail in the painting as it explains the answer. When the visitor moves on, the guide walks with them and takes its place beside the next exhibit, ready for the next question.",
  },
  {
    type: "image",
    cont: "galleryghost-pointing-pair.png",
    alt: "GalleryGhost pointing to highlighted details in The Scream and Wheat Field with Cypresses.",
  },
  {
    type: "text",
    cont: "The idea is to bring back what feels personal about walking through a museum with a human guide. Visitors can pause when something catches their eye, ask GalleryGhost about it in their own words, and keep looking at the exhibit as they listen.",
  },
  {
    type: "subtitle",
    cont: "Technical Implementation",
  },
  {
    type: "text",
    cont: (<>GalleryGhost was built in <strong>Lens Studio</strong> with <strong>Codex</strong>, using the <strong>CLAD plugin</strong> and <strong>Lens Studio MCP</strong>. The <strong>Devpost Learn skill pack</strong> helped shape the initial design. A custom museum in <strong>SPECS Interactive Preview</strong> made it possible to walk through the tour during development and check practical details, such as whether the guide blocked a visitor’s view or pointed clearly enough to follow.</>),
  },
  {
    type: "subtitle",
    cont: "How the guide finds an exhibit",
  },
  {
    type: "text",
    cont: "Each exhibit has a QR code beside its title. On physical SPECS, the Lens is designed to read the code from the camera feed and use its known printed width to estimate where the plaque is in the room. Desktop Preview simulates detection using the position and orientation of each plaque. When several plaques are visible, the Lens favours the one closest to the centre of the visitor’s view and uses distance to break close ties.",
  },
  {
    type: "text",
    cont: "Looking at a plaque for one second calls the guide to that exhibit. The avatar follows a route laid out in advance, with waypoints around the bench and through the doorway. If narration is on, the guide begins the introduction when it arrives.",
  },
  {
    type: "text",
    cont: "Once the guide starts speaking, visitors can look away from the plaque and walk around the exhibit without interrupting the guide. Looking at another plaque for one second interrupts the narration and calls the guide to the new exhibit. If a visitor stays more than five metres from the current plaque for a quarter of a second, the guide stops narrating. Looking at the same plaque again from within range restarts the introduction.",
  },
  {
    type: "subtitle",
    cont: (<><span id="how-the-guide-answers-questions">How the guide answers questions</span></>),
  },
  {
    type: "text",
    cont: (<><strong>Intended experience on SPECS.</strong> Visitors ask questions aloud while looking at an exhibit. The Lens uses Snap’s automatic speech recognition (ASR) module to turn speech into text. A rule-based filter in the Lens checks the final transcript for likely questions and requests. For example, it accepts “Show me the trees” and recognises “Why?” as a follow-up to an earlier answer. It also filters out common remarks such as “Are you ready?” before making a backend request.</>),
  },
  {
    type: "text",
    cont: (<>The Lens first checks whether it already has a recorded answer for the current exhibit. Each exhibit has two prerecorded answers, and a few keyword rules let the guide recognise variations of the first question. When it finds a match, the Lens plays the bundled recording and points to the associated detail. For other non-recorded questions, the Lens sends the question <strong>as text</strong> to a <strong>Node.js backend</strong>, along with the exhibit ID and any previous exchange for that exhibit.</>),
  },
  {
    type: "text",
    cont: "The intended backend uses retrieval-augmented generation (RAG) to find relevant material from curator-approved sources and use it to answer the visitor’s question. The prototype currently looks up a fixed set of facts and visual details by exhibit ID and supplies them to the language model. The backend returns a short answer and, where relevant, a predefined detail for the guide to point to. The Lens then requests a spoken version through the backend’s text-to-speech service. If the visitor has moved to another exhibit by the time the reply arrives, the Lens discards it.",
  },
  {
    type: "image",
    cont: "SPECS-ideal-qna.png",
    alt: "Intended Specs Q&A flow from speech recognition through backend answer generation to spoken playback on the glasses.",
  },
  {
    type: "text",
    cont: (<><strong>Compromise for the hackathon demo.</strong> Snap’s ASR module requires physical glasses and is unavailable in Lens Studio Preview. Speaking into the computer’s microphone therefore cannot produce the transcript that starts the live Q&A flow. To make the interaction usable in Preview, two selectable questions appear beside the guide at each exhibit when Q&A is enabled.</>),
  },
  {
    type: "text",
    cont: "Selecting a question plays its bundled answer and shows the corresponding visual cue. At _The Scream_, for example, visitors can select the question about the figure and see the guide point to its head and hands as the answer plays. All six question-and-answer interactions run locally without a backend or API key. The demo lets visitors experience the timing of the voice, gesture, and highlight, while open-ended spoken Q&A still needs an end-to-end test on physical SPECS.",
  },
  {
    type: "subtitle",
    cont: "Limitations",
  },
  {
    type: "text",
    cont: (<>Snap’s automatic speech recognition (ASR) module only runs on physical SPECS. As a compromise, the Lens Studio Preview demo lets visitors choose from two preset questions per exhibit. The <a href="#how-the-guide-answers-questions" style={{ textDecoration: "underline" }}>live Q&A flow</a> still needs to be tested on the glasses.</>),
  },
  {
    type: "text",
    cont: "All narration and Q&A recordings use OpenAI’s Ballad text-to-speech voice. Some lines still sound robotic, especially during Q&A. A natural, human-sounding voice matters because asking GalleryGhost a question should feel like talking to a museum guide.",
  },
  {
    type: "subtitle",
    cont: "Challenges Faced",
  },
  {
    type: "text",
    cont: "Early on, Codex built the whole museum inside the Lens. When I opened the _Plane_ scene, the gallery appeared inside the glasses’ AR display, but I could still see the empty plane around it. I wanted the gallery to fill the room, with the Lens adding the virtual guide and its annotations.",
  },
  {
    type: "text",
    cont: "Codex initially told me this couldn’t be changed. What made me question that was Lens Studio’s _Sunlit Room_, where the furniture was visible across the whole Preview window. Once I showed Codex the behaviour I was trying to reproduce, I was able to get the museum working as a custom Preview environment.",
  },
  {
    type: "subtitle",
    cont: "What I Learnt",
  },
  {
    type: "text",
    cont: "Building GalleryGhost taught me how scripts, animation, and audio fit together in Lens Studio. The tricky part was getting the timing right. If the narration started while the virtual guide was still walking, it would begin introducing the painting before it was in place. I had to make the narration wait until the guide reached the exhibit.",
  },
  {
    type: "text",
    cont: "I also got more comfortable using Codex with CLAD and the Lens Studio MCP. When something looked wrong in Preview, I learnt to point out exactly what I could see, describe what I expected, and give Codex a small change to try. That made it easier to judge for myself whether a fix actually worked.",
  },
  {
    type: "text",
    cont: "One thing I learnt about designing for AR was how much placement depends on where the visitor stands. The glasses have a limited field of view, so placing the avatar beside a painting is only part of the job. Its gesture also needs to be clear from different angles, and visitors need to be able to see the detail it’s pointing to.",
  },
  {
    type: "subtitle",
    cont: "What's next for GalleryGhost",
  },
  {
    type: "text",
    cont: (<><strong>Support larger exhibits.</strong> The tour currently uses one QR plaque per exhibit. That works for a small painting, but someone walking along a mural could leave the plaque’s range while they’re still looking at the same piece. I’d like to let museums place several plaques around a single work so visitors can move between them without restarting the narration.</>),
  },
  {
    type: "text",
    cont: (<><strong>Improve live answers.</strong> The prototype currently has a short set of facts for each exhibit. I’d like to use retrieval-augmented generation (RAG) so the backend can look up passages from curator-approved material that relate to a visitor’s question and use them to answer it. I’d also like to test the full exchange on the glasses, measure how long visitors wait to hear a reply, and see where I can shorten that wait.</>),
  },
  {
    type: "text",
    cont: (<><strong>Point to details that visitors ask about.</strong> The pointing targets and annotations are currently hardcoded for each exhibit. For open-ended Q&A, the backend would need to work out which detail a visitor means from their question and locate it on the exhibit. If someone asks, “What’s that building in the background?”, the backend would need to find the building in the painting and tell the Lens where the guide should point and where to draw the highlight.</>),
  },
  {
    type: "text",
    cont: (<><strong>Make the guide’s movements feel more natural.</strong> I’d like to refine how the guide walks up to an exhibit, turns towards it, and points as it speaks. In particular, I want the guide to point just before it mentions a detail, giving visitors a moment to find it before the explanation continues.</>),
  },
];

export default galleryGhostContent;
