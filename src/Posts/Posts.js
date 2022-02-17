var Posts = [
    {
        title: "PFD Project (OCBC)",
        type: "School",
        date: "13/4/2022",
        by: "Wen Kang, Keerthana, Jin Yang, Yun Cong, Tung Xuan",
        stack: "Android (Java) | Flask | Python | Firebase | Azure WebApp | Azure PostgreSQL Database | Discord Bot API | Twillio API | Telegram Bot API | Retool",
        img: "OCBC_hackathon.png",
        linkName: ["Github", "Website", "Video Demonstration"],
        linkUrl: ["https://wenkang.dev/", "https://wenkang.dev/", "https://wenkang.dev/"],
        content: [
            {
                type: "text",
                cont: `This is the 1st week of Portfolio Development (PFD). Initially, I wanted to choose “Safe and seamless
                    joint-account creation” which is an OCBC sponsored challenge statement. However, the MS Teams channel was
                    already full 15 minutes before briefing stated, so I ended up choosing “Fail-safe fund transfer experience.`
            },
            {
                type: "text",
                cont: `During the team building exercise, my solution was one of the top voted. As a result, I was appointed to be
                    a team leader. When it was time to choose teammates, I chose teammate with the adequate skill needed for the
                    solution. In addition, I made sure that our team was well rounded with students who have taken different
                    modules.`
            },
            {
                type: "text",
                cont: `During the 2nd session, my team started to ideate for more ideas for the solution. This session was very
                    successful as we were able to figure out all the features should have. Furthermore, the work was allocated
                    fairly where each teammate has almost the same about of work. For this project, I was allocated the back-end
                    as I was familiar with back-end frameworks such as python and NodeJS.`
            },
            {
                type: "text",
                cont: `This is the 1st week of Portfolio Development (PFD). Initially, I wanted to choose “Safe and seamless
                    joint-account creation” which is an OCBC sponsored challenge statement. However, the MS Teams channel was
                    already full 15 minutes before briefing stated, so I ended up choosing “Fail-safe fund transfer experience.`
            },
            {
                type: "text",
                cont: `During the team building exercise, my solution was one of the top voted. As a result, I was appointed to be
                    a team leader. When it was time to choose teammates, I chose teammate with the adequate skill needed for the
                    solution. In addition, I made sure that our team was well rounded with students who have taken different
                    modules.`
            },
            {
                type: "text",
                cont: `During the 2nd session, my team started to ideate for more ideas for the solution. This session was very
                    successful as we were able to figure out all the features should have. Furthermore, the work was allocated
                    fairly where each teammate has almost the same about of work. For this project, I was allocated the back-end
                    as I was familiar with back-end frameworks such as python and NodeJS.`
            },

        ]
    },
    {
        title: "Anonymous Telegram ChatBot",
        type: "Personal",
        date: "13/4/2022",
        by: "Wen Kang",
        stack: "Flask, Python, Heroku, FaunaDB",
        img: "telegram-bot.png",
        linkName: ["Chat bot", "Video Demonstration"],
        linkUrl: ["https://t.me/TestingBot123321Bot", "https://www.youtube.com/watch?v=ASjI1eDL0-s"],
        content: [
            {
                type: "text",
                cont: `When users normally chat on telegram, their names and telephone numbers will be displayed to the other recipients. However, by using a chatbot as an intermediary, users can remain anonymous while chatting with each other.`
            },
            {
                type: "text",
                cont: `When the user starts the bot, the server will only store the user's telegram ID as identification and as a means of partnering up users. When the system searches for available partners, 2 users will never be partnered together more than once. This means that each partner will be unique.`
            },
            {
                type: "text",
                cont: `As anonymous chats may lead to unpleasant experiences, some features have been implemented to negate these effects. Firstly, by default have all images and stickers are blocked, however, it can be enabled whenever wanted. Secondly, there is a report feature where users can report the most recent user they have chat to. chat to.`
            },
            {
                type: "text",
                cont: `As this is a passion project, many aspects of the bot may be buggy and unfinished. In addition, the report feature has been implemented, but there is currently no GUI to evaluate these reports.`
            },
            {
                type: "text",
                cont: `When users normally chat on telegram, their names and telephone numbers will be displayed to the other recipients. However, by using a chatbot as an intermediary, users can remain anonymous while chatting with each other.`
            },
            {
                type: "text",
                cont: `When the user starts the bot, the server will only store the user's telegram ID as identification and as a means of partnering up users. When the system searches for available partners, 2 users will never be partnered together more than once. This means that each partner will be unique.`
            },
            {
                type: "text",
                cont: `As anonymous chats may lead to unpleasant experiences, some features have been implemented to negate these effects. Firstly, by default have all images and stickers are blocked, however, it can be enabled whenever wanted. Secondly, there is a report feature where users can report the most recent user they have chat to. chat to.`
            },
            {
                type: "text",
                cont: `As this is a passion project, many aspects of the bot may be buggy and unfinished. In addition, the report feature has been implemented, but there is currently no GUI to evaluate these reports.`
            },

        ]
    },
    {
        title: "TracknShare",
        type: "School",
        date: "13/4/2022",
        by: "Wen Kang, Alan, Mahshuk",
        stack: "Android (Java), Firebase",
        img: "tracknshare.png",
        linkName: ["Google Play Store", "Github"],
        linkUrl: ["https://play.google.com/store/apps/details?id=sg.edu.np.tracknshare", "https://github.com/NPLeeWenKang/TracknShare"],
        content: [
            {
                type: "text",
                cont: `TracknShare is an Android mobile application built using Java that allows users to track their runs and
                share them with others. Using Firebase Authentication and Realtime Database, users can track and share their
                runs on any device.`
            },
            {
                type: "text",
                cont: `When users start their runs via the app, the GPS location will be periodically captured, which will later be
                used when plotting the run on the map. In addition, the GPS location data also allows statistics such as
                distance, speed, and calories burnt to be calculated and displayed to the user.`
            },
            {
                type: "text",
                cont: `After the runs have been stored, users can create and share posts about their runs where other users can
                view details about that run such as location, distance, and much more.`
            },
        ]
    },
]
module.exports = { Posts };