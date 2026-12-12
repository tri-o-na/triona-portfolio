// ============================================================
//  data-projects.js — project data for Triona Lee's portfolio
//
//  Structure: grouped by school → year → projects[]
//  The render script flattens this into PORTFOLIO.projects
//  so all existing render-*.js code works unchanged.
// ============================================================

const PROJECT_DATA = [

  // ── SIT × UofG ─────────────────────────────────────────────
  {
    school: "sit",
    years: [

      {
        year: "y2",
        projects: [
          {
            type: "Web, Database & OS",
            id: "SIT · Y2 · T1/2", term: "Tri 1/2",
            title: "Learning Journey Buddy",
            moduleName: "Professional Software Development & Team Project",
            moduleCode: "PSD",
            desc: "Six-month client-facing team project with an external industry partner.",
            fullDesc: `
            <p><b>Module Details:</b></p>
            <ul>
              <li>A two trimesters, (roughly) eight-months second year module in the Computing Science bachelor degree.</li>
              <li>Students will work in a team of size from 4 - 8.</li>
              <li>Deliver the product as requested by the customer, in the said period, with up to production grade standard.</li>
            </ul>

            <p><b>Learning Outcomes:</b></p>
            <ol>
              <li>Manage a substantial team-based software project in a disciplined and organised manner;</li>
              <li>Work with a customer in a problem domain to elaborate, specify and refine requirements;</li>
              <li>Select, and employ industry standard software practices and tools as appropriate within a software process;</li>
              <li>Present project progress through short demonstrations;</li>
              <li>Review, analyse and adapt project processes within a process improvement framework.</li>
            </ol>
            
            <p><b>Learning Journey Buddy:</b></p>
            <p>The customer is seeking to strengthen cross-cultural engagement between Singaporean and international students through technology. With increasing student exchanges and cultural immersion programs, there is a need for an AI-driven platform that not only facilitates communication in multiple languages but also nurtures empathy, cultural sensitivity, and collaboration. The project envisions a web-based chatbot application equipped with smart features such as:</p>

            <ul>
              <li>Language support for Chinese and Thai (with possible extension to Korean).</li>
              <li>A framework to guide students through structured learning and problem-solving (e.g., robotics coding exercises).</li>
              <li>Administrative functions including automated mailing lists, user input fields, integration for certifications, and time zone adaptation for international groups.</li>
              <li>Administrative functions should display thoughtfulness in planning morning, afternoon, and evening activity blocks with buffer time.</li>
            </ul>

            <p>This initiative represents a step forward in using AI to improve student experiences across borders, making global learning more inclusive, interactive, and adaptive.</p>
            
            `,
            icon: "design", iconLabel: "WEB",
            filters: ["fullstack", "design", "backend"],
            relevantFor: ["Full-Stack Dev", "Back-End Dev", "Web Dev", "UI/UX"],
            tags: ["Client", "Group"],
            tech: { languages: ["Python"], frameworks: ["Node.js"], apis: ["Gemini API"], databases: ["SQL"] },
            myRole: `<ul>
              <li>Led the reflections feature with two main components:
                <ul>
                  <li>Chatbot reflections: Engineered Gemini API prompts so the bot only offers guiding questions when students ask for help with reflections, rather than giving direct answers.</li>
                  <li>Reflections CRUD: Built the full create, read, update, and delete flow so users can write, edit, and delete reflections on the website, with grammar checking powered by the Gemini API.</li>
                </ul>
              </li>
              <li>Worked on user experience and interface design: Ensured intuitive navigation between pages for a smooth user journey.</li>              </li>
              <li>Served as team lead, dividing work fairly across members, tracking deadlines, liaising with the client, and coordinating with the other team lead to deliver a complete working product.</li>
              <li>Note: The project remained in development phase without unit testing or production deployment.</li>
            </ul>`,
            image: "assets/images/PSD-chatbot.gif",
            githubLink: "https://github.com/tri-o-na/PSD-LearningJourneyBuddy",
            extraLinks: [
              { label: "Final Presentation", url: "https://docs.google.com/presentation/d/17-wKtHYF8zQev-q7qjlCot4PGnqXJCse/edit?usp=sharing&ouid=113774774617297771803&rtpof=true&sd=true" , caption: `` },
              { label: "General User Flow", url: "https://docs.google.com/document/d/1F7AJVt9pgxScGmN-XS23kxTH5xkM_sPQ/edit?usp=sharing&ouid=113774774617297771803&rtpof=true&sd=true" , caption: `` },
              { label: "Staff User Guide", url: "https://docs.google.com/document/d/1JY5E1CHENryX2M2Upt0C1zK_zdcVeeYV/edit?usp=sharing&ouid=113774774617297771803&rtpof=true&sd=true" , caption: `` },
              { label: "Teacher User Guide", url: "https://docs.google.com/document/d/1R_fQfGYHtb3Z4Edyp5lBJZAQYYaZd8l5/edit?usp=sharing&ouid=113774774617297771803&rtpof=true&sd=true" , caption: `` },
              { label: "Student User Guide", url: "https://docs.google.com/document/d/1XFqwseAfnASZncB2ykTRf_CT64FyZdv9/edit?usp=sharing&ouid=113774774617297771803&rtpof=true&sd=true" , caption: `` },
              { label: "Technical Documentation", url: "https://docs.google.com/document/d/1RH5rG8Xgrzo2vDCKHHQ4f5xKxnS7jtOc/edit?usp=sharing&ouid=113774774617297771803&rtpof=true&sd=true" , caption: `` },
            ],
          },
          {
            type: "Cloud",
            id: "SIT · Y2 · T1", term: "Tri 1",
            title: "AuraLearn: Cloud-based Webapp",
            moduleName: "Cloud and Distributed Computing",
            moduleCode: "CLOUD",
            desc: "Design and implement a cloud-based distributed system using Google's Firebase platform.",
            fullDesc: `
            <p>Design and implement a smart, intelligent, reliable, and secure cloud-based distributed system incorporating cloud native frameworks such as containers and/or Kubernetes. The system must demonstrate an original contribution documented in a research article format, comparing it to related research or industrial work.</p>

            <p>Working in groups, you will apply knowledge from Dell’s online courses to derive your own specification and design. Groups are responsible for dividing work and managing the project to deliver novel functionality and tangible outcomes.</p>
            `,
            icon: "cloud", iconLabel: "CLD",
            filters: ["fullstack", "cloud", "design"],
            relevantFor: ["Cloud & DevOps", "Full-Stack Dev", "Web Dev", "UI/UX"],
            tags: ["Group"],
            tech: { languages: ["JavaScript", "HTML", "CSS"], databases: ["Firestore"], apis: ["Firebase"], infra: ["Docker", "Kubernetes"] },
            myRole: `<ul>
              <li>Owned the flashcards feature end to end, building create, read, update, and delete functions along with skip, flip, and completion interactions.</li>
              <li>Designed the flashcard user interface and experience, ensuring smooth transitions and clear visual feedback.</li>
              <li>Built a real time collaboration system using WebSockets so two users can share decks and compete to finish each others cards faster.</li>
            </ul>`,
            image: "assets/images/CLOUD-ArchitecturalDiagram.png",
            githubLink: "https://github.com/tri-o-na/CLOUD-AuraLearn",
            extraLinks: [
              { label: "Project Proposal", url: "https://drive.google.com/file/d/1yHbQPZlhqy4_cfH0li9l_sKUbDEHJJs5/view?usp=sharing" , caption: `` },
              { label: "Architectural Diagram", url: "assets/images/CLOUD-ArchitecturalDiagram.png" , caption: `` },
              { label: "Final Presentation", url: "https://drive.google.com/file/d/1HJPHMJV1oHYJFhw71DDyrl-2yaALtP7x/view?usp=sharing" , caption: `` },
              { label: "Final Report", url: "https://drive.google.com/file/d/1HV8lzVeeaX0a3zHouXgxBUUg-cvkJqhw/view?usp=sharing" , caption: `` },
              { label: "", url: "" , caption: `` },

            ],
          },
          {
            type: "Networks & IoT",
            id: "SIT · Y2 · T1", term: "Tri 1",
            title: "Intelligent Autonomous Line-Following Robot",
            moduleName: "Embedded Systems Programming",
            moduleCode: "ESP",
            desc: "Develop an autonomous robot that follows a line, responds to encoded commands, avoids obstacles, and reports telemetry remotely.",
            fullDesc: `
            <p><b>Background:</b></p>
              <p>Line-following robots are a classic benchmark in embedded systems, testing sensor integration, control algorithms, and real-time decision making.</p>
            <br>
            <p><b>Objectives:</b></p>
            <ul>
              <li>Develop an autonomous robot that follows a line, responds to encoded commands, avoids obstacles, and reports telemetry remotely.</li>
            </ul>

            <p><b>Key Features:</b></p>
            <ul>
              <li>Single IR sensor + PID controller for line following.</li>
              <li>Barcode commands to trigger IMU-based precise turns.</li>
              <li>Ultrasonic sensor for obstacle detection/avoidance.</li>
              <li>MQTT communication to send live status and mapping data.</li>
            </ul>

            <p><b>Deliverables:</b></p>
            <ul>
              <li>Hardware and firmware implementing all features.</li>
              <li>Telemetry logs visualised on a PC or web dashboard.</li>
              <li>Demo run on a fixed test track with line + barcodes + obstacles.</li>
            </ul>

            <p><b>Constraints & Notes:</b></p>
            <ul>
              <li>Robot control must be stable.</li>
              <li>Telemetry should not interfere with line-following control.</li>
              <li>Required calibration and noise filtering for sensors.</li>
            </ul>
            `,
            icon: "iot", iconLabel: "IOT",
            relevantFor: ["Embedded Dev", "IoT Dev"],
            tags: ["Group", "IoT"],
            tech: { languages: ["C"], apis: ["MQTT"], infra: ["Raspberry Pi Pico"] },
            myRole: `<ul>
              <li>Wrote the core line following logic to keep the robot centered on track using sensor feedback and motor control.</li>
              <li>Served as the main mechanical engineer, assembling the parts, mounting sensors, and wiring components together.</li>
              <li>Attempted to add barcode scanning for turn commands, but found the infrared reflectance sensor lacked the resolution to distinguish thin and thick bars reliably.</li>
            </ul>`,
            image: "assets/images/ESP-RobotCar.jpg",
            githubLink: "https://github.com/tri-o-na/ESP-RobotCar",
            extraLinks: [
              { label: "Robot Car Model", url: "assets/images/ESP-RobotCar.jpg" , caption: `` },
              { label: "Final Video Demo", url: "https://drive.google.com/file/d/17aBa4kkCABS7xlAK9U_EjKjKImzAxYm7/view?usp=sharing" , caption: `` },
              { label: "Final Report", url: "https://drive.google.com/file/d/1DmzlJlvD2Uof6ShFjlb1uSFb1ZqIIMv8/view?usp=sharing" , caption: `` },
              { label: "", url: "" , caption: `` },
              { label: "", url: "" , caption: `` },

            ],
          },
          {
            type: "Social Innovation & UI/UX",
            id: "SIT · Y2 · T1/2", term: "Tri 1/2",
            title: "SITogether",
            moduleName: "Social Innovation Project",
            moduleCode: "SIP",
            desc: "Cross-course group project solving a real societal problem: design the full UI/UX prototype for the app.",
            fullDesc: `
            <ul>
              <li>The Social Innovation Project (USI2001) is a 3-credit, student-led independent learning module and a graduation requirement.</li>
              <li>Working in interdisciplinary teams of 3 to 5, students use a multi-pronged, problem-solving approach to address multi-faceted issues in our pluralistic society, such as diversity, inclusivity, and sustainable practices.</li>
              <li>The project draws on design thinking principles to create a positive social impact for a specific community.</li>
              <li>To ensure sustainability and continuity, projects can extend from one cohort to another, leading to tangible outcomes.</li>
              <li>Teams may take up to 3 consecutive trimesters to complete the module, consulting with resource persons who act as consultants rather than supervisors.</li>
              <li>All registration and project communication are managed through xSiTe.</li>
            </ul>

            <p><b>Chosen Problem Statement:</b></p>
            <ul>
              <li>How might we create a more supportive academic environment for SIT students (freshmen) through the use of technology?</li>
            </ul>

            <p><b>Our group was selected for a showcase, however due to scheduling conflicts, were unable to make it.</b></p>
            `,
            icon: "design", iconLabel: "UX",
            relevantFor: ["UI/UX", "Front-End Dev"],
            tags: ["Group", "UI/UX", "HCI"],
            tech: { tools: ["Figma"] },
            myRole: `<ul>
              <li>Ran surveys with SIT students to gauge interest and gather feedback on potential app features.</li>
              <li>Designed the user interface and experience for the application, creating wireframes and prototypes in Figma.</li>
            </ul>`,
            image: "assets/images/SIP-SITogether.jpg",
            githubLink: "",
            extraLinks: [
              { label: "Project Proposal Plan", url: "https://drive.google.com/file/d/19tYuC4qRGbdz4RUVRAK26NAirdFgv1EV/view?usp=sharing" , caption: `` },
              { label: "Final Poster", url: "https://drive.google.com/file/d/1emV1cVgbIU6zewwGt_ifoA6_2GIgxTpB/view?usp=sharing" , caption: `` },
              { label: "Final Video", url: "https://drive.google.com/file/d/1tDv5nuL4x_iamu6nclsLEQzJS_XFTsc3/view?usp=sharing" , caption: `` },
              { label: "Figma: High Fidelity Prototype", url: "https://sorted-deaf-54450685.figma.site/" , caption: `Best viewd on mobile devices` },
            ],
          },
          {
            type: "Mobile & Design",
            id: "SIT · Y2 · T2", term: "Tri 2",
            title: "MorphLearn: AI-driven Mobile App",
            moduleName: "Mobile App Development",
            moduleCode: "MAD",
            desc: "Develop and implement a real, fully featured mobile application in Android tailored to users' learning style.",
            fullDesc: `
            <p><b>Objectives:</b></p>
            <p>The project is a trimester long implementation of a real, fully featured mobile application in Android. The main objectives are to:</p>
            <ul>
              <li>Learn to develop a working mobile application in Android</li>
              <li>Gain experience with some Agile software development methods such as Continuous Integration (CI), stand-up meetings and sprints</li>
              <li>Work in a team to develop a mobile application of moderate complexity</li>
            </ul>

            <p><b>Requirements:</b></p>
            <p>The mobile application should be a 100% native Android application. (No hybrid applications or hybrid app frameworks). The form factor can be a phone, tablet or wearable (watch), or any combination of form factors.</p>
            `,
            icon: "design", iconLabel: "MOB",
            relevantFor: ["Mobile Dev", "Front-End Dev", "UI/UX"],
            tags: ["Group", "Agile"],
            tech: { languages: ["Kotlin"], frameworks: ["Jetpack Compose"], apis: ["Firebase Auth", "Firestore"], infra: ["Android SDK"], tools: ["CI/CD"] },
            myRole: `<ul>
              <li>Researched and built the onboarding quiz that identifies a users learning style using the VARK model (Visual, Aural, Read/write, Kinesthetic).</li>
              <li>Implemented the dashboard charts (radar and line graphs) so users can track their progress across different quiz attempts.</li>
              <li>Developed the flashcard quiz feature, leveraging prior experience from <a href="project-detail.html?id=SIT%20·%20Y2%20·%20Tri%201%20·%20CLOUD">AuraLearn</a> to adapt the interaction patterns for visual learners.</li>
            </ul>`,
            image: "assets/images/MAD-MorphLearn.jpg",
            githubLink: "https://github.com/tri-o-na/MAD-MorphLearn",
            extraLinks: [
              { label: "Project Proposal", url: "https://drive.google.com/file/d/1_Knq_CwsZE3rKkXwdqDpCyzKPA6cE1Pg/view?usp=sharing" , caption: `` },
              { label: "Final Architectural Diagram", url: "assets/images/MAD-FinalArchitecturalDiagram.png" , caption: `` },
              { label: "Final Report", url: "https://drive.google.com/file/d/1S9R_aJreMR9MU638tFnng7r4BkSYxC6H/view?usp=sharing" , caption: `` },
              { label: "", url: "" , caption: `` },
              { label: "", url: "" , caption: `` },

            ],
          },
          {
            type: "Data & IoT",
            id: "SIT · Y2 · T2", term: "Tri 2",
            title: "UWB Localisation",
            moduleName: "Data Analytics",
            moduleCode: "DATA",
            desc: "Demonstrate the three stages of Data Analytics: Data Preparation, Data Mining, and Data Visualisation.",
            fullDesc: `<p>A machine learning pipeline for Ultra-Wideband (UWB) indoor localisation, tackling LOS/NLOS signal classification and distance estimation across 7 diverse indoor environments. </p>z
            <p> I focused on the Cross-Environment Validation and creating the final architectural diagram </p>`,
            icon: "data", iconLabel: "DA",
            relevantFor: ["Data Engineer", "AI / ML"],
            tags: ["Group", "Data Analytics"],
            tech: { languages: ["Python"], frameworks: ["scikit-learn"] },
            myRole: `<ul>
              <li>Led cross environment validation and visualization, comparing model performance between regression and classification approaches.</li>
              <li>Ran experiments across all seven environments, rotating each one as the test set to measure how well the model generalizes to completely new spaces versus familiar ones.</li>
              <li>Built the final architecture diagram to illustrate system components and data flow.</li>
            </ul>`,
            image: "",
            githubLink: "https://github.com/tri-o-na/DATA-UWBLocalisation",
            extraLinks: [
              { label: "Final Presentation Video", url: "https://drive.google.com/file/d/1nr40WPabd7Jo0egA-fCy7gxCdnnYasjQ/view?usp=sharing" , caption: `` },
              { label: "Final Overleaf Short Report", url: "https://drive.google.com/file/d/1c6vQfdKC0By-d40ZELhi5o9UxUZrS8a7/view?usp=sharing" , caption: `` },
              { label: "Final Report", url: "https://drive.google.com/file/d/1Fr0Z1wqfundEyxLKvYqSpoU2IcqUpocS/view?usp=sharing" , caption: `` },
              { label: "", url: "" , caption: `` },

            ],
          },
          {
            type: "Networks & IoT",
            id: "SIT · Y2 · T2", term: "Tri 2",
            title: "Fast React: Distributed Multi-Hop Wireless Button Game System",
            moduleName: "Internet of Things (Protocols & Networks)",
            moduleCode: "IOT",
            desc: "Design and implement a wireless button for a quiz game that allows players to answer questions and interact in real time.",
            fullDesc: `
            <p><b>Wireless Button:</b></p>
            <p>Design and implement a wireless button for a quiz game that allows players to answer questions and interact with the game in real-time. The system should be able to determine who pressed the button first. The button should be easy to use, reliable, and able to communicate with the quiz game system wirelessly. The device should be usable face-to-face or remotely. Ensure the button is easy to use and intuitive for players. Implement reliable wireless communication between the button and the quiz game system. Conduct testing and evaluation to determine the effectiveness and usability of the button. The system should be secure and protected against unauthorised access and tampering.</p>
            <br>
            <p><b>Technical Considerations:</b></p>
            <ul>
              <li>BLE and WiFi</li>
              <li>Look into latency</li>
              <li>Ensure sufficient security</li>
            </ul>
            `,
            icon: "iot", iconLabel: "IOT",
            relevantFor: ["IoT Dev", "Embedded Dev"],
            tags: ["Group", "IoT"],
            tech: { languages: ["C++"], infra: ["Arduino"] },
            myRole: ``,
            image: "",
            githubLink: "https://github.com/tri-o-na/IOT-FastReact",
            extraLinks: [
              { label: "Project Proposal", url: "https://drive.google.com/file/d/1lSWG9xHDNvLt48kG4ODd4BDMo1azFBcH/view?usp=sharing" , caption: `` },
              { label: "Final Report", url: "https://drive.google.com/file/d/1apUYfF28GwIHocCDmpm0jq43qk0iYhb6/view?usp=sharing" , caption: `` },
              { label: "Final Video Demo", url: "https://drive.google.com/file/d/1iI-VmVYge7tlCn1nuT_sy_deRWmAKgrq/view?usp=sharing" , caption: `` },
              { label: "Final Presentation", url: "" , caption: `` },
              { label: "Final Poster", url: "https://drive.google.com/file/d/1PBT5kEW7zzKLwODzhtgy0v0YB6CHOj0O/view?usp=sharing" , caption: `` },

            ],
          },
          {
            type: "Data & Algorithms",
            id: "SIT · Y2 · T3", term: "Tri 3",
            title: "Visualizing Inflation Surge in the U.S.",
            moduleName: "Information Visualisation",
            moduleCode: "IV",
            desc: "Critique and redesign a chart on U.S. inflation using trends over time and category comparisons.",
            fullDesc: `<p>For Information Visualisation, our team (Team Springgreen) was tasked with running a full visualisation redesign: pick a published news chart, critique it, write a design brief, prepare the data, rebuild the chart, and present everything as a poster. The brief had to name a specific audience and analytical task, and every design choice had to link back to that task.</p>
              <p>We chose Pew Research Center's ordered bar chart of the biggest US consumer price increases between December 2020 and December 2021. Our critique found that it mixed actual prices with price indexes, left items ungrouped, used one colour for every bar, and had no shared baseline, so bars looked more comparable than they really were.</p>
              <p>Our redesign was aimed at general readers of the original article. We replaced the single bar chart with a line chart showing how prices evolved, plus faceted bar charts for three categories: essential food, energy and utilities, and vehicles and travel. Every chart uses a shared January 2020 baseline and direct labels, so readers can compare without a legend. The data came from the U.S. Bureau of Labor Statistics and was cleaned and transformed by the team.</p>
              `,
            icon: "data", iconLabel: "DA",
            relevantFor: ["Data Engineer"],
            tags: ["Group"],
            tech: { tools: ["Quarto", "Positron"] },
            myRole: `<ul>
              <li>Helped the team decide on the visualisation to use, moving from one ordered bar chart to a line chart with faceted sub-charts grouped by category.</li>
              <li>Worked out how to present the story: an overview line chart for the trend over time, then per-category bar charts for the fastest-rising items.</li>
              <li>Designed and put together the final poster, bringing the original chart, critique, design brief, redesign, data source and references into one page.</li>
            </ul>`,
            image: "assets/images/IV-FinalCharts.png",
            githubLink: "https://github.com/tri-o-na/IV-InflationSurge",
            extraLinks: [
              { label: "Final Poster", url: "https://drive.google.com/file/d/1L-O4HaLvK2PonFe8r42H6M8i87X1atjy/view?usp=sharing" , caption: `` },
              { label: "Final Quarto Document", url: "https://drive.google.com/file/d/1qbuuGFsN7I4oYrNcG7LQJmXpiarLf3T1/view?usp=sharing" , caption: `` },
              { label: "", url: "" , caption: `` },

            ],
          },
          {
            type: "AI & Machine Learning",
            id: "SIT · Y2 · T3", term: "Tri 3",
            title: "Aerial Image Classification using Deep Learning",
            moduleName: "Machine Learning",
            moduleCode: "ML",
            desc: "Translating deep learning concepts into practice by solving a real-world computer vision problem.",
            fullDesc: `<p>In Machine Learning, our team was given a real-world computer vision problem: classifying aerial imagery. Each team received its own partition of a 38-category aerial benchmark, made up of four visually confusable classes (ours were oil and gas fields, oil wells, solar panels and storage tanks), with 700 training images and 100 held-out validation images per class.</p>
              <p>We had to build a complete machine learning pipeline: problem framing, exploratory data analysis, data preparation and augmentation, training and hyper-parameter tuning, and evaluation with accuracy, precision, recall, F1-score and confusion matrices. The team had to implement several deep learning approaches (at least one per member), compare their strengths and weaknesses, and package the best model in a Docker container with an inference endpoint that returns a predicted label and confidence scores. The deliverables were code, a report, slides and a video.</p>
              <p>I built the baseline: a custom CNN trained from scratch with no pretrained weights, to see how far a simple model could go before moving to more advanced approaches. On the internal validation set it reached 99.82% accuracy, misclassifying just one of 560 images.</p>
              `,
            icon: "ai", iconLabel: "ML",
            relevantFor: ["Data Engineer", "AI / ML"],
            tags: ["Group", "ML"],
            tech: { languages: ["Python"], tools: ["Jupyter Notebook"], infra: ["Docker"] },
            myRole: `<ul>
              <li>Designed and trained a custom CNN from scratch as the team's baseline model.</li>
              <li>Set up reproducible training: an 80/20 train and validation split with a fixed seed (42), augmentation (flips, rotation up to 15°, colour jitter) and 224×224 ImageNet-normalised inputs, keeping the held-out set out of training entirely.</li>
              <li>Trained for 40 epochs with Adam (learning rate 1e-3, weight decay 1e-4), cosine annealing and cross-entropy loss, and kept the best checkpoint by internal validation accuracy.</li>
              <li>Evaluated with precision, recall, F1-score and a confusion matrix. The only error was one storage tank predicted as an oil and gas field.</li>
              <li>Analysed the approach's strengths (simple, lightweight, strong baseline) and weaknesses (needs enough data, no attention mechanism, may not hold up on harder class splits).</li>
            </ul>`,
            image: "",
            githubLink: "https://github.com/tri-o-na/ML-AerialImageClassification",
            extraLinks: [
              { label: "Final Presentation Video", url: "https://drive.google.com/file/d/1hSOs-l4d9LHDmCi6305jRQQqtQr_r5XE/view?usp=sharing" , caption: `` },
              { label: "Final Report", url: "https://drive.google.com/file/d/1UmPlRqMtyhnYoD9z2q55dNd0t_aGGdli/view?usp=sharing" , caption: `` },
              { label: "", url: "" , caption: `` },
              { label: "", url: "" , caption: `` },

            ],
          },
          {
            type: "Systems & Security",
            id: "SIT · Y2 · T3", term: "Tri 3",
            title: "Data-Driven Security Analysis and Defensive Response",
            moduleName: "Cyber Security Fundamentals",
            moduleCode: "CYBER",
            desc: "Analyze authentication logs with Python to assess security risks and develop a prioritized defensive response.",
            fullDesc: `<p>In this group mini-project, we analyzed authentication-log evidence to reason about cyber security risks and defensive responses. For Part 1, we used Python to examine an assigned <code>auth.log</code> extract and produce reproducible evidence, visualizations, an asset-focused risk matrix, and an initial response recommendation.</p>
              <p>For Part 2, we built on a prioritized risk or finding from the analysis and developed a technical defensive response. The work emphasized evidence-based interpretation, reproducibility, risk prioritization, and clear communication.</p>`,
            icon: "systems", iconLabel: "SEC",
            relevantFor: ["Security Engineer", "Cybersecurity", "Systems Dev", "Data Engineer"],
            tags: ["Group", "Cybersecurity"],
            tech: { languages: ["Python"], tools: ["pandas", "matplotlib", "numpy"] },
            myRole: `<ul>
              <li>Built the core <code>analysis.py</code> logic to parse the log, identify failed and successful authentication events, and extract usernames, IP addresses, and timestamps.</li>
              <li>Defined and documented how ambiguous or malformed log lines are handled.</li>
              <li>Produced clean, structured data for the rest of the group's analysis.</li>
              <li>Documented how the data was parsed and verified in the README.</li>
            </ul>`,
            githubLink: "https://github.com/tri-o-na/CYBER-SecurityAnalysis-DefenseResponse",
            extraLinks: [
              { label: "Final Report", url: "https://drive.google.com/file/d/1lrdfc2r295tlBjPeHTlPl5e_6SWmi0Mh/view?usp=sharing", caption: `` },
            ],
          },
        ],
      },
      {
        year: "y1",
        projects: [
          {
            type: "Backend Dev & DevOps",
            id: "SIT · Y1 · T1", term: "Tri 1",
            title: "Assembly Language with Raspberry Pi",
            moduleName: "Computer Organisation and Architecture",
            moduleCode: "COA",
            desc: "C programming and Assembly with Raspberry Pi.",
            fullDesc: ``,
            icon: "systems", iconLabel: "SYS",
            relevantFor: ["Systems Dev", "Embedded Dev"],
            tags: ["Individual"],
            tech: { languages: ["C", "Assembly"], infra: ["Raspberry Pi"] },
            myRole: `
              <p>Developed Assembly language code on the Raspberry Pi platform to calculate DRAM capacity based on user inputs:</p>
              <ul>
                <li><b>Input 1:</b> Number of row address bits.</li>
                <li><b>Input 2:</b> Number of column address bits.</li>
                <li><b>Input 3:</b> Number of data bits per memory cell.</li>
              </ul>
              <p>The program calculates and outputs the total capacity in bytes.</p>
              <blockquote>
                <b>Example:</b> 11 row bits, 11 column bits, 4 data bits = 2,097,152 bytes.
              </blockquote>
            `,
            image: "",
            githubLink: "https://github.com/tri-o-na/COA-AssemblyRaspberryPi",
            extraLinks: [
              { label: "Final Report", url: "https://docs.google.com/document/d/1_rVGtRqkQdU1MOqdLKJIeST3dKo_NkMf/edit?authuser=0&ouid=113774774617297771803&rtpof=true&sd=true&usp=sharing" , caption: `` },
              { label: "Final Presentation", url: "https://docs.google.com/presentation/d/1dMs8ssCZesVW-en13FiGfB0b7wXwOZJgsBS1ebJ_6Rg/present" },

            ],
          },
          {
            type: "Backend Dev & DevOps",
            id: "SIT · Y1 · T1", term: "Tri 1",
            title: "Tic Tac Toe Game Program",
            moduleName: "Programming Methodology",
            moduleCode: "PGM",
            desc: "Implement with testing and demonstrate your AI/ML enabled Tic Tac Toe game algorithm in C programming.",
            fullDesc: `
              <p>Write a C program to develop a 3x3 Tic Tac Toe game program. The design of the game will come with user-friendly graphical user interface (GUI). The GUI will minimally display player 1 (having symbol X) and player 2 (having symbol O), and the winner declared.</p>
              
              <p>The game program requires 2 game modes, one player and two player mode. One player mode is when the user plays with an AI.</p>
              <p> <b>Conclusion:</b> A completed and functional Tic Tac Toe Application with a Graphic User Interface GUI. </p>
            `,
            icon: "systems", iconLabel: "SYS",
            relevantFor: ["Systems Dev", "Back-End Dev", "UI/UX"],
            tags: ["Individual"],
            tech: { languages: ["C"] },
            myRole: `<ul>
              <li>Designed the graphical interface for all screens, focusing on the home screen layout and visual hierarchy.</li>
              <li>Implemented light and dark mode themes to support user preference and accessibility.</li>
            </ul>`,
            image: "assets/images/PGM-TicTacToe.jpg",
            githubLink: "https://github.com/tri-o-na/PGM-TicTacToe",
            extraLinks: [
              { label: "Final Report", url: "https://docs.google.com/document/d/19ET7QotK00rYyQR8tr3LbrEVfy1_4xy8N24NJHhc750/edit?authuser=0&usp=sharing" , caption: `` },
              { label: "Final Video Demo", url: "https://drive.google.com/file/d/1HLjXAqaEKGZ8HSb6nMLkC9sN0eO_x6dm/view?usp=sharing" , caption: `` },
              { label: "", url: "" , caption: `` },
              { label: "", url: "" , caption: `` },
              { label: "", url: "" , caption: `` },
            ],
          },
          {
            type: "Networks & IoT",
            id: "SIT · Y1 · T2", term: "Tri 2",
            title: "FloodShield: IoT-based Underground Pipe Monitoring System",
            moduleName: "Computer Networks",
            moduleCode: "CNET",
            desc: "Design, implement, and test an application implemented with 2–3 Raspberry Pis connected via wired/wireless LAN.",
            fullDesc: `<p>This project provides a hands-on application of computer network knowledge by challenging teams of 4–6 students to design, implement, and test a network application. The primary technical objective is to create a solution for device communication that simulates real-world challenges in network architecture and configuration. Teams must utilize 2-3 Raspberry Pi devices connected via wired or wireless LAN, and these devices must communicate exclusively through the team\'s developed program, with serial communication strictly prohibited. </p>
            
            <p> <b>Final Product</b>: A completed and functional pipe monitoring system that detects blockages, alerting the homeowner  </p>
            `,
            icon: "iot", iconLabel: "NET",
            relevantFor: ["IoT Dev", "Network Engineer"],
            tags: ["Group", "IoT", "Networking"],
            tech: { infra: ["Raspberry Pi", "Cisco Packet Tracer"] },
            myRole: `<ul>
              <li>Sourced and tested hardware components to ensure compatibility and reliability for the sensor network.</li>
              <li>Built the physical prototype, wiring sensors to the motherboard and Raspberry Pi for data collection.</li>
              <li>Designed the project poster and drew the network diagram showing device connections and data flow.</li>
            </ul>`,
            image: "assets/images/CNET-FloodShield.png",
            githubLink: "",
            extraLinks: [
              { label: "Project Proposal", url: "https://docs.google.com/document/d/1uQl0bJd6u8_Qhv_rJ4Sn4pXuuizZp36ufTkhtY0hn3Y/edit?authuser=0&usp=sharing" , caption: `` },
              { label: "Final Poster", url: "assets/images/CNET-FloodShield-Poster.png" },
              { label: "Final Presentation", url: "https://drive.google.com/file/d/1GdlaxtL83ZwOxxhXK9FgRrIkfQT9JGvI/view?authuser=0&usp=sharing" , caption: `` },

            ],
          },
          {
            type: "Algorithms",
            id: "SIT · Y1 · T2", term: "Tri 2",
            title: "Route Radar: Flight Map Routing Project",
            moduleName: "Data Structures and Algorithms",
            moduleCode: "DSA",
            desc: "Design and implement an efficient system for finding and ranking flight routes between airports.",
            fullDesc: `<p> This was a Flight Map Routing Project done in a team of six students to design and implement an efficient system for finding and ranking flight routes between airports. The core implementation, which had to be developed in Python, required the application of data structures like graphs (e.g., adjacency lists) to model airport connections, and relevant algorithms to find the shortest, lowest-cost, or most cost-effective paths. A crucial deliverable was a user-friendly UI/visualization, potentially using a map, to display route options, total distance, ticket prices, and travel time. The project emphasized practical application of theoretical knowledge, effective teamwork, and was assessed based on the correct use of data structures and algorithms, features implemented, and the quality of the visualization. </p>
            <br>
            <p><b>Final Product:</b></p>
            <ul>
              <li>A completed and functional Flight Map Routing Application to calculate the shortest route, lowest cost and most effective path between airports</li>
              <li>I mainly focused on the algorithms part for this project, working on getting the shortest route using our custom algorithm inspired by the Floyd-Warshall Algorithm which mainly finds the best route for both direct and layover flights</li>
            </ul>
            `,
            icon: "data", iconLabel: "ALG",
            relevantFor: ["Back-End Dev", "Data Engineer"],
            tags: ["Group", "Algorithms"],
            tech: { languages: ["Python"], frameworks: ["Kivy"], tools: ["JSON"] },
            myRole: `<ul>
              <li>Designed a custom shortest path algorithm inspired by Floyd Warshall that ranks routes by distance, price, and layover count.</li>
              <li>The algorithm finds optimal paths for both direct flights and multi stop connections while factoring in seasonal price changes.</li>
            </ul>`,
            image: "assets/images/DSA-RouteRadar.jpg",
            githubLink: "https://github.com/tri-o-na/DSA-RouteRadar",
            extraLinks: [
              { label: "Final Video Presentation", url: "https://drive.google.com/file/d/1oolPARnabet44eZ0wK7uqnV_hrpTbNhY/view?usp=sharing" },

            ],
          },
          {
            type: "Web, Database & OS",
            id: "SIT · Y1 · T2", term: "Tri 2",
            title: "Hospital Management System",
            moduleName: "Object Oriented Programming",
            moduleCode: "OOP",
            desc: "Design and implementation of a Hospital Management System using the object-oriented programming paradigm in Java.",
            fullDesc: "This project involved the design and implementation of a Hospital Management System using the object-oriented programming paradigm in Java. Working within a large group of 12 that was subdivided into two six-student programming teams, the project was split into two phases. Phase 1 focused on individual teams developing an automatically assigned core module of the system, including producing a detailed technical report with usage explanation and Javadoc documentation. Phase 2 required the two programming teams in the larger group to consolidate their work into a single main program and integrate two additional modules selected from four modules provided by other groups in an executable object format. This emphasized real-world software development challenges, such as integrating black-box components, effective communication, and collaborative design.",
            icon: "backend", iconLabel: "OOP",
            relevantFor: ["Back-End Dev", "Full-Stack Dev"],
            tags: ["Group", "OOP"],
            tech: { languages: ["Java Programming"], infra: ["Eclipse IDE"] },
            myRole: `<ul>
              <li>Developed the admin appointment system with filtering by date, doctor, and patient to simplify scheduling queries.</li>
              <li>Coordinated integration of our module with emergency services, radiography, and surgery teams from other groups for phase two.</li>
              <li>Ensured smooth navigation by linking surgery and radiography rooms and doctors into the appointment flow so admins can book both standard visits and procedures from one interface.</li>
            </ul>`,
            image: "", githubLink: "https://github.com/tri-o-na/OOP-Hospital-Management",
            extraLinks: [
              { label: "Phase 1 Report (team of 6)", url: "https://docs.google.com/document/d/163U--2pIx-x_klNpg4zraARYNlEW9gFVsg9fBfXDtzY/edit?usp=sharing" , caption: `` },
              { label: "Phase 2 Report (group of 12)", url: "https://docs.google.com/document/d/1-DiJSAj1ZVFlJtA6vgOYnBSYy-EYVzHEAukI1v2s2Rg/edit?usp=sharing" }
            ],
          },
          {
            type: "Web, Database & OS",
            id: "SIT · Y1 · T3", term: "Tri 3",
            title: "BugTracker: Rust-based Webapp",
            moduleName: "Web Programming",
            moduleCode: "WEB",
            desc: "Develop a Bug Tracking System using Rust and the Actix Web framework with SQLite, emphasizing robust design, security, and scalability.",
            fullDesc: "This project involved developing a Bug Tracking System using Rust and the Actix Web framework with SQLite for data storage, emphasizing robust design, security, and scalability. My main responsibility was implementing the core functionality of Project List State Management, which required designing a mechanism to hold a mutable, shared list of project names (such as 'Project A,' 'Project B,' etc.) across the application. This task required the correct application of Rust's concurrency primitives, such as the Arc (Atomically Reference Counted) and Mutex (Mutual Exclusion) wrappers, to ensure thread-safe read and write access to the shared project data by multiple, concurrent server processes. This hands-on experience demonstrated my ability to apply advanced concurrency and state management concepts in a modern, high-performance web framework.",
            icon: "design", iconLabel: "WEB",
            filters: ["fullstack", "design", "backend"],
            relevantFor: ["Back-End Dev", "Full-Stack Dev", "Web Dev"],
            tags: ["Group"],
            tech: { languages: ["Rust"], frameworks: ["Actix"], databases: ["SQLite"] },
            myRole: ``,
            image: "",
            githubLink: "https://github.com/tri-o-na/WEB-BugTracker",
            extraLinks: [
              { label: "Video Demo", url: "https://drive.google.com/file/d/19kJug7idzTQVRDNRiXhIqAPU8lZI2TOB/view?usp=sharing" },

            ],
          },
          {
            type: "Web, Database & OS",
            id: "SIT · Y1 · T3", term: "Tri 3",
            title: "CRYpt: Cryptocurrency Webapp",
            moduleName: "Database Systems",
            moduleCode: "DB",
            desc: "Design and develop a full-stack database application integrating both a relational (SQL) and non-relational (NoSQL) database, offering practical experience in modern data architecture.",
            fullDesc: "This group project involved the design and development of a full-stack database application that integrates both a relational (SQL) and a non-relational (NoSQL) database as its back-end, offering practical experience in complex, modern data architecture. My responsibilities included constructing the conceptual Entity-Relationship (ER) diagram and relational schema, implementing core functionalities using advanced SQL features (like nested queries and triggers), and designing and implementing the NoSQL component with appropriate data models. The final application, preferably with a GUI, demonstrated the system's ability to manage and query data across these two distinct technologies, requiring a detailed justification of the dual-backend modeling choices.",
            icon: "backend", iconLabel: "DB",
            filters: ["fullstack", "backend"],
            relevantFor: ["Back-End Dev", "Full-Stack Dev", "UI/UX"],
            tags: ["Group"],
            tech: { languages: ["Rust", "TypeScript"], frameworks: ["Next.js", "Actix"], databases: ["SQL", "NoSQL", "MongoDB", "ClickHouse"] },
            myRole: `<ul>
              <li>Designed the dashboard using ClickHouse DB, delivering real time cryptocurrency tables with price, daily change percentage, and sparkline graphs for one day and seven day trends.</li>
              <li>Built dedicated coin pages with live pricing, twenty four hour performance, interactive candlestick charts, and market metrics.</li>
              <li>Created market overview sections including top gainers and losers, liquidation graphs, and twenty four hour trading volume visualizations.</li>
            </ul>`,
            image: "assets/images/DB-ArchitecturalDiagram.png",
            githubLink: "https://github.com/tri-o-na/DB-CRYpt",
            extraLinks: [
              { label: "Progress Report", url: "https://drive.google.com/file/d/1ZZ2sDmc-B3dh0tPrdisJpgEYfhHdukBp/view" , caption: `` },
              { label: "Final Report", url: "https://drive.google.com/file/d/1jo-LKZPyqjNBZci5_XgqgHxPz_bUSooM/view" , caption: `` },
              { label: "Presentation Video", url: "https://drive.google.com/file/d/1_jYe-ewTAAP2OIKp2HUCLp_yk-7HM5Wj/view?usp=sharing" },

            ],
          },
          {
            type: "OS",
            id: "SIT · Y1 · T3", term: "Tri 3",
            title: "Understanding use of AI",
            moduleName: "Operating Systems",
            moduleCode: "OS",
            desc: "Comprehensive programming assignment that required developing solutions for several tasks using two distinct scripting environments: Linux Bash shell script and Python.",
            fullDesc: "",
            icon: "systems", iconLabel: "SYS",
            relevantFor: ["Systems Dev", "Back-End Dev"],
            tags: ["Individual"],
            tech: { languages: ["Python", "Bash"] },
            myRole: "My primary contribution to this Operating Systems project was Question 2, a comprehensive programming assignment that required developing solutions for several tasks using two distinct scripting environments: Linux Bash shell script and Python. I was responsible for creating the required programs, such as one to check if a user-keyed-in number is prime, in both a self-developed Bash script and a self-developed Python function. The core of the project involved a rigorous, comparative analysis of these programming approaches. Specifically, assessing the similarities, differences, advantages, and weaknesses between the codes I developed versus those generated by Generative AI (GenAI), evaluating factors like code structure, efficiency, and the time spent on development. This comparative study reinforced my understanding of OS command automation and high-level language capabilities, and provided valuable insights into the effective use of AI tools in software development.",
            image: "",
            githubLink: "https://github.com/tri-o-na/OS-UnderstandAI",
            extraLinks: [
              { label: "Final Report", url: "https://docs.google.com/document/d/1gqFAvFQ8ofjcQHc4MHvq6U36EXuhEXJOh0wsoHKXoyg/edit?authuser=0&usp=sharing" , caption: `` },
              { label: "Final Presentation Video", url: "https://drive.google.com/file/d/1JfEaO_Gom-5ET9nhH-DkPH8lnaE_71-M/view?usp=sharing" , caption: `` },
              { label: "Final Video Demo", url: "https://drive.google.com/file/d/1v1gSQ2dcW95CQsHu-xt4dKmJ6sD-MKuJ/view?usp=sharing" },

            ],
          },
          {
            type: "Design Innovation (Glasgow)",
            id: "SIT · Y1 · T3", term: "Tri 3",
            title: "FuturAir - Harthill Logistics Drone Port serving the Scottish Central Belt",
            moduleName: "Design Innovation (Glasgow, Scotland)",
            moduleCode: "DI",
            desc: "Overseas Immersion Programme in Glasgow: design a comprehensive drone port security camera system with hybrid local and cloud storage architecture.",
            fullDesc: `
              <p><b>Project Scope:</b> Design of a strategic Drone Port located near Harthill in Scotland’s Central Belt. This location was chosen for its logistical advantage, providing an aerial delivery service that bypasses difficult road networks to serve the surrounding towns and cities without the need for traditional runways.</p>
              
              <p style="padding-left: 20px;"><b>Design Philosophy:</b> The project prioritizes safety, practicality, and low-energy sustainability in alignment with the UN Sustainable Development Goals (SDGs). The design focuses on minimizing disruption to local communities while harmonizing with the natural environment through green energy utilization.</p>

              <p style="padding-left: 20px;"><b>Technical Research & Systems:</b> This comprehensive study includes research into the evolution of IT systems for airport operations and the design of a specialized camera security system. It explores the data sensors required to optimize operations, specifically focusing on camera footage for monitoring and user optimization.</p>

              <p style="padding-left: 20px;"><b>Proposed Solution:</b> The final design features a power-efficient facility capable of handling regular parcels and high-priority medical packages for hospitals. Key innovations include a specialized parcel sorting facility designed for rapid processing and high accuracy, ensuring a viable and future-proof logistics solution for the region.</p>
            `,
            icon: "design", iconLabel: "OIP",
            relevantFor: ["UI/UX"],
            tags: ["Group", "Design Thinking", "HCI", "OIP"],
            tech: { tools: ["Design Thinking"] },
            myRole: `<ul>
              <li>Researched security camera system requirements and industry standards for airport surveillance.</li>
              <li>Designed the security camera layout for the drone port, selecting camera types, specifications, and optimal placement locations.</li>
              <li>Determined storage strategy balancing onsite and offsite footage retention based on security needs and cost.</li>
            </ul>`,
            image: "assets/images/DI-FuturAir-Map-Layout.png",
            githubLink: "",
            extraLinks: [
              { label: "Panel Slide: Overview of Project", url: "https://drive.google.com/file/d/11tyVpg-OoErcIOO5mRvCkO3ZFr7CYX_U/view" , caption: `` },
              { label: "Final Report", url: "https://drive.google.com/file/d/1CFwUWpxiOMnqkazMdmucbAizdzMJoiNy/view" , caption: `` },
              { label: "Final Presentation Slides", url: "https://drive.google.com/file/d/1crH0xueWD1-fKd_vQ_UEcTppnEvIPkzW/view" },

            ],
          },
        ],
      },
    ],
  },

  // ── Temasek Polytechnic ────────────────────────────────────
  {
    school: "tp",
    years: [
      {
        year: "y1",
        projects: [
          {
            type: "Mobile & Design",
            id: "TP · Y1 · S1", term: "Sem 1",
            title: "Clarity Music App",
            moduleName: "Computational Thinking",
            moduleCode: "COMT",
            desc: "Propose, design, develop, test and implement a music player application for a selected target audience using Android Studio.",
            fullDesc: `
              <ul>
                <li>Propose, design, develop, test and implement a music player application for the selected target audience using Android Development Platform.</li>
                <li>An Integrated Mobile Application with a suitable user interface that enhances students' experience.</li>
              </ul>
              <p><b>Final Product:</b>  A completed and functional Music Player application, which follows closely the Hi-Fi design, planned and designed in Adobe XD.</p>`,
            icon: "design", iconLabel: "MOB",
            relevantFor: ["Mobile Dev", "UI/UX"],
            tags: ["Individual"],
            tech: { languages: ["Java Programming"], infra: ["Android Studio"], tools: ["Adobe XD"] },
            myRole: ``,
            image: "assets/images/COMT-Clarity.jpeg",
            githubLink: "https://github.com/tri-o-na/COMT-Clarity",
            extraLinks: [
              { label: "Adobe XD: Low-Fidelity Prototype", url: "https://xd.adobe.com/view/d244e9bc-1632-4fa5-9455-298daf3b3829-8717/" , caption: `` },
              { label: "Adobe XD: Hi-Fidelity Prototype", url: "https://xd.adobe.com/view/9b5b04a4-e3cd-48f7-a38c-751cd4a26536-ce08/?fullscreen" , caption: `` },
              { label: "Final UI App Demo on Adobe XD", url: "https://drive.google.com/file/d/1WkpqdlObjaLkcTT1cR9k6S0KkMjeuJry/view?usp=sharing" , caption: `` },
              { label: "Final App Demo on Android Studio", url: "https://drive.google.com/file/d/1dud9MK9SSJxy-l8havk64FbzTLObogrC/view?usp=sharing" },

            ],
          },
          {
            type: "Web, Database & OS",
            id: "TP · Y1 · S2", term: "Sem 2",
            title: "Review.Hut: Restaurant Review Webapp",
            moduleName: "Coding / Database Development",
            moduleCode: "CDEV",
            desc: "Design and implement an application with an SQL database.",
            fullDesc: `I made a restaurant review website consisting of a list of restaurants that users can add reviews to, authentication, the add to favourites function and more.`,
            icon: "design", iconLabel: "WEB",
            filters: ["fullstack", "design", "backend"],
            relevantFor: ["Full-Stack Dev", "Front-End Dev", "Web Dev", "UI/UX"],
            tags: ["Individual"],
            tech: { languages: ["JavaScript", "HTML", "CSS"], databases: ["SQL"], tools: ["Adobe XD"] },
            myRole: ``,
            image: "assets/images/CDEV-Review.hut.jpeg",
            githubLink: "https://github.com/tri-o-na/CDEV-ReviewHut",
            extraLinks: [
              { label: "Proposal", url: "https://drive.google.com/file/d/1VztfyDpS3DpaInq6nmaJVJCXIfVMi5wy/view" , caption: `` },
              { label: "ER Diagram", url: "assets/images/CDEV-ER-Diagram.png" , caption: `` },
              { label: "Adobe XD: Low-Fidelity Prototype", url: "https://xd.adobe.com/view/238fa63b-0d03-4ea4-846e-6bc73c0ab65d-76dc/?fullscreen&hints=off" , caption: `` },
              { label: "Adobe XD: Hi-Fidelity Prototype", url: "https://xd.adobe.com/view/0e883a9e-c639-44bb-81d9-17f60de99fc7-5bdb/?fullscreen&hints=off" , caption: `` },
              { label: "Final Video Demo", url: "https://drive.google.com/file/d/1bj5W8HO8iei_BlhgTSpwe6p7m93zKaje/view?usp=sharing" },

            ],
          },
          {
            type: "Systems & Networking",
            id: "TP · Y1 · S1", term: "Sem 1",
            title: "Company Network Setup",
            moduleName: "Network Technology",
            moduleCode: "NETY",
            desc: "Configure the WAN network connecting Southeast Asia to cloud service facilities, and the LAN network for the respective offices.",
            fullDesc: `
              <ul>
                <li>Engaged by a MNC company to implement their Network Infrastructure as a Network Consultant Role.</li>
                <li>Tasked to configure the WAN network connecting the Southeast-Asia to clouds service facility in other countries as well as the LAN network configuration for the respective offices for the Southeast-Asia offices.</li>
              </ul>
              <br>
              <p><b>Final Product:</b></p>
              <ul>
                <li>Research and recommended the appropriate hardware such as routers and switches taking into consideration of cost-effectiveness and scalability.</li>
                <li>Implement the network configuration ensuring hosts from each country are able to communicate with each other.</li>
              </ul>`,
            icon: "iot", iconLabel: "NET",
            relevantFor: ["Network Engineer", "IoT Dev"],
            tags: ["Individual", "Networking"],
            tech: { infra: ["Cisco Packet Tracer"] },
            myRole: ``,
            image: "assets/images/NETY-NetworkDiagram.jpg",
            githubLink: "",
            extraLinks: [
              { label: "Network Diagram", url: "assets/images/NETY-NetworkDiagram.jpg" , caption: `` },
              { label: "Final Report", url: "https://docs.google.com/document/d/1stHQmEXgxLw1ywKAN6MY1KwZ78SEJ0ew/edit?rtpof=true&sd=true&tab=t.0" , caption: `` },
              { label: "Final Presentation Slides", url: "https://docs.google.com/presentation/d/1vRKWwXiiboQOnms4LhCu-8wOeuCwwrW4/present?slide=id.p1" },
            ],
          },

        ],
      },
      {
        year: "intern",
        projects: [
          {
            type: "AI & Machine Learning",
            id: "TP · INT", term: "INT",
            title: "HelpLah!: AI-Powered Chatbot Optimisation",
            moduleName: "AI & Machine Learning Engineering Intern — DBS Bank",
            moduleCode: "INT",
            desc: "Improved an AI's ability to recognise and interpret error messages from screenshots using ML algorithms and NLP. Reduced processing times by 60%.",
            fullDesc: `<p><b>Main Function:</b> Streamlines the debugging process.</p>

            <p><b>Target Users:</b> Developers in DBS. </p>

            <p><b>Purpose:</b> Solve code errors quickly and efficiently with GenAI. </p>
            
            **Improve the current project's accuracy of detecting the correct error from a screenshot

            <br>
            <br>

            <p>An AI-powered error resolution tool built as a Django web application. Users submit screenshots of error messages, which are processed through OCR and NLP to extract and clean the error text, summarised by an LLM, then matched against internal Confluence documentation via LlamaIndex before a second LLM generates a resolution. Solutions and user feedback are stored in SQLite. The project was inherited from a previous team and improved end-to-end in accuracy and performance. </p>
            
            
            `
            
            ,
            icon: "ai", iconLabel: "AI",
            relevantFor: ["AI / ML", "Back-End Dev"],
            tags: ["Pair", "NLP", "ML"],
            tech: { languages: ["Python"], frameworks: ["Django", "LlamaIndex"], databases: ["SQLite"], apis: ["LLMs", "OCR"] },
            myRole: `<ul>
              <li>Took over the system from the original development team alongside one other intern, conducting a full audit of the existing architecture to understand and document the end-to-end pipeline.</li>
              <li>Led NLP preprocessing improvements, reducing noise in OCR-extracted text and handling out-of-vocabulary tokens to improve input quality for downstream LLM processing.</li>
              <li>Identified training data size as the root cause of excessive processing times (1–3 hours), resolving the issue by right-sizing the dataset from ~400–500 samples down to ~100.</li>
              <li>Evaluated and selected an updated LLM for the solution generation stage, leveraging newer models that were unavailable when the original system was built.</li>
              <li>Validated model accuracy using text similarity scoring on a held-out test set from an 80/20 train-test split.</li>
            </ul>`,
            image: "assets/images/DBS-HelpLah!.png",
            githubLink: "",
            extraLinks: [
              { label: "Final Report", url: "https://docs.google.com/document/d/1EoZUTf6ecQZPY7h-9GsXRNhs-2nEhyp8yQKYQGh_BM0/edit?usp=sharing" , caption: `` },
              { label: "Final Presentation", url: "https://drive.google.com/file/d/1n6cljT819m-5LPcixtoSVzQNhPY8FXrn/view?usp=sharing" },
              // { label: "Final Video Demo", url: "assets/videos/DBS-FinalVideoDemo.mp4" , caption: `` },
              { label: "More Details", url: "https://sites.google.com/view/gwbl-triona-portfolio" },

            ],
          },
        ],
      },
      {
        year: "y2",
        projects: [
          {
            type: "Mobile & Design",
            id: "TP · Y2 · S1", term: "Sem 1",
            title: "Readium: Book Review Mobile App",
            moduleName: "Mobile App Development",
            moduleCode: "MBAP",
            desc: "Develop a working mobile application using the Flutter framework.",
            fullDesc: `
              <ul>
                <li>The purpose of this project is to understand and apply the knowledge of mobile application development.</li>
                <li>The project consists of three parts and involves developing a working mobile application using the Flutter framework:</li>
                <ul>
                  <li>Part 1 is to produce a proposal for your mobile application and develop a high-fidelity prototype.</li>
                  <li>Part 2 is to develop a self-contained basic Flutter application based on the proposed functionalities, navigation and design layout.</li>
                  <li>Part 3 is to personalise and enhance the Flutter application from Part 2 with basic authentication, data persistency and additional features.</li>
                </ul>
              </ul>
              <br>
              <p><b>Final Product:</b></p>
              <ul>
                <li>A completed and functional Book Review application, which follows closely the Hi-Fi design, planned and designed in Adobe XD.</li>
              </ul>`,
            icon: "design", iconLabel: "MOB",
            relevantFor: ["Mobile Dev", "Front-End Dev", "UI/UX"],
            tags: ["Individual"],
            tech: { languages: ["Dart"], frameworks: ["Flutter"], apis: ["Firebase Auth", "Firestore"], infra: ["Android Studio"], tools: ["Adobe XD"] },
            myRole: ``,
            image: "assets/images/MBAP-Readium.jpeg",
            githubLink: "https://github.com/tri-o-na/MBAP-Readium",
            extraLinks: [
              { label: "Adobe XD: Hi-Fidelity Prototype", url: "https://xd.adobe.com/view/035ee033-aea4-4491-9ed2-b0e1db529794-560d/?fullscreen" , caption: `` },
              { label: "ER Diagram", url: "assets/images/MBAP-ER-Diagram.png" , caption: `` },
              { label: "Final Video Demo", url: "https://drive.google.com/file/d/1YipZ-CGC5TTsSAkM62-CLEQst8i2npAx/view?usp=sharing" },

            ],
          },
          {
            type: "Web, Database & OS",
            id: "TP · Y2 · S1", term: "Sem 1",
            title: "Clotho: E-commerce Webapp",
            moduleName: "Full Stack Web Development",
            moduleCode: "FWEB",
            desc: "Develop a dynamic web application using MongoDB, Express, Angular, and Node.js.",
            fullDesc: `<ul>
                <li>This project aims to understand and apply the knowledge of dynamic web application development to develop a web application using Mongo, Express, Angular, and Node.js.</li>
              </ul>
              <br>
              <p><b>Final Product:</b></p>
              <ul>
                <li>A completed and functional Clothing E-commerce Web Application, which follows closely the Hi-Fi design, planned and designed in Adobe XD.</li>
              </ul>`,
            icon: "design", iconLabel: "WEB",
            filters: ["fullstack", "design", "backend"],
            relevantFor: ["Full-Stack Dev", "Front-End Dev", "Web Dev", "UI/UX"],
            tags: ["Individual"],
            tech: { languages: ["JavaScript", "HTML", "CSS"], frameworks: ["Angular", "Node.js"], databases: ["MongoDB"], tools: ["Adobe XD"] },
            myRole: ``,
            image: "assets/images/FWEB-Clotho.jpeg",
            githubLink: "https://github.com/tri-o-na/FWEB-Clotho",
            extraLinks: [
              { label: "Adobe XD: Low-Fidelity Prototype", url: "https://xd.adobe.com/view/06f8f57a-590c-4e6d-a96d-09348457d1eb-53ab/?fullscreen" , caption: `` },
              { label: "Use Case Diagram", url: "assets/images/FWEB-UseCaseDiagram.png" , caption: `` },
              { label: "Mongo DB Data Modelling Diagram / ER Diagram", url: "assets/images/FWEB-ERDiagram.png" , caption: `` },
              { label: "Final Presentation", url: "https://docs.google.com/presentation/d/1M8e8MVAZLlM_g17-M2Oyn_oiZe_57BLy/present?slide=id.p1" , caption: `` },
              { label: "", url: "" , caption: `` },

            ],
          },
          {
            type: "Cloud",
            id: "TP · Y2 · S2", term: "Sem 2",
            title: "Eleganceia: Hotel Reservation Webapp",
            moduleName: "Cloud Application Development",
            moduleCode: "CADV",
            desc: "Develop a cloud-based web application using services from Amazon Web Services (AWS).",
            fullDesc: `<ul>
              <li>The purpose of this project is to understand and apply the knowledge of cloud application development.</li>
              <li>The project consists of three parts and involves developing a cloud-based web application using services from Amazon Web Services (AWS):</li>
              <ul>
                <li>Part 1 is to produce a proposal for your cloud-based web application and develop a high-fidelity prototype.</li>
                <li>Part 2 is to implement at least two microservices that provide HTTP GET, POST, PUT and DELETE functions/API that link(s) to the manipulation of a database with the inclusion of business logic when applicable.</li>
                <li>Part 3 is to develop a cloud-based web application that consumes the microservices created in Part 2. It also involves a Self-Directed Learning (SDL) report and a Quiz.</li>
              </ul>
            </ul>
            <br>
            <p><b>Final Product:</b> A completed and functional Hotel Reservation Web Application, which follows closely the Hi-Fi design, planned and designed in Adobe XD </p>`,
            icon: "cloud", iconLabel: "CLD",
            filters: ["fullstack", "cloud", "design"],
            relevantFor: ["Cloud & DevOps", "Full-Stack Dev", "Web Dev", "UI/UX"],
            tags: ["Individual", "Cloud"],
            tech: { languages: ["JavaScript"], databases: ["AWS DynamoDB", "AWS S3"], apis: ["AWS S3", "AWS API Gateway"], infra: ["AWS"], tools: ["Adobe XD", "Postman"] },
            myRole: ``,
            image: "assets/images/CADV-eleganceia.png",
            githubLink: "https://github.com/tri-o-na/CADV-Eleganceia",
            extraLinks: [
              { label: "Use Case Diagram", url: "assets/images/CADV-UseCaseDiagram.png", 
                caption: `<p>The app targets vacationers and staycationers with guest and registered user roles. Guests have limited access, mainly to sign up or view all hotels. Registered users, who've signed up and logged in, enjoy full site access, including reservations, room views, and favorites.</p>

                <p>The database stores vital data about hotels, rooms, user profiles, favourites, and reservations. It's closely linked to reservation-making since it provides necessary user details, like names and email addresses. The credit payment service focuses solely on payments, letting users choose between credit card and on-site payment during reservations.</p>
                <br>
                <ul>
                  <li><b>Microservice1</b> - User Info: Purple</li>
                  <li><b>Microservice2</b> - Hotels, rooms, reservations: Dark blue</li>
                  <li><b>Microservice3</b> - Favourites: Green</li>
                </ul>` },
              { label: "Microservices Architectural Diagram", url: "assets/images/CADV-ArchitecturalDiagram.png" , caption: `The client is linked to the Amazon S3 storage, the AWS Elastic Load Balancing for security and filtering purposes and the Amazon API Gateway which ensures only selected data can pass through. This then leads to the 3 microservices I have created User Info, Hotels, Rooms & Reservations and Favourites. ` },
              { label: "ER Diagram", url: "assets/images/CADV-ER-Diagram.png" , caption: `` },
              { label: "Adobe XD: Hi-Fidelity Prototype", url: "https://xd.adobe.com/view/b339f52a-432d-4795-bf25-2dc9dbd303a3-e66a/" , caption: `` },
              { label: "Adobe XD: Low-Fidelity Prototype", url: "https://xd.adobe.com/view/3fa75de2-63a5-4e74-b4dd-8599801b498b-6af4/?fullscreen&hints=off" , caption: `` },
              { label: "Final Video Demo", url: "https://drive.google.com/file/d/1rCEnPi4mo4hEebJD5iXz1UBXXSEvMVLz/view?usp=sharing" },

            ],
          },
          {
            type: "Networks & IoT",
            id: "TP · Y2 · S2", term: "Sem 2",
            title: "Pool Water TPC Sensor",
            moduleName: "IoT Application Development",
            moduleCode: "ITAD",
            desc: "Propose, design, build and test a smart IoT solution for a real-life problem.",
            fullDesc: `
            <ul>
              <li>The purpose of this project is to understand and apply the knowledge of Internet of Things (IoT).</li>
              <li>You are to propose, design, build and test a smart IoT solution for a real-life problem.</li>
              <li>There is no restriction to the nature of the IoT solution. It can be of any business domain.</li>
              <li>You are to be as creative as you can, but do be realistic and ensure that you can complete the IoT solution within the specified timeframe.</li>
              <li>As a minimum requirement, your IoT solution must apply the following knowledge that you have learnt:</li>
              <ul>
                <li>Setup of IoT Thing</li>
                <li>Storing of data into DynamoDB</li>
                <li>Usage of Simple Notification Service</li>
                <li>Usage of Lambda functions</li>
              </ul>
            </ul>
            <br>
            <p><b>Final Product:</b></p>
            <ul>
              <li>A sensor to detect pool water's temperature, pH and chlorine levels which can be set by the owner or user via a mobile device or tablet.</li>
              <li>Alerts will also be sent to the owner if the pool's quality is not up to standard (when the levels are too low or too high) which may harm the swimmer when swimming.</li>
            </ul>`,
            icon: "iot", iconLabel: "IOT",
            relevantFor: ["IoT Dev", "Cloud & DevOps"],
            tags: ["Individual", "IoT", "Cloud"],
            tech: { languages: ["JavaScript"], databases: ["AWS DynamoDB"], apis: ["AWS Lambda", "AWS SNS"], infra: ["AWS"] },
            myRole: ``,
            image: "assets/images/ITAD-ArchitecturalDiagram.png",
            githubLink: "",
            extraLinks: [
              { label: "Architectural Diagram", url: "assets/images/ITAD-ArchitecturalDiagram.png" , caption: `` },
              { label: "Final Presentation", url: "https://drive.google.com/file/d/1tsIcPcAFSe5aJ21M9jlCBO0FNQb5GUGQ/view" , caption: `` },

            ],
          },
          {
            type: "Backend Dev & DevOps",
            id: "TP · Y2 · S2", term: "Sem 2",
            title: "Dogtopia: Dog Review Web Application",
            moduleName: "DevOps (Development Operations)",
            moduleCode: "DVOPS",
            desc: "Apply DevOps principles and tooling across the full software development lifecycle.",
            fullDesc: `
            <ul>
              <li><b>Part 1:</b></li>
              <ul>
                <li>Each group (this project had a group of 2) is tasked to create a web application utilizing standard continuous integration and delivery techniques such as Version Control using Source Code Management tools to create a web application that meets the project specification.</li>
                <li>Project Contribution was assessed individually. Each member was to generate a report to affirm their web application and understanding of Version Control.</li>
              </ul>
              <li><b>Part 2:</b></li>
              <ul>
                <li>Each group is tasked to construct a DevOps automation pipeline. You will be configuring Continuous Integration and Delivery (CI/CD) and automated testing tools to enhance the web application created in the previous assignment.</li>
                <li>Project Contribution was assessed individually. Each member was to generate a report to affirm their web application and understanding of the DevOps automation pipelines, test automation, and your implemented advanced feature.</li>
              </ul>
            </ul>
            <br>
            <p><b>Final Product:</b> A completed and functional Dog Review Web Application</p>`,
            icon: "backend", iconLabel: "DEV",
            filters: ["fullstack", "backend", "cloud"],
            relevantFor: ["Cloud & DevOps", "Back-End Dev", "UI/UX"],
            tags: ["Pair", "DevOps"],
            tech: { languages: ["Java Programming", "CSS"], infra: ["Eclipse IDE"], tools: ["Jenkins", "Selenium", "Jira", "JUnit", "Adobe XD"] },
            myRole: `<ul>
              <li>Designed the user interface for the entire website, ensuring consistent styling and clear navigation.</li>
              <li>Built the create, read, update, and delete functions for dog reviews, validating each endpoint with JUnit tests to ensure reliability.</li>
              <li>Applied source code management best practices by working with branches, pull requests, and resolving merge conflicts in GitHub.</li>
            </ul>`,
            image: "assets/images/DVOPS-Dogtopia.jpeg",
            githubLink: "https://github.com/tri-o-na/DVOPS-Dogtopia",
            extraLinks: [
              { label: "Adobe XD: Hi-Fidelity Prototype", url: "https://xd.adobe.com/view/a39c56d9-6d58-4598-bf48-a616b9b13b29-f6cf/" , caption: `` },
              { label: "Final Presentation Part 1", url: "https://drive.google.com/file/d/17viQfFaV68SmszEzVbfx3mhyNTVEfl-O/view?usp=sharing" , caption: `` },
              { label: "Final Presentation Part 2", url: "https://drive.google.com/file/d/1u6FpFOLgEhiwAk1dnEJAmSfAHU5IQwpK/view?usp=sharing" , caption: `` },
            ],
          },
          {
            type: "AI & Machine Learning",
            term: "Sem 2",
            title: "RadiantRocks: Diamond Price Prediction Webapp",
            moduleName: "Machine Learning",
            moduleCode: "MLDP",
            desc: "Understand and apply Machine Learning techniques to build a price prediction model.",
            fullDesc: `
            <p><b>Background/Description:</b></p>
            <ul>
              <li>The purpose of this project is to understand and apply the knowledge of Machine Learning.</li>
              <li>In this project, I demonstrated my ability to:</li>
              <ul>
                <li>Implement the processes of machine learning tasks in Python 3.</li>
                <li>Explain and document the processes that you have taken in your machine learning tasks.</li>
                <li>Present the steps that you have taken in your tasks.</li>
              </ul>
            </ul>

            <p><b>Final Product: </b> A completed and functional Diamond Prediction Web Application, which predicts the price of a diamond with the given specifications.</p>`,
            icon: "ai", iconLabel: "ML",
            relevantFor: ["AI / ML", "Data Engineer"],
            tags: ["Individual", "ML"],
            tech: { languages: ["Python", "HTML", "CSS"], frameworks: ["scikit-learn"], tools: ["JupyterLab"] },
            myRole: ``,
            image: "assets/images/MLDP-RadiantRocks.png",
            githubLink: "",
            extraLinks: [
              { label: "Final Presentation", url: "https://drive.google.com/file/d/1Rrycy_LFoy6povwJsu-OhXQ8CTP4mp2H/view" , caption: `` },
              { label: "Diamond Prices Dataset", url: "https://docs.google.com/spreadsheets/d/1a8grd8zz97aQLuFvA2H-BdhSdqUconW24JkZEL2vm18/edit?usp=sharing" , caption: `` },

            ],
          },
        ],
      },
    ],
  },
];

// ── Flatten into PORTFOLIO.projects for all render scripts ──
// Works whether data.js has already declared PORTFOLIO or not.
if (typeof PORTFOLIO === "undefined") {
  var PORTFOLIO = {};
}
PORTFOLIO.projects = PROJECT_DATA.flatMap(schoolGroup =>
  schoolGroup.years.flatMap(yearGroup =>
    yearGroup.projects.map(p => ({
      ...p,
      school: schoolGroup.school,
      year: yearGroup.year,
    }))
  )
);
