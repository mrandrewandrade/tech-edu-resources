window.TECHNOLOGY_COMMONS_LEARNING_GRAPH = {
  "version": 2,
  "title": "Technology Commons Learning Web",
  "subtitle": "Expand a route, follow a quest path, or discover where ideas connect.",
  "storage_key": "technology-commons-learning-web-v1",
  "strands": [
    {
      "id": "circuits",
      "label": "Circuits & Electronics",
      "colour": "#1677a6",
      "soft": "#d9f2ff"
    },
    {
      "id": "programming",
      "label": "Programming & Data",
      "colour": "#6f42c1",
      "soft": "#eee5ff"
    },
    {
      "id": "linux",
      "label": "Linux & Tools",
      "colour": "#4557b8",
      "soft": "#e4e8ff"
    },
    {
      "id": "systems",
      "label": "Computer Systems & Networks",
      "colour": "#087f8c",
      "soft": "#d9f5f2"
    },
    {
      "id": "portfolio",
      "label": "Portfolio & Evidence",
      "colour": "#2d7d52",
      "soft": "#ddf4e6"
    },
    {
      "id": "design-process",
      "label": "Design Process",
      "colour": "#a86700",
      "soft": "#fff0c7"
    },
    {
      "id": "visual-design",
      "label": "Visual Communication",
      "colour": "#b2387a",
      "soft": "#f9e1ee"
    },
    {
      "id": "fabrication",
      "label": "Fabrication",
      "colour": "#b84c22",
      "soft": "#ffe5d8"
    },
    {
      "id": "culture",
      "label": "Culture & Place",
      "colour": "#62751f",
      "soft": "#edf4d2"
    }
  ],
  "nodes": [
    {
      "id": "commons-hub",
      "kind": "hub",
      "title": "Technology Commons",
      "summary": "Begin here, choose a world, and expand only the routes you want to explore.",
      "href": "../index.html",
      "course": null,
      "track": null,
      "strands": [],
      "order": 0
    },
    {
      "id": "course-design-fabrication",
      "kind": "course",
      "title": "General Design & Fabrication",
      "summary": "Choose a strand to see its lessons and connected ideas.",
      "href": "../design-fabrication/index.html",
      "course": "design-fabrication",
      "track": null,
      "strands": [
        "culture",
        "design-process",
        "fabrication",
        "visual-design"
      ],
      "order": 1
    },
    {
      "id": "course-tej",
      "kind": "course",
      "title": "TEJ3/4 Computer Engineering",
      "summary": "Choose a strand to see its lessons and connected ideas.",
      "href": "../tej3-4/index.html",
      "course": "tej",
      "track": null,
      "strands": [
        "circuits",
        "linux",
        "portfolio",
        "programming",
        "systems"
      ],
      "order": 2
    },
    {
      "id": "track-design-fabrication-culture-land",
      "kind": "track",
      "title": "Culture and Land-Based Learning",
      "summary": "Connect design decisions to place, story, seasons, and respectful observation.",
      "href": "../design-fabrication/culture-land-based-learning/index.html",
      "course": "design-fabrication",
      "track": "culture-land",
      "strands": [
        "culture"
      ],
      "order": 1
    },
    {
      "id": "track-design-fabrication-design-process",
      "kind": "track",
      "title": "S.O. N.I.C.E. Design Process",
      "summary": "Understand the situation, spot an opportunity to improve it, then move through needs, ideas, feedback, and revision.",
      "href": "../design-fabrication/design-process/index.html",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process"
      ],
      "order": 2
    },
    {
      "id": "track-design-fabrication-emotions-visual-communication",
      "kind": "track",
      "title": "Emotions and Visual Communication",
      "summary": "Understand what emotions do and use emotional signals deliberately in visual communication.",
      "href": "../design-fabrication/emotions/index.html",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 3
    },
    {
      "id": "track-design-fabrication-logo-design",
      "kind": "track",
      "title": "Logo Design in Photopea",
      "summary": "Learn browser-based graphic design by building a nameplate and logo in five short projects.",
      "href": "../design-fabrication/logo-design/index.html",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 4
    },
    {
      "id": "track-design-fabrication-logo-animation",
      "kind": "track",
      "title": "Logo Animation",
      "summary": "Apply animation foundations in a four-day browser project using the logo students already designed.",
      "href": "../design-fabrication/02-digital-design/05-animation-ui-ux.html",
      "course": "design-fabrication",
      "track": "logo-animation",
      "strands": [
        "visual-design"
      ],
      "order": 5
    },
    {
      "id": "track-design-fabrication-accessible-design",
      "kind": "track",
      "title": "Accessible Design",
      "summary": "Build accessibility checks into graphic design instead of adding them at the end.",
      "href": "../design-fabrication/accessible-design/index.html",
      "course": "design-fabrication",
      "track": "accessible-design",
      "strands": [
        "visual-design"
      ],
      "order": 6
    },
    {
      "id": "track-design-fabrication-fabrication-tools",
      "kind": "track",
      "title": "Laser Cutting and Fabrication Tools",
      "summary": "Use measured drawings, joint design, adhesives, finishing choices, builders, and reusable files to make laser-cut projects.",
      "href": "../design-fabrication/laser-cutting/index.html",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 7
    },
    {
      "id": "track-design-fabrication-phone-holder-project",
      "kind": "track",
      "title": "Making the Phone Holder",
      "summary": "Choose a phone holder, make the CAD, learn the tools, and build it.",
      "href": "../design-fabrication/cad-parametric-modeling/index.html",
      "course": "design-fabrication",
      "track": "phone-holder-project",
      "strands": [
        "fabrication"
      ],
      "order": 8
    },
    {
      "id": "track-design-fabrication-advanced-making",
      "kind": "track",
      "title": "Keychain, Stamps, Then Optional Extensions",
      "summary": "Begin with the basic keychain, build the AA and original stamps, then choose optional Blender, PCSS or faux-enamel extensions.",
      "href": "../design-fabrication/04-3d-printing/index.html",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication"
      ],
      "order": 9
    },
    {
      "id": "track-tej-portfolio",
      "kind": "track",
      "title": "Project Portfolio",
      "summary": "Collect plans, tests, code, measurements, photographs, and reflections.",
      "href": "../tej3-4/portfolio/index.html",
      "course": "tej",
      "track": "portfolio",
      "strands": [
        "portfolio"
      ],
      "order": 4
    },
    {
      "id": "track-tej-circuits-electronics",
      "kind": "track",
      "title": "Circuits and Electronics",
      "summary": "Move from measurement and notation to progressively harder circuit analysis packages.",
      "href": "../tej3-4/electronics-library/index.html",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 5
    },
    {
      "id": "track-tej-computer-systems",
      "kind": "track",
      "title": "Computer Systems",
      "summary": "Connect physical computer parts, storage, displays, USB, peripherals, and safe workstation setup.",
      "href": "../tej3-4/computer-systems/index.html",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 6
    },
    {
      "id": "track-tej-linux-operating-systems",
      "kind": "track",
      "title": "Linux and Operating Systems",
      "summary": "Choose, install, explore, administer, program, and measure a Linux computer in a linear sequence.",
      "href": "../tej3-4/linux-operating-systems/index.html",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 7
    },
    {
      "id": "track-tej-networking",
      "kind": "track",
      "title": "Networking",
      "summary": "Follow data through Wi-Fi, Ethernet, switches, routers, and the Internet, then build and test a patch cable.",
      "href": "../tej3-4/networking/index.html",
      "course": "tej",
      "track": "networking",
      "strands": [
        "systems"
      ],
      "order": 8
    },
    {
      "id": "track-tej-programming-interfacing",
      "kind": "track",
      "title": "Computational Engineering",
      "summary": "Use browser-based or locally installed Python notebooks to calculate, graph, test, debug, and explain engineering evidence.",
      "href": "../tej3-4/computational-engineering/index.html",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 9
    },
    {
      "id": "track-tej-missions-physical-computing",
      "kind": "track",
      "title": "Missions and Physical Computing",
      "summary": "Choose a mission, sign out a complete equipment bin, simulate or verify each stage, then build and document a safe working system.",
      "href": "../tej3-4/capstone/index.html",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 10
    },
    {
      "id": "lesson-design-fabrication-culture-land-based-learning-grandmother-moon-seasons-qmd",
      "kind": "lesson",
      "title": "Grandmother Moon, Seasons, and Turtle's Back",
      "summary": "Read seasonal patterns and use a turtle-shell model to organize observations.",
      "href": "../design-fabrication/culture-land-based-learning/grandmother-moon-seasons.html",
      "source": "design-fabrication/culture-land-based-learning/grandmother-moon-seasons.qmd",
      "course": "design-fabrication",
      "track": "culture-land",
      "strands": [
        "culture"
      ],
      "order": 1,
      "sequence_index": 0
    },
    {
      "id": "lesson-design-fabrication-culture-land-based-learning-land-lettermark-qmd",
      "kind": "lesson",
      "title": "Land Lettermark",
      "summary": "Build a lettermark from a place-based observation and document the design choice.",
      "href": "../design-fabrication/culture-land-based-learning/land-lettermark.html",
      "source": "design-fabrication/culture-land-based-learning/land-lettermark.qmd",
      "course": "design-fabrication",
      "track": "culture-land",
      "strands": [
        "culture"
      ],
      "order": 2,
      "sequence_index": 1
    },
    {
      "id": "lesson-design-fabrication-design-process-situation-qmd",
      "kind": "lesson",
      "title": "Understand the Situation & Opportunity",
      "summary": "Separate facts, assumptions, and interpretations, then identify an opportunity to improve the situation.",
      "href": "../design-fabrication/design-process/situation.html",
      "source": "design-fabrication/design-process/situation.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process",
        "portfolio"
      ],
      "order": 1,
      "sequence_index": 2
    },
    {
      "id": "lesson-design-fabrication-design-process-user-needs-qmd",
      "kind": "lesson",
      "title": "Record User Needs",
      "summary": "Observe and record what people actually need in the setting.",
      "href": "../design-fabrication/design-process/user-needs.html",
      "source": "design-fabrication/design-process/user-needs.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process"
      ],
      "order": 2,
      "sequence_index": 3
    },
    {
      "id": "lesson-design-fabrication-design-process-necessities-nice-to-haves-qmd",
      "kind": "lesson",
      "title": "Necessities and Nice-to-Haves",
      "summary": "Separate non-negotiable constraints from preferences.",
      "href": "../design-fabrication/design-process/necessities-nice-to-haves.html",
      "source": "design-fabrication/design-process/necessities-nice-to-haves.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process"
      ],
      "order": 3,
      "sequence_index": 4
    },
    {
      "id": "lesson-design-fabrication-design-process-rank-priorities-qmd",
      "kind": "lesson",
      "title": "Rank Priorities",
      "summary": "Rank preferences so the most valuable improvements stay visible.",
      "href": "../design-fabrication/design-process/rank-priorities.html",
      "source": "design-fabrication/design-process/rank-priorities.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process"
      ],
      "order": 4,
      "sequence_index": 5
    },
    {
      "id": "lesson-design-fabrication-design-process-investigate-inquire-qmd",
      "kind": "lesson",
      "title": "Investigate and Inquire",
      "summary": "Research, observe, measure, collect precedents, and generate several ideas.",
      "href": "../design-fabrication/design-process/investigate-inquire.html",
      "source": "design-fabrication/design-process/investigate-inquire.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process",
        "portfolio"
      ],
      "order": 5,
      "sequence_index": 6
    },
    {
      "id": "lesson-design-fabrication-design-process-create-communicate-qmd",
      "kind": "lesson",
      "title": "Create and Communicate",
      "summary": "Develop an idea, make the proposal understandable, pitch it, and collect feedback.",
      "href": "../design-fabrication/design-process/create-communicate.html",
      "source": "design-fabrication/design-process/create-communicate.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process"
      ],
      "order": 6,
      "sequence_index": 7
    },
    {
      "id": "lesson-design-fabrication-design-process-evaluate-repeat-qmd",
      "kind": "lesson",
      "title": "Evaluate and Repeat",
      "summary": "Score ideas against necessities and priorities, then revise the strongest option.",
      "href": "../design-fabrication/design-process/evaluate-repeat.html",
      "source": "design-fabrication/design-process/evaluate-repeat.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process",
        "portfolio"
      ],
      "order": 7,
      "sequence_index": 8
    },
    {
      "id": "lesson-design-fabrication-emotions-fear-anxiety-qmd",
      "kind": "lesson",
      "title": "Fear and Anxiety",
      "summary": "Notice danger, uncertainty, preparation, and the urge to escape, avoid, or freeze.",
      "href": "../design-fabrication/emotions/fear-anxiety.html",
      "source": "design-fabrication/emotions/fear-anxiety.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 1,
      "sequence_index": 9
    },
    {
      "id": "lesson-design-fabrication-emotions-anger-qmd",
      "kind": "lesson",
      "title": "Anger",
      "summary": "Connect anger with blocked goals, unfairness, boundaries, and action.",
      "href": "../design-fabrication/emotions/anger.html",
      "source": "design-fabrication/emotions/anger.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 2,
      "sequence_index": 10
    },
    {
      "id": "lesson-design-fabrication-emotions-disgust-qmd",
      "kind": "lesson",
      "title": "Disgust",
      "summary": "Notice signals of danger, harm, or a conflict with values.",
      "href": "../design-fabrication/emotions/disgust.html",
      "source": "design-fabrication/emotions/disgust.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 3,
      "sequence_index": 11
    },
    {
      "id": "lesson-design-fabrication-emotions-envy-qmd",
      "kind": "lesson",
      "title": "Envy",
      "summary": "Turn comparison and desire into a specific healthy goal.",
      "href": "../design-fabrication/emotions/envy.html",
      "source": "design-fabrication/emotions/envy.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 4,
      "sequence_index": 12
    },
    {
      "id": "lesson-design-fabrication-emotions-jealousy-qmd",
      "kind": "lesson",
      "title": "Jealousy",
      "summary": "Distinguish fear of losing a relationship, role, place, or attention from envy.",
      "href": "../design-fabrication/emotions/jealousy.html",
      "source": "design-fabrication/emotions/jealousy.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 5,
      "sequence_index": 13
    },
    {
      "id": "lesson-design-fabrication-emotions-guilt-qmd",
      "kind": "lesson",
      "title": "Guilt",
      "summary": "Use guilt to notice when behaviour may not match values.",
      "href": "../design-fabrication/emotions/guilt.html",
      "source": "design-fabrication/emotions/guilt.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 6,
      "sequence_index": 14
    },
    {
      "id": "lesson-design-fabrication-emotions-shame-qmd",
      "kind": "lesson",
      "title": "Shame",
      "summary": "Separate a mistaken action from a belief that something is wrong with the whole person.",
      "href": "../design-fabrication/emotions/shame.html",
      "source": "design-fabrication/emotions/shame.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 7,
      "sequence_index": 15
    },
    {
      "id": "lesson-design-fabrication-emotions-happiness-qmd",
      "kind": "lesson",
      "title": "Happiness",
      "summary": "Notice reward, connection, celebration, and momentum.",
      "href": "../design-fabrication/emotions/happiness.html",
      "source": "design-fabrication/emotions/happiness.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 8,
      "sequence_index": 16
    },
    {
      "id": "lesson-design-fabrication-emotions-love-qmd",
      "kind": "lesson",
      "title": "Love",
      "summary": "Connect love with care, belonging, values, boundaries, and support.",
      "href": "../design-fabrication/emotions/love.html",
      "source": "design-fabrication/emotions/love.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 9,
      "sequence_index": 17
    },
    {
      "id": "lesson-design-fabrication-emotions-sadness-qmd",
      "kind": "lesson",
      "title": "Sadness",
      "summary": "Notice loss, meaning, support, and the need to slow down.",
      "href": "../design-fabrication/emotions/sadness.html",
      "source": "design-fabrication/emotions/sadness.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 10,
      "sequence_index": 18
    },
    {
      "id": "lesson-design-fabrication-logo-design-nameplate-text-photopea-qmd",
      "kind": "lesson",
      "title": "Build the Nameplate Text",
      "summary": "Make an 11 by 4 inch file, leave room for a logo, and choose readable type.",
      "href": "../design-fabrication/logo-design/nameplate-text-photopea.html",
      "source": "design-fabrication/logo-design/nameplate-text-photopea.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 1,
      "sequence_index": 19
    },
    {
      "id": "lesson-design-fabrication-logo-design-rough-sketch-to-svg-photopea-qmd",
      "kind": "lesson",
      "title": "Warm-Up: Trace the AA Logo",
      "summary": "Rebuild a simple hand-drawn mark with four clean vector lines.",
      "href": "../design-fabrication/logo-design/rough-sketch-to-svg-photopea.html",
      "source": "design-fabrication/logo-design/rough-sketch-to-svg-photopea.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 2,
      "sequence_index": 20
    },
    {
      "id": "lesson-design-fabrication-logo-design-02b-advanced-multilayer-tracing-photopea-qmd",
      "kind": "lesson",
      "title": "Trace a Multi-Layer Logo",
      "summary": "Trace a landscape sketch as four named vector shapes and export an animation-ready SVG.",
      "href": "../design-fabrication/logo-design/02b-advanced-multilayer-tracing-photopea.html",
      "source": "design-fabrication/logo-design/02b-advanced-multilayer-tracing-photopea.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 3,
      "sequence_index": 21
    },
    {
      "id": "lesson-design-fabrication-logo-design-03-combine-logo-nameplate-qmd",
      "kind": "lesson",
      "title": "Combine Logo and Nameplate",
      "summary": "Combine the ANDRADE logo and nameplate, then export the complete design.",
      "href": "../design-fabrication/logo-design/03-combine-logo-nameplate.html",
      "source": "design-fabrication/logo-design/03-combine-logo-nameplate.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 4,
      "sequence_index": 22
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "kind": "lesson",
      "title": "Design Your Own Name Tag",
      "summary": "Apply the tutorial skills to an original name-and-logo design and defend the choices.",
      "href": "../design-fabrication/03-laser-cutting/01-name-logo.html",
      "source": "design-fabrication/03-laser-cutting/01-name-logo.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 5,
      "sequence_index": 23
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-animate-your-logo-qmd",
      "kind": "lesson",
      "title": "Bring Your Brand to Life: Animate Your Logo",
      "summary": "Create a 5–8 second animated logo intro with intentional changes, a complete sequence, feedback, and improvement.",
      "href": "../design-fabrication/02-digital-design/animate-your-logo.html",
      "source": "design-fabrication/02-digital-design/animate-your-logo.qmd",
      "course": "design-fabrication",
      "track": "logo-animation",
      "strands": [
        "visual-design"
      ],
      "order": 1,
      "sequence_index": 24
    },
    {
      "id": "lesson-design-fabrication-accessible-design-access-and-alt-text-qmd",
      "kind": "lesson",
      "title": "Access and Alt Text",
      "summary": "Describe the instructional purpose of an image and identify barriers to access.",
      "href": "../design-fabrication/accessible-design/access-and-alt-text.html",
      "source": "design-fabrication/accessible-design/access-and-alt-text.qmd",
      "course": "design-fabrication",
      "track": "accessible-design",
      "strands": [
        "visual-design"
      ],
      "order": 1,
      "sequence_index": 25
    },
    {
      "id": "lesson-design-fabrication-accessible-design-fonts-and-text-effects-qmd",
      "kind": "lesson",
      "title": "Fonts and Text Effects",
      "summary": "Compare typefaces and test backgrounds, outlines, shadows, and decorative effects.",
      "href": "../design-fabrication/accessible-design/fonts-and-text-effects.html",
      "source": "design-fabrication/accessible-design/fonts-and-text-effects.qmd",
      "course": "design-fabrication",
      "track": "accessible-design",
      "strands": [
        "visual-design"
      ],
      "order": 2,
      "sequence_index": 26
    },
    {
      "id": "lesson-design-fabrication-accessible-design-understanding-colour-qmd",
      "kind": "lesson",
      "title": "Understanding Colour",
      "summary": "Use hue, saturation, value, opacity, and colour models deliberately.",
      "href": "../design-fabrication/accessible-design/understanding-colour.html",
      "source": "design-fabrication/accessible-design/understanding-colour.qmd",
      "course": "design-fabrication",
      "track": "accessible-design",
      "strands": [
        "visual-design"
      ],
      "order": 3,
      "sequence_index": 27
    },
    {
      "id": "lesson-design-fabrication-accessible-design-contrast-and-output-qmd",
      "kind": "lesson",
      "title": "Contrast and Output",
      "summary": "Check contrast, real size, file type, and final screen, print, or fabrication output.",
      "href": "../design-fabrication/accessible-design/contrast-and-output.html",
      "source": "design-fabrication/accessible-design/contrast-and-output.qmd",
      "course": "design-fabrication",
      "track": "accessible-design",
      "strands": [
        "visual-design",
        "design-process"
      ],
      "order": 4,
      "sequence_index": 28
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-02-make-it-stand-qmd",
      "kind": "lesson",
      "title": "Make It Stand",
      "summary": "Compare ways to support a flat design as a stable object.",
      "href": "../design-fabrication/03-laser-cutting/02-make-it-stand.html",
      "source": "design-fabrication/03-laser-cutting/02-make-it-stand.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "design-process"
      ],
      "order": 1,
      "sequence_index": 29
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "kind": "lesson",
      "title": "Measure and Place",
      "summary": "Measure a real object and place openings and supports from evidence.",
      "href": "../design-fabrication/03-laser-cutting/03-measure-place.html",
      "source": "design-fabrication/03-laser-cutting/03-measure-place.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 2,
      "sequence_index": 30
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "kind": "lesson",
      "title": "Material Fit and Calibration",
      "summary": "Test material thickness, kerf, and fit before cutting a full project.",
      "href": "../design-fabrication/03-laser-cutting/04-material-fit-calibration.html",
      "source": "design-fabrication/03-laser-cutting/04-material-fit-calibration.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 3,
      "sequence_index": 31
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "kind": "lesson",
      "title": "Assemblies and Hybrid Fabrication",
      "summary": "Combine cut parts, fasteners, and other processes into an assembly.",
      "href": "../design-fabrication/03-laser-cutting/05-assemblies-hybrid-fabrication.html",
      "source": "design-fabrication/03-laser-cutting/05-assemblies-hybrid-fabrication.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 4,
      "sequence_index": 32
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-assembly-adhesives-finishing-qmd",
      "kind": "lesson",
      "title": "Laser-Cut Assembly, Adhesives & Finishing",
      "summary": "Select joints, adhesives, cleanup tools, sanding, stain, and surface details as connected design decisions.",
      "href": "../design-fabrication/03-laser-cutting/assembly-adhesives-finishing.html",
      "source": "design-fabrication/03-laser-cutting/assembly-adhesives-finishing.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 5,
      "sequence_index": 33
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "kind": "lesson",
      "title": "Wall and Bench Tool Module",
      "summary": "Design a visible, labelled, stable holder for a wall or workbench.",
      "href": "../design-fabrication/03-laser-cutting/07-wall-bench-module.html",
      "source": "design-fabrication/03-laser-cutting/07-wall-bench-module.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "design-process"
      ],
      "order": 6,
      "sequence_index": 34
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-08-capstone-qmd",
      "kind": "lesson",
      "title": "Design and Fabrication Capstone",
      "summary": "Plan, prototype, test, and document an original fabricated solution.",
      "href": "../design-fabrication/03-laser-cutting/08-capstone.html",
      "source": "design-fabrication/03-laser-cutting/08-capstone.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "portfolio",
        "design-process"
      ],
      "order": 7,
      "sequence_index": 35
    },
    {
      "id": "lesson-design-fabrication-cad-parametric-modeling-phone-holder-design-qmd",
      "kind": "lesson",
      "title": "Choose Your Phone Holder",
      "summary": "Choose the simple Level 3 holder or create a Level 4 design.",
      "href": "../design-fabrication/cad-parametric-modeling/phone-holder-design.html",
      "source": "design-fabrication/cad-parametric-modeling/phone-holder-design.qmd",
      "course": "design-fabrication",
      "track": "phone-holder-project",
      "strands": [
        "fabrication"
      ],
      "order": 1,
      "sequence_index": 36
    },
    {
      "id": "lesson-design-fabrication-cad-parametric-modeling-introduction-to-cad-qmd",
      "kind": "lesson",
      "title": "CAD You Need",
      "summary": "Sketch, size, extrude, assemble, and draw the parts.",
      "href": "../design-fabrication/cad-parametric-modeling/introduction-to-cad.html",
      "source": "design-fabrication/cad-parametric-modeling/introduction-to-cad.qmd",
      "course": "design-fabrication",
      "track": "phone-holder-project",
      "strands": [
        "fabrication"
      ],
      "order": 2,
      "sequence_index": 37
    },
    {
      "id": "lesson-design-fabrication-hand-tools-tools-machines-qmd",
      "kind": "lesson",
      "title": "Tools and Machines",
      "summary": "See what each possible tool does in this project.",
      "href": "../design-fabrication/hand-tools/tools-machines.html",
      "source": "design-fabrication/hand-tools/tools-machines.qmd",
      "course": "design-fabrication",
      "track": "phone-holder-project",
      "strands": [
        "fabrication"
      ],
      "order": 3,
      "sequence_index": 38
    },
    {
      "id": "lesson-design-fabrication-hand-tools-phone-holder-qmd",
      "kind": "lesson",
      "title": "Build Steps",
      "summary": "Lay out, cut, drill, notch, sand, fit, and finish the holder.",
      "href": "../design-fabrication/hand-tools/phone-holder.html",
      "source": "design-fabrication/hand-tools/phone-holder.qmd",
      "course": "design-fabrication",
      "track": "phone-holder-project",
      "strands": [
        "fabrication"
      ],
      "order": 4,
      "sequence_index": 39
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "kind": "lesson",
      "title": "Mission 1: Basic Keychain + CAD Foundations",
      "summary": "Learn the workplane, primitives, alignment, grouping, a through-hole and export before beginning the stamp project.",
      "href": "../design-fabrication/04-3d-printing/01-additive-cad.html",
      "source": "design-fabrication/04-3d-printing/01-additive-cad.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication"
      ],
      "order": 1,
      "sequence_index": 40
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-logo-stamp-mission-qmd",
      "kind": "lesson",
      "title": "Mission 2: AA Stamp → Your Stamp",
      "summary": "Build and test the supplied AA arrow stamp, then repeat the workflow with an original logo.",
      "href": "../design-fabrication/04-3d-printing/logo-stamp-mission.html",
      "source": "design-fabrication/04-3d-printing/logo-stamp-mission.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication",
        "design-process",
        "visual-design"
      ],
      "order": 2,
      "sequence_index": 41
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-tinkercad-logo-stamp-qmd",
      "kind": "lesson",
      "title": "Tinkercad Stamp Pathway",
      "summary": "Build the AA arrow first, then import, mirror, align, group, export, and test an original stamp.",
      "href": "../design-fabrication/04-3d-printing/tinkercad-logo-stamp.html",
      "source": "design-fabrication/04-3d-printing/tinkercad-logo-stamp.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication",
        "visual-design"
      ],
      "order": 3,
      "sequence_index": 42
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-onshape-logo-stamp-qmd",
      "kind": "lesson",
      "title": "Onshape Stamp Pathway",
      "summary": "Build the same required AA-to-original sequence with variables, constrained sketches, and named features.",
      "href": "../design-fabrication/04-3d-printing/onshape-logo-stamp.html",
      "source": "design-fabrication/04-3d-printing/onshape-logo-stamp.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication",
        "design-process",
        "visual-design"
      ],
      "order": 4,
      "sequence_index": 43
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-blender-stamp-handle-qmd",
      "kind": "lesson",
      "title": "Bonus: Blender Custom Stamp Handle",
      "summary": "After both required stamps pass, preserve the tested stamp face and add an ergonomic or sculptural mesh handle.",
      "href": "../design-fabrication/04-3d-printing/blender-stamp-handle.html",
      "source": "design-fabrication/04-3d-printing/blender-stamp-handle.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication",
        "design-process"
      ],
      "order": 5,
      "sequence_index": 44
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-tinkercad-faux-enamel-logo-qmd",
      "kind": "lesson",
      "title": "Bonus: Tinkercad Faux-Enamel Badge",
      "summary": "Optionally reuse the successful original stamp logo as enclosed colour cavities.",
      "href": "../design-fabrication/04-3d-printing/tinkercad-faux-enamel-logo.html",
      "source": "design-fabrication/04-3d-printing/tinkercad-faux-enamel-logo.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication",
        "visual-design"
      ],
      "order": 6,
      "sequence_index": 45
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-faux-enamel-pin-jewellery-qmd",
      "kind": "lesson",
      "title": "Bonus: Onshape Faux-Enamel Jewellery",
      "summary": "Optionally develop the fillable jewellery design as an editable parametric Onshape model.",
      "href": "../design-fabrication/04-3d-printing/faux-enamel-pin-jewellery.html",
      "source": "design-fabrication/04-3d-printing/faux-enamel-pin-jewellery.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication",
        "portfolio",
        "design-process"
      ],
      "order": 7,
      "sequence_index": 46
    },
    {
      "id": "lesson-tej3-4-portfolio-index-qmd",
      "kind": "lesson",
      "title": "Build a Technical Portfolio",
      "summary": "Document an engineering problem, evidence, revisions, and conclusions in a private or teacher-approved format.",
      "href": "../tej3-4/portfolio/index.html",
      "source": "tej3-4/portfolio/index.qmd",
      "course": "tej",
      "track": "portfolio",
      "strands": [
        "portfolio"
      ],
      "order": 1,
      "sequence_index": 47
    },
    {
      "id": "lesson-tej3-4-electronics-library-components-schematic-basics-qmd",
      "kind": "lesson",
      "title": "Component Foundations: Circuits and Schematics",
      "summary": "Start from zero with circuit roles, schematic symbols, wires, nodes, junctions, ground, and one complete current path.",
      "href": "../tej3-4/electronics-library/components/schematic-basics.html",
      "source": "tej3-4/electronics-library/components/schematic-basics.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 1,
      "sequence_index": 48
    },
    {
      "id": "lesson-tej3-4-electronics-library-components-resistors-qmd",
      "kind": "lesson",
      "title": "Component Foundations: Resistors",
      "summary": "Distinguish resistance from a resistor and use value, tolerance, power, Ohm's law, and current limiting.",
      "href": "../tej3-4/electronics-library/components/resistors.html",
      "source": "tej3-4/electronics-library/components/resistors.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 2,
      "sequence_index": 49
    },
    {
      "id": "lesson-tej3-4-electronics-library-components-capacitors-qmd",
      "kind": "lesson",
      "title": "Capacitors 1: Capacitors from Zero",
      "summary": "Learn capacitor structure, symbols, units, polarity, voltage rating, stored charge, and energy.",
      "href": "../tej3-4/electronics-library/components/capacitors.html",
      "source": "tej3-4/electronics-library/components/capacitors.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 3,
      "sequence_index": 50
    },
    {
      "id": "lesson-tej3-4-electronics-library-components-rc-charge-discharge-qmd",
      "kind": "lesson",
      "title": "Capacitors 2: RC Charging and Discharging",
      "summary": "Predict starting conditions, steady state, charging curves, and discharging curves.",
      "href": "../tej3-4/electronics-library/components/rc-charge-discharge.html",
      "source": "tej3-4/electronics-library/components/rc-charge-discharge.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 4,
      "sequence_index": 51
    },
    {
      "id": "lesson-tej3-4-electronics-library-components-rc-time-constant-design-qmd",
      "kind": "lesson",
      "title": "Capacitors 3: RC Time Constants and Design",
      "summary": "Calculate a time constant, solve for a part value, select a standard part, and verify the actual result.",
      "href": "../tej3-4/electronics-library/components/rc-time-constant-design.html",
      "source": "tej3-4/electronics-library/components/rc-time-constant-design.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 5,
      "sequence_index": 52
    },
    {
      "id": "lesson-tej3-4-electronics-library-components-diodes-leds-qmd",
      "kind": "lesson",
      "title": "Component Foundations: Diodes and LEDs",
      "summary": "Learn diode direction, polarity, forward voltage, reverse blocking, LED current limiting, and diode-mode testing.",
      "href": "../tej3-4/electronics-library/components/diodes-leds.html",
      "source": "tej3-4/electronics-library/components/diodes-leds.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 6,
      "sequence_index": 53
    },
    {
      "id": "lesson-tej3-4-electronics-library-components-transistors-qmd",
      "kind": "lesson",
      "title": "Component Foundations: Transistors",
      "summary": "Introduce NPN and PNP transistor terminals, switching, ratings, pinout verification, and controlled load current.",
      "href": "../tej3-4/electronics-library/components/transistors.html",
      "source": "tej3-4/electronics-library/components/transistors.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 7,
      "sequence_index": 54
    },
    {
      "id": "lesson-tej3-4-electronics-library-components-op-amps-qmd",
      "kind": "lesson",
      "title": "Component Foundations: Operational Amplifiers",
      "summary": "Explain differential inputs, supply rails, negative feedback, voltage followers, real limits, and the optional XL741.",
      "href": "../tej3-4/electronics-library/components/op-amps.html",
      "source": "tej3-4/electronics-library/components/op-amps.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 8,
      "sequence_index": 55
    },
    {
      "id": "lesson-tej3-4-circuits-parallel-circuits-qmd",
      "kind": "lesson",
      "title": "Package 1: Basic Electricity and Parallel Circuits",
      "summary": "Connect basic electrical quantities, components, measurement, computer loads, and parallel-circuit calculations.",
      "href": "../tej3-4/circuits/parallel-circuits.html",
      "source": "tej3-4/circuits/parallel-circuits.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 9,
      "sequence_index": 56
    },
    {
      "id": "lesson-tej3-4-circuits-series-circuits-qmd",
      "kind": "lesson",
      "title": "Package 2: Parallel Review and Series Circuits",
      "summary": "Review one parallel calculation, then calculate current, voltage drops, resistance, and power in one-path circuits.",
      "href": "../tej3-4/circuits/series-circuits.html",
      "source": "tej3-4/circuits/series-circuits.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 10,
      "sequence_index": 57
    },
    {
      "id": "lesson-tej3-4-circuits-series-parallel-circuits-qmd",
      "kind": "lesson",
      "title": "Series-Parallel Combination Circuits, Part A",
      "summary": "Assignment 1.4: reduce mixed networks in stages and verify currents and voltages.",
      "href": "../tej3-4/circuits/series-parallel-circuits.html",
      "source": "tej3-4/circuits/series-parallel-circuits.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 11,
      "sequence_index": 58
    },
    {
      "id": "lesson-tej3-4-circuits-kirchhoffs-laws-qmd",
      "kind": "lesson",
      "title": "Kirchhoff's Laws",
      "summary": "Write current and voltage equations for circuits that cannot be reduced directly.",
      "href": "../tej3-4/circuits/kirchhoffs-laws.html",
      "source": "tej3-4/circuits/kirchhoffs-laws.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 12,
      "sequence_index": 59
    },
    {
      "id": "lesson-tej3-4-circuits-linear-algebra-circuits-qmd",
      "kind": "lesson",
      "title": "Linear Algebra for Circuits",
      "summary": "Solve simultaneous circuit equations by substitution, elimination, and matrices.",
      "href": "../tej3-4/circuits/linear-algebra-circuits.html",
      "source": "tej3-4/circuits/linear-algebra-circuits.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 13,
      "sequence_index": 60
    },
    {
      "id": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "kind": "lesson",
      "title": "Build and Measure Circuits in Tinkercad",
      "summary": "Build a low-voltage circuit, run the simulation, measure it, and compare the evidence with a calculation.",
      "href": "../tej3-4/circuits/tinkercad-circuits.html",
      "source": "tej3-4/circuits/tinkercad-circuits.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 14,
      "sequence_index": 61
    },
    {
      "id": "lesson-tej3-4-computer-systems-safe-opening-and-parts-index-qmd",
      "kind": "lesson",
      "title": "Open a Computer Safely and Identify the Parts",
      "summary": "Use power and static precautions, identify the main internal parts, and compare HDD, SATA SSD, and M.2 storage.",
      "href": "../tej3-4/computer-systems/safe-opening-and-parts/index.html",
      "source": "tej3-4/computer-systems/safe-opening-and-parts/index.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 1,
      "sequence_index": 62
    },
    {
      "id": "lesson-tej3-4-computer-systems-usb-and-cable-management-index-qmd",
      "kind": "lesson",
      "title": "USB, Peripherals, and Cable Management",
      "summary": "Recognize USB connector shapes, check USB-C capabilities, connect common peripherals, and route cables cleanly.",
      "href": "../tej3-4/computer-systems/usb-and-cable-management/index.html",
      "source": "tej3-4/computer-systems/usb-and-cable-management/index.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 2,
      "sequence_index": 63
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-choosing-a-distribution-qmd",
      "kind": "lesson",
      "title": "Choosing a Linux Distribution",
      "summary": "Compare distribution families, desktop environments, hardware needs, software, and support.",
      "href": "../tej3-4/linux-operating-systems/choosing-a-distribution.html",
      "source": "tej3-4/linux-operating-systems/choosing-a-distribution.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 1,
      "sequence_index": 64
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-install-linux-mint-qmd",
      "kind": "lesson",
      "title": "Install Linux Mint",
      "summary": "Prepare installation media, protect data, install Mint, and verify the result.",
      "href": "../tej3-4/linux-operating-systems/install-linux-mint.html",
      "source": "tej3-4/linux-operating-systems/install-linux-mint.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 2,
      "sequence_index": 65
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-explore-linux-qmd",
      "kind": "lesson",
      "title": "Explore Linux",
      "summary": "Complete Computer Detective, explore Bashcrawl, and customize the Linux Mint desktop using separate submission contracts.",
      "href": "../tej3-4/linux-operating-systems/explore-linux.html",
      "source": "tej3-4/linux-operating-systems/explore-linux.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 3,
      "sequence_index": 66
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-know-your-computer-qmd",
      "kind": "lesson",
      "title": "Know Your Linux Computer",
      "summary": "Record hardware, operating-system, storage, and device information.",
      "href": "../tej3-4/linux-operating-systems/know-your-computer.html",
      "source": "tej3-4/linux-operating-systems/know-your-computer.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 4,
      "sequence_index": 67
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-files-terminal-permissions-qmd",
      "kind": "lesson",
      "title": "Files, Terminal, and Permissions",
      "summary": "Navigate paths, inspect files, and use permissions safely.",
      "href": "../tej3-4/linux-operating-systems/files-terminal-permissions.html",
      "source": "tej3-4/linux-operating-systems/files-terminal-permissions.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 5,
      "sequence_index": 68
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-git-version-control-qmd",
      "kind": "lesson",
      "title": "Git Version Control",
      "summary": "Record, inspect, and share changes with a safe Git workflow.",
      "href": "../tej3-4/linux-operating-systems/git-version-control.html",
      "source": "tej3-4/linux-operating-systems/git-version-control.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 6,
      "sequence_index": 69
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-quarto-website-qmd",
      "kind": "lesson",
      "title": "Build a Quarto Website",
      "summary": "Turn Markdown, code, and media into a small technical website.",
      "href": "../tej3-4/linux-operating-systems/quarto-website.html",
      "source": "tej3-4/linux-operating-systems/quarto-website.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 7,
      "sequence_index": 70
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-publish-github-pages-qmd",
      "kind": "lesson",
      "title": "Publish with GitHub Pages",
      "summary": "Publish a reviewed static site without exposing secrets or private files.",
      "href": "../tej3-4/linux-operating-systems/publish-github-pages.html",
      "source": "tej3-4/linux-operating-systems/publish-github-pages.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 8,
      "sequence_index": 71
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-python-data-logging-qmd",
      "kind": "lesson",
      "title": "Python Measurement Logging",
      "summary": "Write a small Python program that records measurements with units and timestamps.",
      "href": "../tej3-4/linux-operating-systems/python-data-logging.html",
      "source": "tej3-4/linux-operating-systems/python-data-logging.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 9,
      "sequence_index": 72
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-python-analysis-curve-fitting-qmd",
      "kind": "lesson",
      "title": "Python Analysis and Curve Fitting",
      "summary": "Inspect recorded data and fit a simple model.",
      "href": "../tej3-4/linux-operating-systems/python-analysis-curve-fitting.html",
      "source": "tej3-4/linux-operating-systems/python-analysis-curve-fitting.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 10,
      "sequence_index": 73
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-networking-ssh-tmux-qmd",
      "kind": "lesson",
      "title": "Networking, SSH, and tmux",
      "summary": "Diagnose a network connection and manage a remote Linux session safely.",
      "href": "../tej3-4/linux-operating-systems/networking-ssh-tmux.html",
      "source": "tej3-4/linux-operating-systems/networking-ssh-tmux.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 11,
      "sequence_index": 74
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-power-and-raspberry-pi-bridge-qmd",
      "kind": "lesson",
      "title": "Power and Raspberry Pi Bridge",
      "summary": "Connect computer power concepts to a future Raspberry Pi build without inventing a lab.",
      "href": "../tej3-4/linux-operating-systems/power-and-raspberry-pi-bridge.html",
      "source": "tej3-4/linux-operating-systems/power-and-raspberry-pi-bridge.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 12,
      "sequence_index": 75
    },
    {
      "id": "lesson-tej3-4-networking-how-wifi-and-ethernet-connect-index-qmd",
      "kind": "lesson",
      "title": "How Wi-Fi and Ethernet Connect",
      "summary": "Trace data through an access point or cable, a switch, a router, and Internet service.",
      "href": "../tej3-4/networking/how-wifi-and-ethernet-connect/index.html",
      "source": "tej3-4/networking/how-wifi-and-ethernet-connect/index.qmd",
      "course": "tej",
      "track": "networking",
      "strands": [
        "systems"
      ],
      "order": 1,
      "sequence_index": 76
    },
    {
      "id": "lesson-tej3-4-networking-ethernet-cable-categories-index-qmd",
      "kind": "lesson",
      "title": "Ethernet Cable Categories and Speeds",
      "summary": "Compare Cat5e, Cat6, Cat6A, and Cat8 and identify the 8P8C plug commonly called RJ45.",
      "href": "../tej3-4/networking/ethernet-cable-categories/index.html",
      "source": "tej3-4/networking/ethernet-cable-categories/index.qmd",
      "course": "tej",
      "track": "networking",
      "strands": [
        "systems"
      ],
      "order": 2,
      "sequence_index": 77
    },
    {
      "id": "lesson-tej3-4-networking-build-and-test-ethernet-cable-index-qmd",
      "kind": "lesson",
      "title": "Build and Test an Ethernet Cable",
      "summary": "Terminate both ends in T568B order, inspect the crimp, and verify all eight conductors with a tester.",
      "href": "../tej3-4/networking/build-and-test-ethernet-cable/index.html",
      "source": "tej3-4/networking/build-and-test-ethernet-cable/index.qmd",
      "course": "tej",
      "track": "networking",
      "strands": [
        "systems"
      ],
      "order": 3,
      "sequence_index": 78
    },
    {
      "id": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "kind": "lesson",
      "title": "Python Engineering Notebooks with JupyterLite",
      "summary": "Open, run, edit, save, download, and submit engineering notebooks in a browser.",
      "href": "../tej3-4/computational-engineering/jupyterlite.html",
      "source": "tej3-4/computational-engineering/jupyterlite.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 1,
      "sequence_index": 79
    },
    {
      "id": "lesson-tej3-4-computational-engineering-circuit-quest-qmd",
      "kind": "lesson",
      "title": "Circuit Quest: Power the Grid",
      "summary": "Rotate circuit tiles, complete three paths, light lamps, and see how a branch carries power.",
      "href": "../tej3-4/computational-engineering/circuit-quest.html",
      "source": "tej3-4/computational-engineering/circuit-quest.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 2,
      "sequence_index": 80
    },
    {
      "id": "lesson-tej3-4-computational-engineering-python-first-steps-qmd",
      "kind": "lesson",
      "title": "Assignment: Python First Steps",
      "summary": "Start from zero with notebook cells, printing, calculator operations, variables, four basic types, lists, and one small NumPy array.",
      "href": "../tej3-4/computational-engineering/python-first-steps.html",
      "source": "tej3-4/computational-engineering/python-first-steps.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 3,
      "sequence_index": 81
    },
    {
      "id": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "kind": "lesson",
      "title": "Run Python and Jupyter on Your Own Computer",
      "summary": "Choose a Jupyter route for Windows with WSL, macOS, Linux, native Windows, or Google Colab.",
      "href": "../tej3-4/computational-engineering/local-python-jupyter.html",
      "source": "tej3-4/computational-engineering/local-python-jupyter.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 4,
      "sequence_index": 82
    },
    {
      "id": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "kind": "lesson",
      "title": "Assignment: Python and NumPy Foundations",
      "summary": "Continue from Python basics to NumPy arrays, plotting, documentation lookup, and evidence-based debugging before circuit linear algebra.",
      "href": "../tej3-4/computational-engineering/python-numpy-foundations.html",
      "source": "tej3-4/computational-engineering/python-numpy-foundations.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 5,
      "sequence_index": 83
    },
    {
      "id": "lesson-tej3-4-computational-engineering-finding-documentation-and-asking-for-help-qmd",
      "kind": "lesson",
      "title": "Find Documentation and Ask for Programming Help",
      "summary": "Reproduce a problem, search official documentation and Stack Overflow, and ask a complete technical question.",
      "href": "../tej3-4/computational-engineering/finding-documentation-and-asking-for-help.html",
      "source": "tej3-4/computational-engineering/finding-documentation-and-asking-for-help.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 6,
      "sequence_index": 84
    },
    {
      "id": "lesson-tej3-4-computational-engineering-kirchhoff-jupyter-assignment-qmd",
      "kind": "lesson",
      "title": "Assignment: From Two Loops to a Matrix",
      "summary": "Derive two signed KVL equations, arrange them in matrix form, and solve the same system numerically and symbolically.",
      "href": "../tej3-4/computational-engineering/kirchhoff-jupyter-assignment.html",
      "source": "tej3-4/computational-engineering/kirchhoff-jupyter-assignment.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 7,
      "sequence_index": 85
    },
    {
      "id": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "kind": "lesson",
      "title": "Jupyter Electronics Lab",
      "summary": "Complete a simulation-first electronics pathway while components, instruments, or soldered kits are unavailable.",
      "href": "../tej3-4/computational-engineering/jupyter-electronics-lab.html",
      "source": "tej3-4/computational-engineering/jupyter-electronics-lab.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 8,
      "sequence_index": 86
    },
    {
      "id": "lesson-tej3-4-computational-engineering-midterm-circuit-investigation-qmd",
      "kind": "lesson",
      "title": "Life Checkpoint Upgrade: Jupyter + Tinkercad",
      "summary": "Digitize and correct the Life Checkpoint, solve it with NumPy, and verify the same circuit in Tinkercad.",
      "href": "../tej3-4/computational-engineering/midterm-circuit-investigation.html",
      "source": "tej3-4/computational-engineering/midterm-circuit-investigation.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 9,
      "sequence_index": 87
    },
    {
      "id": "lesson-tej3-4-capstone-index-qmd",
      "kind": "lesson",
      "title": "Mission Control",
      "summary": "Choose a route, review prerequisites, and use one common evidence and equipment-return contract.",
      "href": "../tej3-4/capstone/index.html",
      "source": "tej3-4/capstone/index.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 1,
      "sequence_index": 88
    },
    {
      "id": "lesson-tej3-4-capstone-mission-bank-qmd",
      "kind": "lesson",
      "title": "Inventory-Based Mission Bank",
      "summary": "Match available classroom equipment to foundation, Linux, sensor, motion, lighting, sound, and automotive missions.",
      "href": "../tej3-4/capstone/mission-bank.html",
      "source": "tej3-4/capstone/mission-bank.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 2,
      "sequence_index": 89
    },
    {
      "id": "lesson-tej3-4-capstone-mission-packs-qmd",
      "kind": "lesson",
      "title": "Offline Mission Packs",
      "summary": "Download versioned mission packs and install them by USB without Wi-Fi or administrator access.",
      "href": "../tej3-4/capstone/mission-packs.html",
      "source": "tej3-4/capstone/mission-packs.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 3,
      "sequence_index": 90
    },
    {
      "id": "lesson-tej3-4-capstone-mission-briefs-qmd",
      "kind": "lesson",
      "title": "Mission Briefs",
      "summary": "Open concise theory gates and minimum-success instructions for networking, electronics, machines, and automation projects.",
      "href": "../tej3-4/capstone/mission-briefs.html",
      "source": "tej3-4/capstone/mission-briefs.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 4,
      "sequence_index": 91
    },
    {
      "id": "lesson-tej3-4-capstone-projects-git-first-save-qmd",
      "kind": "lesson",
      "title": "Git First Save",
      "summary": "Create a local repository, make one useful commit, and show the recoverable checkpoint in Git history.",
      "href": "../tej3-4/capstone/projects/git-first-save.html",
      "source": "tej3-4/capstone/projects/git-first-save.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits",
        "linux",
        "portfolio"
      ],
      "order": 5,
      "sequence_index": 92
    },
    {
      "id": "lesson-tej3-4-capstone-projects-quarto-course-site-qmd",
      "kind": "lesson",
      "title": "Build Your Course Website",
      "summary": "Open the prepared Quarto starter, choose the core profile, edit the home page, and render a working local site.",
      "href": "../tej3-4/capstone/projects/quarto-course-site.html",
      "source": "tej3-4/capstone/projects/quarto-course-site.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits",
        "linux",
        "portfolio"
      ],
      "order": 6,
      "sequence_index": 93
    },
    {
      "id": "lesson-tej3-4-capstone-projects-beginner-breadboard-pi-led-qmd",
      "kind": "lesson",
      "title": "Beginner Breadboard and Raspberry Pi LED",
      "summary": "Map a breadboard, calculate LED current, power one protected LED from the Pi's fixed 3.3 V rail, and verify the circuit with a meter.",
      "href": "../tej3-4/capstone/projects/beginner-breadboard-pi-led.html",
      "source": "tej3-4/capstone/projects/beginner-breadboard-pi-led.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 7,
      "sequence_index": 94
    },
    {
      "id": "lesson-tej3-4-capstone-platform-offline-usb-kit-qmd",
      "kind": "lesson",
      "title": "BeagleBone Offline USB Start",
      "summary": "Copy and verify the approved USB kit, run the platform without Internet, and preserve local evidence.",
      "href": "../tej3-4/capstone/platform/offline-usb-kit.html",
      "source": "tej3-4/capstone/platform/offline-usb-kit.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 8,
      "sequence_index": 95
    },
    {
      "id": "lesson-tej3-4-capstone-platform-index-qmd",
      "kind": "lesson",
      "title": "Raspberry Pi and BeagleBone Platform Setup",
      "summary": "Prepare an offline Linux controller station and complete the software-first platform sequence.",
      "href": "../tej3-4/capstone/platform/index.html",
      "source": "tej3-4/capstone/platform/index.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 9,
      "sequence_index": 96
    },
    {
      "id": "lesson-tej3-4-capstone-platform-gpio-progression-qmd",
      "kind": "lesson",
      "title": "GPIO Progression",
      "summary": "Move from a simulated signal to an LED, button, state machine, and safely isolated external load.",
      "href": "../tej3-4/capstone/platform/gpio-progression.html",
      "source": "tej3-4/capstone/platform/gpio-progression.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 10,
      "sequence_index": 97
    },
    {
      "id": "lesson-tej3-4-capstone-projects-reaction-timer-qmd",
      "kind": "lesson",
      "title": "Reaction Timer",
      "summary": "Build a playable Python and GPIO reaction game and analyze five measured results.",
      "href": "../tej3-4/capstone/projects/reaction-timer.html",
      "source": "tej3-4/capstone/projects/reaction-timer.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits",
        "programming"
      ],
      "order": 11,
      "sequence_index": 98
    },
    {
      "id": "lesson-tej3-4-capstone-projects-water-sensor-warning-qmd",
      "kind": "lesson",
      "title": "Water Sensor Warning",
      "summary": "Identify a water sensor, verify its output with a multimeter, and create a safe warning output.",
      "href": "../tej3-4/capstone/projects/water-sensor-warning.html",
      "source": "tej3-4/capstone/projects/water-sensor-warning.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 12,
      "sequence_index": 99
    },
    {
      "id": "lesson-tej3-4-capstone-projects-water-pump-controller-qmd",
      "kind": "lesson",
      "title": "Water Pump Controller",
      "summary": "Control a low-voltage pump from a separate fused supply through an approved driver and flyback diode.",
      "href": "../tej3-4/capstone/projects/water-pump-controller.html",
      "source": "tej3-4/capstone/projects/water-pump-controller.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 13,
      "sequence_index": 100
    },
    {
      "id": "lesson-tej3-4-capstone-projects-dc-motor-controller-qmd",
      "kind": "lesson",
      "title": "Low-Voltage DC Motor Controller",
      "summary": "Characterize a classroom low-voltage motor, build one-direction driver control, add PWM, and optionally add safe direction control.",
      "href": "../tej3-4/capstone/projects/dc-motor-controller.html",
      "source": "tej3-4/capstone/projects/dc-motor-controller.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 14,
      "sequence_index": 101
    },
    {
      "id": "lesson-tej3-4-capstone-projects-automatic-night-light-qmd",
      "kind": "lesson",
      "title": "Automatic Night Light",
      "summary": "Use a light sensor and state logic to control an indicator or approved lamp driver.",
      "href": "../tej3-4/capstone/projects/automatic-night-light.html",
      "source": "tej3-4/capstone/projects/automatic-night-light.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 15,
      "sequence_index": 102
    },
    {
      "id": "lesson-tej3-4-capstone-projects-beaglebone-traffic-light-qmd",
      "kind": "lesson",
      "title": "BeagleBone Traffic Light",
      "summary": "Build and program a timed traffic-light state machine.",
      "href": "../tej3-4/capstone/projects/beaglebone-traffic-light.html",
      "source": "tej3-4/capstone/projects/beaglebone-traffic-light.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 16,
      "sequence_index": 103
    },
    {
      "id": "lesson-tej3-4-capstone-projects-linux-alarm-qmd",
      "kind": "lesson",
      "title": "Linux Alarm",
      "summary": "Use Linux and Python to monitor an input and produce a controlled alarm response.",
      "href": "../tej3-4/capstone/projects/linux-alarm.html",
      "source": "tej3-4/capstone/projects/linux-alarm.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 17,
      "sequence_index": 104
    },
    {
      "id": "lesson-tej3-4-capstone-projects-capacitor-sound-demo-qmd",
      "kind": "lesson",
      "title": "Capacitor Sound Demonstration",
      "summary": "Connect stored charge and RC timing to a buzzer or sound demonstration.",
      "href": "../tej3-4/capstone/projects/capacitor-sound-demo.html",
      "source": "tej3-4/capstone/projects/capacitor-sound-demo.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 18,
      "sequence_index": 105
    },
    {
      "id": "lesson-tej3-4-capstone-projects-led-strip-controller-qmd",
      "kind": "lesson",
      "title": "LED Strip Controller",
      "summary": "Verify a classroom LED strip, control one channel through a protected driver, and add PWM colour control.",
      "href": "../tej3-4/capstone/projects/led-strip-controller.html",
      "source": "tej3-4/capstone/projects/led-strip-controller.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits",
        "programming"
      ],
      "order": 19,
      "sequence_index": 106
    },
    {
      "id": "lesson-tej3-4-capstone-projects-automotive-relay-trainer-qmd",
      "kind": "lesson",
      "title": "Automotive Relay Trainer",
      "summary": "Use an automotive relay to separate a low-current control circuit from a fused 12 V load circuit.",
      "href": "../tej3-4/capstone/projects/automotive-relay-trainer.html",
      "source": "tej3-4/capstone/projects/automotive-relay-trainer.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 20,
      "sequence_index": 107
    },
    {
      "id": "lesson-tej3-4-capstone-projects-salvage-machine-detective-qmd",
      "kind": "lesson",
      "title": "Salvage Machine Detective",
      "summary": "Trace an unknown salvaged mechanism while it is unpowered and reconstruct its connectors and functional blocks.",
      "href": "../tej3-4/capstone/projects/salvage-machine-detective.html",
      "source": "tej3-4/capstone/projects/salvage-machine-detective.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 21,
      "sequence_index": 108
    },
    {
      "id": "lesson-tej3-4-capstone-projects-student-choice-project-qmd",
      "kind": "lesson",
      "title": "Student-Choice Mission",
      "summary": "Propose a project using the same approval, safety, evidence, checkout, and return requirements.",
      "href": "../tej3-4/capstone/projects/student-choice-project.html",
      "source": "tej3-4/capstone/projects/student-choice-project.qmd",
      "course": "tej",
      "track": "missions-physical-computing",
      "strands": [
        "circuits"
      ],
      "order": 22,
      "sequence_index": 109
    },
    {
      "id": "lesson-design-fabrication-01-nice-design-process-01-needs-necessities-qmd",
      "kind": "lesson",
      "title": "Needs & Necessities | Define a Technology Design Problem",
      "summary": "Help students define a user need, requirements, restrictions, necessities and nice-to-haves before selecting a technological solution.",
      "href": "../design-fabrication/01-nice-design-process/01-needs-necessities.html",
      "source": "design-fabrication/01-nice-design-process/01-needs-necessities.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process"
      ],
      "order": 8,
      "sequence_index": 111
    },
    {
      "id": "lesson-design-fabrication-01-nice-design-process-02-investigate-inquire-qmd",
      "kind": "lesson",
      "title": "Investigate & Inquire | Research Existing Design Solutions",
      "summary": "A technology education lesson for asking useful questions, comparing existing solutions and making evidence-based design decisions.",
      "href": "../design-fabrication/01-nice-design-process/02-investigate-inquire.html",
      "source": "design-fabrication/01-nice-design-process/02-investigate-inquire.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process",
        "portfolio"
      ],
      "order": 9,
      "sequence_index": 112
    },
    {
      "id": "lesson-design-fabrication-01-nice-design-process-03-create-communicate-qmd",
      "kind": "lesson",
      "title": "Create & Communicate | Minimal Product, Pitch and Feedback",
      "summary": "Generate alternatives, create the simplest pitchable or viable product, pitch the idea clearly, and collect focused feedback.",
      "href": "../design-fabrication/01-nice-design-process/03-create-communicate.html",
      "source": "design-fabrication/01-nice-design-process/03-create-communicate.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process"
      ],
      "order": 10,
      "sequence_index": 113
    },
    {
      "id": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "kind": "lesson",
      "title": "Evaluate, Re-question & Iterate | Synthesize Feedback",
      "summary": "Synthesize feedback and test evidence, reconsider the situation, problem and needs, judge the proposal, and define the next iteration.",
      "href": "../design-fabrication/01-nice-design-process/04-prototype-evaluate-iterate.html",
      "source": "design-fabrication/01-nice-design-process/04-prototype-evaluate-iterate.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process",
        "portfolio",
        "fabrication"
      ],
      "order": 11,
      "sequence_index": 114
    },
    {
      "id": "lesson-design-fabrication-01-nice-design-process-index-qmd",
      "kind": "lesson",
      "title": "S.O. N.I.C.E. Design Process",
      "summary": "Open S.O. N.I.C.E. Design Process and continue this learning route.",
      "href": "../design-fabrication/01-nice-design-process/index.html",
      "source": "design-fabrication/01-nice-design-process/index.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process"
      ],
      "order": 12,
      "sequence_index": 115
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-01-raster-vector-svg-qmd",
      "kind": "lesson",
      "title": "Raster, Vector & SVG | Digital Design Foundations",
      "summary": "Teach pixels, resolution, vector paths, fill, stroke and SVG so students choose appropriate graphics for screens, engraving and digital fabrication.",
      "href": "../design-fabrication/02-digital-design/01-raster-vector-svg.html",
      "source": "design-fabrication/02-digital-design/01-raster-vector-svg.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 6,
      "sequence_index": 116
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-02-vector-geometry-qmd",
      "kind": "lesson",
      "title": "Vector Geometry & Exact Construction | Paths, Nodes and Boolean Operations",
      "summary": "Build precise SVG geometry with shapes, nodes, Boolean operations, alignment, duplication, arrays and exact dimensions.",
      "href": "../design-fabrication/02-digital-design/02-vector-geometry.html",
      "source": "design-fabrication/02-digital-design/02-vector-geometry.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 7,
      "sequence_index": 117
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-03-logos-lettermarks-qmd",
      "kind": "lesson",
      "title": "Logo Design",
      "summary": "Create an original logo or lettermark that can travel from screen graphics into animation and fabrication.",
      "href": "../design-fabrication/02-digital-design/03-logos-lettermarks.html",
      "source": "design-fabrication/02-digital-design/03-logos-lettermarks.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 8,
      "sequence_index": 118
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "kind": "lesson",
      "title": "Layout, Typography & Colour | Visual Hierarchy for Technology Projects",
      "summary": "Teach readable typography, spacing, alignment, hierarchy, contrast and purposeful colour for signs, interfaces, diagrams and fabrication graphics.",
      "href": "../design-fabrication/02-digital-design/04-layout-typography-colour.html",
      "source": "design-fabrication/02-digital-design/04-layout-typography-colour.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 9,
      "sequence_index": 119
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-05-animation-ui-ux-qmd",
      "kind": "lesson",
      "title": "2D Animation with Pencil2D | Frames, Timing & Short Loops",
      "summary": "Create a 2–4 second logo or simple-object animation using frames, keyframes, a timeline, onion skinning, timing and export.",
      "href": "../design-fabrication/02-digital-design/05-animation-ui-ux.html",
      "source": "design-fabrication/02-digital-design/05-animation-ui-ux.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 10,
      "sequence_index": 120
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-06-blender-artistic-3d-qmd",
      "kind": "lesson",
      "title": "Blender for Artistic 3D Design | Mesh, Rendering & Animation",
      "summary": "Use Blender for artistic forms, mesh editing, sculptural geometry, materials, rendering and 3D animation, not as the default fabrication CAD tool.",
      "href": "../design-fabrication/02-digital-design/06-blender-artistic-3d.html",
      "source": "design-fabrication/02-digital-design/06-blender-artistic-3d.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design",
        "fabrication"
      ],
      "order": 11,
      "sequence_index": 121
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-07-website-ui-ux-qmd",
      "kind": "lesson",
      "title": "Small Website & UI/UX Portfolio | Audience, Hierarchy & Publishing",
      "summary": "Plan and publish a small responsive page that reuses student identity, graphics and animation without becoming a full web-programming course.",
      "href": "../design-fabrication/02-digital-design/07-website-ui-ux.html",
      "source": "design-fabrication/02-digital-design/07-website-ui-ux.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design",
        "linux"
      ],
      "order": 12,
      "sequence_index": 122
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-animate-your-logo-teacher-guide-qmd",
      "kind": "lesson",
      "title": "Teacher Guide: Bring Your Brand to Life",
      "summary": "Four-day delivery notes, checkpoints, differentiation, assessment, and verified tool limitations for the TAS logo-animation assignment.",
      "href": "../design-fabrication/02-digital-design/animate-your-logo-teacher-guide.html",
      "source": "design-fabrication/02-digital-design/animate-your-logo-teacher-guide.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 13,
      "sequence_index": 123
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-animation-showcase-project-qmd",
      "kind": "lesson",
      "title": "Animated Project Introduction",
      "summary": "Use the animation skills from your logo gateway mission to introduce a project, process, or challenge.",
      "href": "../design-fabrication/02-digital-design/animation-showcase-project.html",
      "source": "design-fabrication/02-digital-design/animation-showcase-project.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 14,
      "sequence_index": 124
    },
    {
      "id": "lesson-design-fabrication-02-digital-design-index-qmd",
      "kind": "lesson",
      "title": "Digital Design & Communication | Graphics, Animation, Blender & UI/UX",
      "summary": "Reusable lessons for raster and vector graphics, logos, browser-based logo animation, Pencil2D, artistic Blender work and a small website/UI-UX portfolio.",
      "href": "../design-fabrication/02-digital-design/index.html",
      "source": "design-fabrication/02-digital-design/index.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 15,
      "sequence_index": 125
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-holiday-ornament-reindeer-qmd",
      "kind": "lesson",
      "title": "Holiday Ornament / Reindeer | Compact Laser Project",
      "summary": "Design or adapt an original laser-cut ornament while checking licences, simplifying SVGs, controlling scale and distinguishing cut from engrave.",
      "href": "../design-fabrication/03-laser-cutting/holiday-ornament-reindeer.html",
      "source": "design-fabrication/03-laser-cutting/holiday-ornament-reindeer.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "visual-design"
      ],
      "order": 8,
      "sequence_index": 126
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "kind": "lesson",
      "title": "Laser Cutting for Technology Education | SVG, Kerf, Fits & Fabrication",
      "summary": "Laser-cutting projects, lessons, SVG files and design tools.",
      "href": "../design-fabrication/03-laser-cutting/index.html",
      "source": "design-fabrication/03-laser-cutting/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 9,
      "sequence_index": 127
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-resources-active-sequence-slides-qmd",
      "kind": "lesson",
      "title": "First Laser Projects",
      "summary": "Measure · build · test · revise",
      "href": "../design-fabrication/03-laser-cutting/resources/active-sequence-slides.html",
      "source": "design-fabrication/03-laser-cutting/resources/active-sequence-slides.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 10,
      "sequence_index": 128
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-resources-fabrication-planning-worksheet-qmd",
      "kind": "lesson",
      "title": "Fabrication Planning Worksheet",
      "summary": "A reusable print-friendly planning sheet connecting a real need, measured orthographic views, parts, operations, assembly, testing and revision.",
      "href": "../design-fabrication/03-laser-cutting/resources/fabrication-planning-worksheet.html",
      "source": "design-fabrication/03-laser-cutting/resources/fabrication-planning-worksheet.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 11,
      "sequence_index": 129
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "kind": "lesson",
      "title": "First Laser Projects | Classroom Toolkit",
      "summary": "Student templates, exact-size Inkscape component palettes, organizer references, planning sheets and teacher slides for the first laser-fabrication sequence.",
      "href": "../design-fabrication/03-laser-cutting/resources/index.html",
      "source": "design-fabrication/03-laser-cutting/resources/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 12,
      "sequence_index": 130
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-resources-paper-to-inkscape-qmd",
      "kind": "lesson",
      "title": "Paper to Inkscape | Student Workflow",
      "summary": "A concise student workflow for translating measured front, top and side plans into clean, exact, cut-ready Inkscape files.",
      "href": "../design-fabrication/03-laser-cutting/resources/paper-to-inkscape.html",
      "source": "design-fabrication/03-laser-cutting/resources/paper-to-inkscape.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 13,
      "sequence_index": 131
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-resources-pill-bottle-organizer-qmd",
      "kind": "lesson",
      "title": "Pill-Bottle Organizer | Five Reference Assemblies",
      "summary": "Configurable laser-cut pill-bottle organizer references for auto-shop organization, with parts, exploded diagrams, BOMs, measured parameters and honest test status.",
      "href": "../design-fabrication/03-laser-cutting/resources/pill-bottle-organizer.html",
      "source": "design-fabrication/03-laser-cutting/resources/pill-bottle-organizer.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 14,
      "sequence_index": 132
    },
    {
      "id": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "kind": "lesson",
      "title": "Good Idea, Better Product | Reverse-Engineering Design Challenge",
      "summary": "A classroom assignment for studying an existing tool holder or organizer, identifying opportunities, and developing a faster, cheaper, clearer, more ergonomic, or more delightful original solution.",
      "href": "../design-fabrication/03-laser-cutting/resources/reverse-engineer-improve.html",
      "source": "design-fabrication/03-laser-cutting/resources/reverse-engineer-improve.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "portfolio",
        "design-process"
      ],
      "order": 15,
      "sequence_index": 133
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-02-slicing-orientation-qmd",
      "kind": "lesson",
      "title": "STL to 3D Print | Bambu Studio Step-by-Step Guide",
      "summary": "Turn a finished STL into a checked, teacher-approved 3D print by selecting the correct machine setup, orienting the model, slicing, inspecting every layer and exporting the correct print file.",
      "href": "../design-fabrication/04-3d-printing/02-slicing-orientation.html",
      "source": "design-fabrication/04-3d-printing/02-slicing-orientation.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication"
      ],
      "order": 8,
      "sequence_index": 134
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-03-tolerances-functional-parts-qmd",
      "kind": "lesson",
      "title": "3D Printing Tolerances | Fits, Holes, Fasteners and Functional Parts",
      "summary": "Test printed clearance, holes, press fits, fasteners and assemblies before designing brackets, adapters, repair parts and tool holders.",
      "href": "../design-fabrication/04-3d-printing/03-tolerances-functional-parts.html",
      "source": "design-fabrication/04-3d-printing/03-tolerances-functional-parts.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication"
      ],
      "order": 9,
      "sequence_index": 135
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-04-design-challenge-qmd",
      "kind": "lesson",
      "title": "3D Printing Design Challenge | Prototype a Functional Part",
      "summary": "Identify a measured need and design, slice, print, test and revise a functional bracket, adapter, repair part, organizer or assembly component.",
      "href": "../design-fabrication/04-3d-printing/04-design-challenge.html",
      "source": "design-fabrication/04-3d-printing/04-design-challenge.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication",
        "portfolio",
        "design-process"
      ],
      "order": 10,
      "sequence_index": 136
    },
    {
      "id": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "kind": "lesson",
      "title": "3D Modelling + 3D Printing | AA Stamp → Original Stamp",
      "summary": "A progressive 3D-modelling sequence from the keychain to a guided AA arrow stamp and an original stamp, with optional PCSS and faux-enamel bonuses afterward.",
      "href": "../design-fabrication/04-3d-printing/index.html",
      "source": "design-fabrication/04-3d-printing/index.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication"
      ],
      "order": 11,
      "sequence_index": 137
    },
    {
      "id": "lesson-design-fabrication-05-cnc-digital-machining-index-qmd",
      "kind": "lesson",
      "title": "CNC & Digital Machining for Technology Education",
      "summary": "A general technology education reference for CNC routers and mills, CAM, work coordinates, workholding, toolpaths, end mills, pockets, profiles and drilling.",
      "href": "../design-fabrication/05-cnc-digital-machining/index.html",
      "source": "design-fabrication/05-cnc-digital-machining/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 16,
      "sequence_index": 138
    },
    {
      "id": "lesson-design-fabrication-06-textiles-soft-goods-index-qmd",
      "kind": "lesson",
      "title": "Textiles & Soft Goods for Technology Education",
      "summary": "A general design and fabrication reference for sewing, patterns, seam allowance, fasteners, embroidery, heat transfer, wearables and soft goods.",
      "href": "../design-fabrication/06-textiles-soft-goods/index.html",
      "source": "design-fabrication/06-textiles-soft-goods/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 17,
      "sequence_index": 139
    },
    {
      "id": "lesson-design-fabrication-07-other-fabrication-index-qmd",
      "kind": "lesson",
      "title": "Other Fabrication Methods for Technology Education",
      "summary": "A general reference for vinyl cutting, plasma cutting, sheet metal, bending, vacuum forming, molding, casting and composites.",
      "href": "../design-fabrication/07-other-fabrication/index.html",
      "source": "design-fabrication/07-other-fabrication/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 18,
      "sequence_index": 140
    },
    {
      "id": "lesson-design-fabrication-accessible-design-index-qmd",
      "kind": "lesson",
      "title": "Accessible Design",
      "summary": "Make graphics easier to see, read, understand, print, and fabricate.",
      "href": "../design-fabrication/accessible-design/index.html",
      "source": "design-fabrication/accessible-design/index.qmd",
      "course": "design-fabrication",
      "track": "accessible-design",
      "strands": [
        "visual-design"
      ],
      "order": 5,
      "sequence_index": 141
    },
    {
      "id": "lesson-design-fabrication-advanced-making-stamp-faux-enamel-jewellery-qmd",
      "kind": "lesson",
      "title": "Stamp or Faux-Enamel Jewellery",
      "summary": "Optional advanced 3D-printing project links.",
      "href": "../design-fabrication/advanced-making/stamp-faux-enamel-jewellery.html",
      "source": "design-fabrication/advanced-making/stamp-faux-enamel-jewellery.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication"
      ],
      "order": 12,
      "sequence_index": 142
    },
    {
      "id": "lesson-design-fabrication-ai-01-capabilities-limits-qmd",
      "kind": "lesson",
      "title": "What AI Can and Cannot Do | Give It a Limited Job",
      "summary": "Use AI as a bounded assistant while preserving human criteria, verification and responsibility.",
      "href": "../design-fabrication/ai/01-capabilities-limits.html",
      "source": "design-fabrication/ai/01-capabilities-limits.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "design-process"
      ],
      "order": 19,
      "sequence_index": 143
    },
    {
      "id": "lesson-design-fabrication-ai-02-evaluate-output-qmd",
      "kind": "lesson",
      "title": "Critically Evaluate an AI Output | Evidence Before Confidence",
      "summary": "Evaluate AI output for accuracy, feasibility, omissions, bias, accessibility, privacy and design fit.",
      "href": "../design-fabrication/ai/02-evaluate-output.html",
      "source": "design-fabrication/ai/02-evaluate-output.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "portfolio",
        "design-process"
      ],
      "order": 20,
      "sequence_index": 144
    },
    {
      "id": "lesson-design-fabrication-ai-03-verify-sources-qmd",
      "kind": "lesson",
      "title": "Find and Verify the Source | Trace Claims to Evidence",
      "summary": "Replace AI-supplied citations and unsupported claims with current, original and authoritative sources.",
      "href": "../design-fabrication/ai/03-verify-sources.html",
      "source": "design-fabrication/ai/03-verify-sources.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "portfolio"
      ],
      "order": 21,
      "sequence_index": 145
    },
    {
      "id": "lesson-design-fabrication-ai-04-reproducible-workflow-qmd",
      "kind": "lesson",
      "title": "Write a Reproducible AI Prompt and Workflow",
      "summary": "Document inputs, criteria, tool/model, prompt, output, checks and decisions so another person can follow the work.",
      "href": "../design-fabrication/ai/04-reproducible-workflow.html",
      "source": "design-fabrication/ai/04-reproducible-workflow.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "design-process"
      ],
      "order": 22,
      "sequence_index": 146
    },
    {
      "id": "lesson-design-fabrication-ai-05-iterate-purposefully-qmd",
      "kind": "lesson",
      "title": "Iterate with Purpose | Change the Prompt Because of Evidence",
      "summary": "Connect each AI-assisted revision to a discovered problem, new evidence or changed criterion.",
      "href": "../design-fabrication/ai/05-iterate-purposefully.html",
      "source": "design-fabrication/ai/05-iterate-purposefully.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "portfolio",
        "design-process"
      ],
      "order": 23,
      "sequence_index": 147
    },
    {
      "id": "lesson-design-fabrication-ai-06-document-disclose-qmd",
      "kind": "lesson",
      "title": "Document and Disclose AI Use | Show the Student's Decisions",
      "summary": "Create a concise evidence package showing AI's role, meaningful versions, sources, licences and student judgement.",
      "href": "../design-fabrication/ai/06-document-disclose.html",
      "source": "design-fabrication/ai/06-document-disclose.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "portfolio"
      ],
      "order": 24,
      "sequence_index": 148
    },
    {
      "id": "lesson-design-fabrication-ai-07-ai-design-audit-qmd",
      "kind": "lesson",
      "title": "AI Design Audit | Verify a Fabrication Answer",
      "summary": "A practical activity for critiquing, sourcing, measuring, re-prompting and documenting an AI-assisted fabrication decision.",
      "href": "../design-fabrication/ai/07-ai-design-audit.html",
      "source": "design-fabrication/ai/07-ai-design-audit.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "portfolio"
      ],
      "order": 25,
      "sequence_index": 149
    },
    {
      "id": "lesson-design-fabrication-ai-index-qmd",
      "kind": "lesson",
      "title": "AI Literacy & Reproducible Workflows | General Design & Fabrication",
      "summary": "Durable student practices for evaluating, verifying, documenting and disclosing AI-assisted design work.",
      "href": "../design-fabrication/ai/index.html",
      "source": "design-fabrication/ai/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "design-process"
      ],
      "order": 26,
      "sequence_index": 150
    },
    {
      "id": "lesson-design-fabrication-applications-communications-technology-index-qmd",
      "kind": "lesson",
      "title": "Communications Technology Project Ideas",
      "summary": "Communications Technology projects for branded displays, production templates, props, and accessible wayfinding.",
      "href": "../design-fabrication/applications/communications-technology/index.html",
      "source": "design-fabrication/applications/communications-technology/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 27,
      "sequence_index": 151
    },
    {
      "id": "lesson-design-fabrication-applications-computer-technology-index-qmd",
      "kind": "lesson",
      "title": "Computer Technology / Engineering Project Ideas",
      "summary": "Computer Technology projects for PCB fixtures, cable management, electronics enclosures, and test-lead modules.",
      "href": "../design-fabrication/applications/computer-technology/index.html",
      "source": "design-fabrication/applications/computer-technology/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 28,
      "sequence_index": 152
    },
    {
      "id": "lesson-design-fabrication-applications-construction-index-qmd",
      "kind": "lesson",
      "title": "Construction Technology Project Ideas",
      "summary": "Construction projects for layout templates, joinery models, scale details, and portable site modules.",
      "href": "../design-fabrication/applications/construction/index.html",
      "source": "design-fabrication/applications/construction/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 29,
      "sequence_index": 153
    },
    {
      "id": "lesson-design-fabrication-applications-exploring-technologies-index-qmd",
      "kind": "lesson",
      "title": "Exploring Technologies Project Ideas",
      "summary": "Transferable Exploring Technologies projects using organizers, displays, gauges, and portable work modules.",
      "href": "../design-fabrication/applications/exploring-technologies/index.html",
      "source": "design-fabrication/applications/exploring-technologies/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 30,
      "sequence_index": 154
    },
    {
      "id": "lesson-design-fabrication-applications-green-industries-index-qmd",
      "kind": "lesson",
      "title": "Green Industries Project Ideas",
      "summary": "Green Industries projects for plant labels, propagation organizers, field aids, and habitat displays.",
      "href": "../design-fabrication/applications/green-industries/index.html",
      "source": "design-fabrication/applications/green-industries/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 31,
      "sequence_index": 155
    },
    {
      "id": "lesson-design-fabrication-applications-hairstyling-aesthetics-index-qmd",
      "kind": "lesson",
      "title": "Hairstyling & Aesthetics Project Ideas",
      "summary": "Hairstyling and Aesthetics projects for organizers, displays, sectioning aids, and portable work modules.",
      "href": "../design-fabrication/applications/hairstyling-aesthetics/index.html",
      "source": "design-fabrication/applications/hairstyling-aesthetics/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 32,
      "sequence_index": 156
    },
    {
      "id": "lesson-design-fabrication-applications-health-care-index-qmd",
      "kind": "lesson",
      "title": "Health Care Project Ideas",
      "summary": "Health Care projects for non-clinical teaching models, PPE communication, accessibility prototypes, and workflow simulations.",
      "href": "../design-fabrication/applications/health-care/index.html",
      "source": "design-fabrication/applications/health-care/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 33,
      "sequence_index": 157
    },
    {
      "id": "lesson-design-fabrication-applications-hospitality-tourism-index-qmd",
      "kind": "lesson",
      "title": "Hospitality & Tourism Project Ideas",
      "summary": "Hospitality and Tourism projects for menu stands, table markers, service organizers, and visitor-information modules.",
      "href": "../design-fabrication/applications/hospitality-tourism/index.html",
      "source": "design-fabrication/applications/hospitality-tourism/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 34,
      "sequence_index": 158
    },
    {
      "id": "lesson-design-fabrication-applications-index-qmd",
      "kind": "lesson",
      "title": "Design & Fabrication Ideas by Technology Area",
      "summary": "Substantial Ontario Broad-Based Technological Education project ideas for Exploring Technologies, Design, Manufacturing, Construction, Transportation, Computer, Communications, Green Industries, Hairstyling, Hospitality, and Health Care.",
      "href": "../design-fabrication/applications/index.html",
      "source": "design-fabrication/applications/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 35,
      "sequence_index": 159
    },
    {
      "id": "lesson-design-fabrication-applications-manufacturing-index-qmd",
      "kind": "lesson",
      "title": "Manufacturing Technology Project Ideas",
      "summary": "Manufacturing projects for setup gauges, shadow boards, inspection templates, and small production systems.",
      "href": "../design-fabrication/applications/manufacturing/index.html",
      "source": "design-fabrication/applications/manufacturing/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 36,
      "sequence_index": 160
    },
    {
      "id": "lesson-design-fabrication-applications-technological-design-index-qmd",
      "kind": "lesson",
      "title": "Technological Design Project Ideas",
      "summary": "Technological Design projects for ergonomic products, test fixtures, scale displays, and configurable systems.",
      "href": "../design-fabrication/applications/technological-design/index.html",
      "source": "design-fabrication/applications/technological-design/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 37,
      "sequence_index": 161
    },
    {
      "id": "lesson-design-fabrication-applications-transportation-index-qmd",
      "kind": "lesson",
      "title": "Transportation Technology Project Ideas",
      "summary": "Transportation projects for socket organization, service gauges, wiring aids, and component displays.",
      "href": "../design-fabrication/applications/transportation/index.html",
      "source": "design-fabrication/applications/transportation/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 38,
      "sequence_index": 162
    },
    {
      "id": "lesson-design-fabrication-cad-parametric-modeling-index-qmd",
      "kind": "lesson",
      "title": "Making the Phone Holder",
      "summary": "Choose a design, make the CAD, learn the tools, and build the phone holder.",
      "href": "../design-fabrication/cad-parametric-modeling/index.html",
      "source": "design-fabrication/cad-parametric-modeling/index.qmd",
      "course": "design-fabrication",
      "track": "advanced-making",
      "strands": [
        "fabrication"
      ],
      "order": 13,
      "sequence_index": 163
    },
    {
      "id": "lesson-design-fabrication-culture-land-based-learning-index-qmd",
      "kind": "lesson",
      "title": "Culture & Land-Based Learning",
      "summary": "Place, community knowledge, seasonal observation, and respectful design.",
      "href": "../design-fabrication/culture-land-based-learning/index.html",
      "source": "design-fabrication/culture-land-based-learning/index.qmd",
      "course": "design-fabrication",
      "track": "culture-land",
      "strands": [
        "culture"
      ],
      "order": 3,
      "sequence_index": 164
    },
    {
      "id": "lesson-design-fabrication-design-process-index-qmd",
      "kind": "lesson",
      "title": "S.O. N.I.C.E. Design Process",
      "summary": "A visual table of contents for the S.O. N.I.C.E. human-centred design process.",
      "href": "../design-fabrication/design-process/index.html",
      "source": "design-fabrication/design-process/index.qmd",
      "course": "design-fabrication",
      "track": "design-process",
      "strands": [
        "design-process"
      ],
      "order": 13,
      "sequence_index": 165
    },
    {
      "id": "lesson-design-fabrication-emotions-index-qmd",
      "kind": "lesson",
      "title": "What Do Emotions Do?",
      "summary": "A short lesson on how emotions motivate us, communicate with us, and communicate with other people.",
      "href": "../design-fabrication/emotions/index.html",
      "source": "design-fabrication/emotions/index.qmd",
      "course": "design-fabrication",
      "track": "emotions-visual-communication",
      "strands": [
        "visual-design"
      ],
      "order": 11,
      "sequence_index": 166
    },
    {
      "id": "lesson-design-fabrication-hand-tools-index-qmd",
      "kind": "lesson",
      "title": "Phone Holder: Tools and Building",
      "summary": "See the tools, then follow the phone-holder build steps.",
      "href": "../design-fabrication/hand-tools/index.html",
      "source": "design-fabrication/hand-tools/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 39,
      "sequence_index": 167
    },
    {
      "id": "lesson-design-fabrication-index-qmd",
      "kind": "lesson",
      "title": "Design & Fabrication",
      "summary": "A generated learning path for design, visual communication, accessibility, hand tools, laser cutting, and fabrication.",
      "href": "../design-fabrication/index.html",
      "source": "design-fabrication/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 40,
      "sequence_index": 168
    },
    {
      "id": "lesson-design-fabrication-laser-cutting-gallery-qmd",
      "kind": "lesson",
      "title": "Laser-Cut Gallery",
      "summary": "A dedicated visual gallery of reusable laser-cut shapes, organizers, stands, joints, French-cleat modules, calibration tools and themed starters.",
      "href": "../design-fabrication/laser-cutting/gallery.html",
      "source": "design-fabrication/laser-cutting/gallery.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 41,
      "sequence_index": 169
    },
    {
      "id": "lesson-design-fabrication-laser-cutting-headphone-stand-qmd",
      "kind": "lesson",
      "title": "3 mm Baltic-Birch Headphone Stand",
      "summary": "Open 3 mm Baltic-Birch Headphone Stand and continue this learning route.",
      "href": "../design-fabrication/laser-cutting/headphone-stand.html",
      "source": "design-fabrication/laser-cutting/headphone-stand.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 42,
      "sequence_index": 170
    },
    {
      "id": "lesson-design-fabrication-laser-cutting-index-qmd",
      "kind": "lesson",
      "title": "Laser-Cutting Ideas & Tools",
      "summary": "A visual gallery of tool-organizer ideas, two fabrication builders, and reusable SVG starting points.",
      "href": "../design-fabrication/laser-cutting/index.html",
      "source": "design-fabrication/laser-cutting/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 43,
      "sequence_index": 171
    },
    {
      "id": "lesson-design-fabrication-laser-cutting-turkey-qmd",
      "kind": "lesson",
      "title": "Standing Turkey",
      "summary": "Open Standing Turkey and continue this learning route.",
      "href": "../design-fabrication/laser-cutting/turkey.html",
      "source": "design-fabrication/laser-cutting/turkey.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 44,
      "sequence_index": 172
    },
    {
      "id": "lesson-design-fabrication-logo-design-index-qmd",
      "kind": "lesson",
      "title": "Photopea: Name Tag and Personal Brand",
      "summary": "Learn Photopea with a guided name-and-logo build, then apply the skills in an open-ended personal-brand graphic.",
      "href": "../design-fabrication/logo-design/index.html",
      "source": "design-fabrication/logo-design/index.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 16,
      "sequence_index": 173
    },
    {
      "id": "lesson-design-fabrication-logo-design-personal-brand-graphic-photopea-qmd",
      "kind": "lesson",
      "title": "Open-Ended Personal Brand Graphic in Photopea",
      "summary": "After the guided name-tag project, make an original banner, thumbnail, logo, or another personal-brand graphic.",
      "href": "../design-fabrication/logo-design/personal-brand-graphic-photopea.html",
      "source": "design-fabrication/logo-design/personal-brand-graphic-photopea.qmd",
      "course": "design-fabrication",
      "track": "logo-design",
      "strands": [
        "visual-design"
      ],
      "order": 17,
      "sequence_index": 174
    },
    {
      "id": "lesson-design-fabrication-resources-index-qmd",
      "kind": "lesson",
      "title": "Resource Directory Moved",
      "summary": "Redirect to the work-in-progress Free Online Design & Fabrication Resource Directory.",
      "href": "../design-fabrication/resources/index.html",
      "source": "design-fabrication/resources/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 45,
      "sequence_index": 175
    },
    {
      "id": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "kind": "lesson",
      "title": "Work in Progress | Free Online Design & Fabrication Resources",
      "summary": "Work-in-progress research notes for free and mixed-access design and fabrication resources. Every entry requires further teacher, technical, licensing, and classroom review.",
      "href": "../design-fabrication/resources/work-in-progress/index.html",
      "source": "design-fabrication/resources/work-in-progress/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 46,
      "sequence_index": 176
    },
    {
      "id": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "kind": "lesson",
      "title": "Systems Design & Fabrication Track",
      "summary": "A broad design and fabrication reference covering technical drawings, standards, GD&T, fits, machine design, fastening, wood, metal, welding, machining, CNC, laser cutting, 3D printing, and plasma cutting.",
      "href": "../design-fabrication/systems-design-fabrication-track/index.html",
      "source": "design-fabrication/systems-design-fabrication-track/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 47,
      "sequence_index": 177
    },
    {
      "id": "lesson-design-fabrication-tools-index-qmd",
      "kind": "lesson",
      "title": "CAD Tools",
      "summary": "Browser-based CAD helpers and design examples for measured fabrication projects.",
      "href": "../design-fabrication/tools/index.html",
      "source": "design-fabrication/tools/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 48,
      "sequence_index": 178
    },
    {
      "id": "lesson-design-fabrication-tools-leg-builder-index-qmd",
      "kind": "lesson",
      "title": "Laser-Cut Leg & Support Builder",
      "summary": "Choose a support, see how its flat parts assemble, and generate a true-size SVG including a wide single easel back.",
      "href": "../design-fabrication/tools/leg-builder/index.html",
      "source": "design-fabrication/tools/leg-builder/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 49,
      "sequence_index": 179
    },
    {
      "id": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "kind": "lesson",
      "title": "Fabrication Plate Builder",
      "summary": "Create a measured plate with repeated holes, validate the layout, and download a clean true-size SVG for Inkscape and laser-cut preparation.",
      "href": "../design-fabrication/tools/plate-builder/index.html",
      "source": "design-fabrication/tools/plate-builder/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication"
      ],
      "order": 50,
      "sequence_index": 180
    },
    {
      "id": "lesson-design-fabrication-tools-tool-organizer-gallery-grade-9-knife-holder-qmd",
      "kind": "lesson",
      "title": "Portable Utility-Knife Organizer",
      "summary": "An annotated full-size photograph and design review of a portable, freestanding Grade 9 utility-knife organizer.",
      "href": "../design-fabrication/tools/tool-organizer-gallery/grade-9-knife-holder.html",
      "source": "design-fabrication/tools/tool-organizer-gallery/grade-9-knife-holder.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "portfolio",
        "design-process"
      ],
      "order": 51,
      "sequence_index": 181
    },
    {
      "id": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "kind": "lesson",
      "title": "Tool Organizer Gallery",
      "summary": "Finished tool organizers, with one page for each documented build, plus criteria students can use to evaluate their own designs.",
      "href": "../design-fabrication/tools/tool-organizer-gallery/index.html",
      "source": "design-fabrication/tools/tool-organizer-gallery/index.qmd",
      "course": "design-fabrication",
      "track": "fabrication-tools",
      "strands": [
        "fabrication",
        "portfolio",
        "design-process"
      ],
      "order": 52,
      "sequence_index": 182
    },
    {
      "id": "lesson-tej3-4-00-expectations-index-qmd",
      "kind": "lesson",
      "title": "0. Expectations",
      "summary": "Course expectations.",
      "href": "../tej3-4/00-expectations/index.html",
      "source": "tej3-4/00-expectations/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 15,
      "sequence_index": 183
    },
    {
      "id": "lesson-tej3-4-00-getting-to-know-you-01-identity-listening-communication-qmd",
      "kind": "lesson",
      "title": "0. Expectations",
      "summary": "Compatibility link for a retired lesson route.",
      "href": "../tej3-4/00-getting-to-know-you/01-identity-listening-communication.html",
      "source": "tej3-4/00-getting-to-know-you/01-identity-listening-communication.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 16,
      "sequence_index": 184
    },
    {
      "id": "lesson-tej3-4-00-getting-to-know-you-index-qmd",
      "kind": "lesson",
      "title": "0. Expectations",
      "summary": "Compatibility link for the former Unit 0 route.",
      "href": "../tej3-4/00-getting-to-know-you/index.html",
      "source": "tej3-4/00-getting-to-know-you/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 17,
      "sequence_index": 185
    },
    {
      "id": "lesson-tej3-4-00-getting-to-know-you-qmd",
      "kind": "lesson",
      "title": "0. Expectations",
      "summary": "Compatibility link for the former Unit 0 route.",
      "href": "../tej3-4/00-getting-to-know-you.html",
      "source": "tej3-4/00-getting-to-know-you.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 18,
      "sequence_index": 186
    },
    {
      "id": "lesson-tej3-4-01-measurement-basic-circuits-qmd",
      "kind": "lesson",
      "title": "1. Number Systems",
      "summary": "The former combined page has been split into the Number Systems unit and lesson pages.",
      "href": "../tej3-4/01-measurement-basic-circuits.html",
      "source": "tej3-4/01-measurement-basic-circuits.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 19,
      "sequence_index": 187
    },
    {
      "id": "lesson-tej3-4-01-number-systems-01-significant-figures-qmd",
      "kind": "lesson",
      "title": "1.1 Significant Figures",
      "summary": "Significant figures and rounding.",
      "href": "../tej3-4/01-number-systems/01-significant-figures.html",
      "source": "tej3-4/01-number-systems/01-significant-figures.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 20,
      "sequence_index": 188
    },
    {
      "id": "lesson-tej3-4-01-number-systems-02-powers-of-10-qmd",
      "kind": "lesson",
      "title": "1.2 Powers of 10",
      "summary": "Base 10 and exponent rules.",
      "href": "../tej3-4/01-number-systems/02-powers-of-10.html",
      "source": "tej3-4/01-number-systems/02-powers-of-10.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 21,
      "sequence_index": 189
    },
    {
      "id": "lesson-tej3-4-01-number-systems-03-scientific-notation-qmd",
      "kind": "lesson",
      "title": "1.4 Scientific Notation",
      "summary": "A coefficient from 1 to less than 10 times a power of 10.",
      "href": "../tej3-4/01-number-systems/03-scientific-notation.html",
      "source": "tej3-4/01-number-systems/03-scientific-notation.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 22,
      "sequence_index": 190
    },
    {
      "id": "lesson-tej3-4-01-number-systems-04-engineering-notation-qmd",
      "kind": "lesson",
      "title": "1.5 Engineering Notation",
      "summary": "A coefficient from 1 to less than 1000 and an exponent that is a multiple of 3.",
      "href": "../tej3-4/01-number-systems/04-engineering-notation.html",
      "source": "tej3-4/01-number-systems/04-engineering-notation.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 23,
      "sequence_index": 191
    },
    {
      "id": "lesson-tej3-4-01-number-systems-05-metric-prefixes-qmd",
      "kind": "lesson",
      "title": "1.6 Metric Prefixes",
      "summary": "Metric prefixes for powers of 10.",
      "href": "../tej3-4/01-number-systems/05-metric-prefixes.html",
      "source": "tej3-4/01-number-systems/05-metric-prefixes.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 24,
      "sequence_index": 192
    },
    {
      "id": "lesson-tej3-4-01-number-systems-06-scientific-calculator-qmd",
      "kind": "lesson",
      "title": "1.3 Scientific Calculator",
      "summary": "Entering powers of 10 with EXP, EE, or ×10ˣ.",
      "href": "../tej3-4/01-number-systems/06-scientific-calculator.html",
      "source": "tej3-4/01-number-systems/06-scientific-calculator.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 25,
      "sequence_index": 193
    },
    {
      "id": "lesson-tej3-4-01-number-systems-index-qmd",
      "kind": "lesson",
      "title": "1. Number Systems",
      "summary": "Significant figures, powers of 10, calculator entry, scientific notation, engineering notation, and metric prefixes.",
      "href": "../tej3-4/01-number-systems/index.html",
      "source": "tej3-4/01-number-systems/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 26,
      "sequence_index": 194
    },
    {
      "id": "lesson-tej3-4-02-basic-electronics-01-charge-voltage-current-qmd",
      "kind": "lesson",
      "title": "2.1 Charge, Voltage & Current",
      "summary": "Coulombs, potential difference, current, reference voltage, and a first connection to capacitors.",
      "href": "../tej3-4/02-basic-electronics/01-charge-voltage-current.html",
      "source": "tej3-4/02-basic-electronics/01-charge-voltage-current.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 27,
      "sequence_index": 195
    },
    {
      "id": "lesson-tej3-4-02-basic-electronics-02-circuits-opens-shorts-qmd",
      "kind": "lesson",
      "title": "2.2 Closed, Open & Short Circuits",
      "summary": "Complete paths, open circuits, short circuits, fuses, and basic troubleshooting.",
      "href": "../tej3-4/02-basic-electronics/02-circuits-opens-shorts.html",
      "source": "tej3-4/02-basic-electronics/02-circuits-opens-shorts.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 28,
      "sequence_index": 196
    },
    {
      "id": "lesson-tej3-4-02-basic-electronics-03-ohms-law-qmd",
      "kind": "lesson",
      "title": "2.3 Ohm's Law",
      "summary": "Use voltage, current, and resistance to predict circuit behaviour.",
      "href": "../tej3-4/02-basic-electronics/03-ohms-law.html",
      "source": "tej3-4/02-basic-electronics/03-ohms-law.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 29,
      "sequence_index": 197
    },
    {
      "id": "lesson-tej3-4-02-basic-electronics-04-power-energy-qmd",
      "kind": "lesson",
      "title": "2.4 Power & Energy",
      "summary": "Calculate electrical power, total computer power draw, and energy used over time.",
      "href": "../tej3-4/02-basic-electronics/04-power-energy.html",
      "source": "tej3-4/02-basic-electronics/04-power-energy.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 30,
      "sequence_index": 198
    },
    {
      "id": "lesson-tej3-4-02-basic-electronics-index-qmd",
      "kind": "lesson",
      "title": "2. Basic Electronics",
      "summary": "Charge, voltage, current, circuits, Ohm's law, power, and energy using practical computer-electronics examples.",
      "href": "../tej3-4/02-basic-electronics/index.html",
      "source": "tej3-4/02-basic-electronics/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 31,
      "sequence_index": 199
    },
    {
      "id": "lesson-tej3-4-03-digital-logic-inputs-01-digital-levels-qmd",
      "kind": "lesson",
      "title": "3.1 Digital Voltage Levels and Logic States",
      "summary": "Interpret high, low, indeterminate, and unsafe GPIO voltages before connecting a switch or sensor.",
      "href": "../tej3-4/03-digital-logic-inputs/01-digital-levels.html",
      "source": "tej3-4/03-digital-logic-inputs/01-digital-levels.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 32,
      "sequence_index": 200
    },
    {
      "id": "lesson-tej3-4-03-digital-logic-inputs-02-switches-floating-inputs-qmd",
      "kind": "lesson",
      "title": "3.2 Switches and Floating Inputs",
      "summary": "Explain why an open switch needs a pull resistor to establish a defined GPIO state.",
      "href": "../tej3-4/03-digital-logic-inputs/02-switches-floating-inputs.html",
      "source": "tej3-4/03-digital-logic-inputs/02-switches-floating-inputs.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 33,
      "sequence_index": 201
    },
    {
      "id": "lesson-tej3-4-03-digital-logic-inputs-03-pull-down-inputs-qmd",
      "kind": "lesson",
      "title": "3.3 External Pull-Down Resistors",
      "summary": "Use a resistor to establish a low state while an open switch disconnects the positive rail.",
      "href": "../tej3-4/03-digital-logic-inputs/03-pull-down-inputs.html",
      "source": "tej3-4/03-digital-logic-inputs/03-pull-down-inputs.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 34,
      "sequence_index": 202
    },
    {
      "id": "lesson-tej3-4-03-digital-logic-inputs-04-pull-up-active-low-qmd",
      "kind": "lesson",
      "title": "3.4 External Pull-Ups and Active-Low Logic",
      "summary": "Use a switch to ground with a pull-up resistor and interpret the pressed state as active-low.",
      "href": "../tej3-4/03-digital-logic-inputs/04-pull-up-active-low.html",
      "source": "tej3-4/03-digital-logic-inputs/04-pull-up-active-low.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 35,
      "sequence_index": 203
    },
    {
      "id": "lesson-tej3-4-03-digital-logic-inputs-05-debounce-protection-qmd",
      "kind": "lesson",
      "title": "3.5 Internal Pull-Ups, Debouncing, and Protection",
      "summary": "Compare internal and external pull-ups, control contact bounce, and protect a GPIO input.",
      "href": "../tej3-4/03-digital-logic-inputs/05-debounce-protection.html",
      "source": "tej3-4/03-digital-logic-inputs/05-debounce-protection.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 36,
      "sequence_index": 204
    },
    {
      "id": "lesson-tej3-4-03-digital-logic-inputs-06-circuits-culminating-project-qmd",
      "kind": "lesson",
      "title": "3.6 Circuits Culminating Project",
      "summary": "Combine logic gates, stable switch inputs, indicators, and an output-driver circuit before microcontrollers.",
      "href": "../tej3-4/03-digital-logic-inputs/06-circuits-culminating-project.html",
      "source": "tej3-4/03-digital-logic-inputs/06-circuits-culminating-project.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 37,
      "sequence_index": 205
    },
    {
      "id": "lesson-tej3-4-03-digital-logic-inputs-06-logic-gates-truth-tables-qmd",
      "kind": "lesson",
      "title": "3.6 Logic Gates, Truth Tables, and Binary Test Order",
      "summary": "Read logic symbols and build complete three-input, two-output truth tables by counting in binary.",
      "href": "../tej3-4/03-digital-logic-inputs/06-logic-gates-truth-tables.html",
      "source": "tej3-4/03-digital-logic-inputs/06-logic-gates-truth-tables.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 38,
      "sequence_index": 206
    },
    {
      "id": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "kind": "lesson",
      "title": "6. Digital Logic and Stable Inputs",
      "summary": "Logic gates, truth tables, pull resistors, active-low signals, debouncing, GPIO protection, and a circuits culminating project.",
      "href": "../tej3-4/03-digital-logic-inputs/index.html",
      "source": "tej3-4/03-digital-logic-inputs/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 39,
      "sequence_index": 207
    },
    {
      "id": "lesson-tej3-4-04-microcontrollers-index-qmd",
      "kind": "lesson",
      "title": "11. Microcontrollers and Physical Computing",
      "summary": "A planned hardware-neutral pathway after stable inputs and programming fundamentals.",
      "href": "../tej3-4/04-microcontrollers/index.html",
      "source": "tej3-4/04-microcontrollers/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 40,
      "sequence_index": 208
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c01-control-system-anatomy-qmd",
      "kind": "lesson",
      "title": "C01 Control-System Anatomy",
      "summary": "Identify input, controller, output, process, disturbance, feedback, setpoint, and error.",
      "href": "../tej3-4/05-control-systems/c01-control-system-anatomy.html",
      "source": "tej3-4/05-control-systems/c01-control-system-anatomy.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 41,
      "sequence_index": 209
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c02-open-loop-qmd",
      "kind": "lesson",
      "title": "C02 Open-Loop Control",
      "summary": "Predict fixed-command systems that do not measure the result.",
      "href": "../tej3-4/05-control-systems/c02-open-loop.html",
      "source": "tej3-4/05-control-systems/c02-open-loop.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 42,
      "sequence_index": 210
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c03-closed-loop-qmd",
      "kind": "lesson",
      "title": "C03 Closed-Loop Feedback",
      "summary": "Use measured output and negative feedback to calculate and reduce error.",
      "href": "../tej3-4/05-control-systems/c03-closed-loop.html",
      "source": "tej3-4/05-control-systems/c03-closed-loop.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 43,
      "sequence_index": 211
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c04-hysteresis-qmd",
      "kind": "lesson",
      "title": "C04 On-Off Control and Hysteresis",
      "summary": "Reduce rapid switching by using separate upper and lower thresholds.",
      "href": "../tej3-4/05-control-systems/c04-hysteresis.html",
      "source": "tej3-4/05-control-systems/c04-hysteresis.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 44,
      "sequence_index": 212
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c05-proportional-qmd",
      "kind": "lesson",
      "title": "C05 Proportional Control",
      "summary": "Relate controller output to present error and investigate proportional gain.",
      "href": "../tej3-4/05-control-systems/c05-proportional.html",
      "source": "tej3-4/05-control-systems/c05-proportional.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 45,
      "sequence_index": 213
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c06-pid-qmd",
      "kind": "lesson",
      "title": "C06 Integral, Derivative, and PID Control",
      "summary": "Compare P, PI, PD, and PID control using a sampled high-school model.",
      "href": "../tej3-4/05-control-systems/c06-pid.html",
      "source": "tej3-4/05-control-systems/c06-pid.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 46,
      "sequence_index": 214
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c07-state-machines-qmd",
      "kind": "lesson",
      "title": "C07 Sequential Control and State Machines",
      "summary": "Define states, transitions, outputs, timers, reset behaviour, and fault states.",
      "href": "../tej3-4/05-control-systems/c07-state-machines.html",
      "source": "tej3-4/05-control-systems/c07-state-machines.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 47,
      "sequence_index": 215
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c08-safety-interlocks-qmd",
      "kind": "lesson",
      "title": "C08 Safety Controls and Interlocks",
      "summary": "Model normally closed stops, guard interlocks, limits, faults, and fail-safe behaviour.",
      "href": "../tej3-4/05-control-systems/c08-safety-interlocks.html",
      "source": "tej3-4/05-control-systems/c08-safety-interlocks.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 48,
      "sequence_index": 216
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c09-motion-control-qmd",
      "kind": "lesson",
      "title": "C09 Motor and Motion Control",
      "summary": "Connect DC motors, PWM, H-bridges, servos, steppers, encoders, and driver boards.",
      "href": "../tej3-4/05-control-systems/c09-motion-control.html",
      "source": "tej3-4/05-control-systems/c09-motion-control.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 49,
      "sequence_index": 217
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c10-cnc-qmd",
      "kind": "lesson",
      "title": "C10 CNC as a Control System",
      "summary": "Relate CAD, CAM, G-code, controllers, drives, motors, axes, limits, offsets, interlocks, and LinuxCNC.",
      "href": "../tej3-4/05-control-systems/c10-cnc.html",
      "source": "tej3-4/05-control-systems/c10-cnc.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 50,
      "sequence_index": 218
    },
    {
      "id": "lesson-tej3-4-05-control-systems-c11-culminating-project-qmd",
      "kind": "lesson",
      "title": "C11 Control-Systems and CNC Culminating Project",
      "summary": "Apply control evidence to a simulation, controller, motion system, or supervised CNC subsystem.",
      "href": "../tej3-4/05-control-systems/c11-culminating-project.html",
      "source": "tej3-4/05-control-systems/c11-culminating-project.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 51,
      "sequence_index": 219
    },
    {
      "id": "lesson-tej3-4-05-control-systems-index-qmd",
      "kind": "lesson",
      "title": "Bonus Pathway: Control Systems and CNC",
      "summary": "An optional specialized pathway covering feedback, PID, state machines, safety controls, motion, CNC, and LinuxCNC.",
      "href": "../tej3-4/05-control-systems/index.html",
      "source": "tej3-4/05-control-systems/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 52,
      "sequence_index": 220
    },
    {
      "id": "lesson-tej3-4-09-linux-operating-systems-01-choosing-a-distribution-qmd",
      "kind": "lesson",
      "title": "Choosing a Linux Distribution",
      "summary": "Open Choosing a Linux Distribution and continue this learning route.",
      "href": "../tej3-4/09-linux-operating-systems/01-choosing-a-distribution.html",
      "source": "tej3-4/09-linux-operating-systems/01-choosing-a-distribution.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 13,
      "sequence_index": 221
    },
    {
      "id": "lesson-tej3-4-09-linux-operating-systems-02-install-linux-mint-qmd",
      "kind": "lesson",
      "title": "Install Linux Mint",
      "summary": "Open Install Linux Mint and continue this learning route.",
      "href": "../tej3-4/09-linux-operating-systems/02-install-linux-mint.html",
      "source": "tej3-4/09-linux-operating-systems/02-install-linux-mint.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 14,
      "sequence_index": 222
    },
    {
      "id": "lesson-tej3-4-09-linux-operating-systems-index-qmd",
      "kind": "lesson",
      "title": "Linux, Operating Systems and Basic Networking",
      "summary": "Open Linux, Operating Systems and Basic Networking and continue this learning route.",
      "href": "../tej3-4/09-linux-operating-systems/index.html",
      "source": "tej3-4/09-linux-operating-systems/index.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 15,
      "sequence_index": 223
    },
    {
      "id": "lesson-tej3-4-capstone-equipment-catalogue-qmd",
      "kind": "lesson",
      "title": "Classroom Equipment Catalogue",
      "summary": "See what computer-engineering equipment is available, what still needs to be counted or tested, and which projects use each item.",
      "href": "../tej3-4/capstone/equipment-catalogue.html",
      "source": "tej3-4/capstone/equipment-catalogue.qmd",
      "course": "tej",
      "track": "portfolio",
      "strands": [
        "portfolio"
      ],
      "order": 2,
      "sequence_index": 224
    },
    {
      "id": "lesson-tej3-4-capstone-platform-data-extension-qmd",
      "kind": "lesson",
      "title": "Log and Graph Control Events",
      "summary": "Record state changes in a portable CSV and distinguish synthetic, simulated, and physical evidence.",
      "href": "../tej3-4/capstone/platform/data-extension.html",
      "source": "tej3-4/capstone/platform/data-extension.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 10,
      "sequence_index": 225
    },
    {
      "id": "lesson-tej3-4-capstone-platform-linux-introduction-qmd",
      "kind": "lesson",
      "title": "Linux and Python Start",
      "summary": "Use the terminal, organize project files, run Python, inspect errors, and preserve useful evidence.",
      "href": "../tej3-4/capstone/platform/linux-introduction.html",
      "source": "tej3-4/capstone/platform/linux-introduction.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 11,
      "sequence_index": 226
    },
    {
      "id": "lesson-tej3-4-capstone-platform-software-platform-qmd",
      "kind": "lesson",
      "title": "Reusable Python Control Platform",
      "summary": "Keep state machines testable by isolating GPIO behind one small adapter contract.",
      "href": "../tej3-4/capstone/platform/software-platform.html",
      "source": "tej3-4/capstone/platform/software-platform.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 12,
      "sequence_index": 227
    },
    {
      "id": "lesson-tej3-4-capstone-platform-teacher-preflight-qmd",
      "kind": "lesson",
      "title": "Teacher BeagleBone Preflight",
      "summary": "Inventory, inspect, and verify each board/image combination before student GPIO work.",
      "href": "../tej3-4/capstone/platform/teacher-preflight.html",
      "source": "tej3-4/capstone/platform/teacher-preflight.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 13,
      "sequence_index": 228
    },
    {
      "id": "lesson-tej3-4-capstone-projects-basys3-level-1-qmd",
      "kind": "lesson",
      "title": "Digilent Basys 3 Level 1: One Switch, One LED",
      "summary": "Use a tiny Verilog design and two supplied constraints to make SW0 control LED0 on the Basys 3 FPGA board.",
      "href": "../tej3-4/capstone/projects/basys3-level-1.html",
      "source": "tej3-4/capstone/projects/basys3-level-1.qmd",
      "course": "tej",
      "track": "portfolio",
      "strands": [
        "portfolio"
      ],
      "order": 3,
      "sequence_index": 229
    },
    {
      "id": "lesson-tej3-4-capstone-projects-beaglebone-black-level-1-qmd",
      "kind": "lesson",
      "title": "BeagleBone Black Level 1: Linux and an Onboard LED",
      "summary": "Use Linux commands, run one supplied Python program, change its timing, and control an onboard LED without external wiring.",
      "href": "../tej3-4/capstone/projects/beaglebone-black-level-1.html",
      "source": "tej3-4/capstone/projects/beaglebone-black-level-1.qmd",
      "course": "tej",
      "track": "portfolio",
      "strands": [
        "portfolio"
      ],
      "order": 4,
      "sequence_index": 230
    },
    {
      "id": "lesson-tej3-4-capstone-projects-xbee-series2-level-1-qmd",
      "kind": "lesson",
      "title": "XBee Series 2 Level 1: Find the Serial Port",
      "summary": "Identify the Digi XBee Series 2 and SparkFun XBee Explorer Dongle, then prove that the computer detects the USB serial interface.",
      "href": "../tej3-4/capstone/projects/xbee-series2-level-1.html",
      "source": "tej3-4/capstone/projects/xbee-series2-level-1.qmd",
      "course": "tej",
      "track": "portfolio",
      "strands": [
        "portfolio"
      ],
      "order": 5,
      "sequence_index": 231
    },
    {
      "id": "lesson-tej3-4-circuits-hands-on-circuit-stations-qmd",
      "kind": "lesson",
      "title": "Hands-On Circuit Stations",
      "summary": "A component-sorting station and two reusable breadboard setups for measurement, Kirchhoff verification, and RC charging and discharging.",
      "href": "../tej3-4/circuits/hands-on-circuit-stations.html",
      "source": "tej3-4/circuits/hands-on-circuit-stations.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 53,
      "sequence_index": 232
    },
    {
      "id": "lesson-tej3-4-circuits-index-qmd",
      "kind": "lesson",
      "title": "Circuits",
      "summary": "A concise reference for circuit calculations and the class resources used with them.",
      "href": "../tej3-4/circuits/index.html",
      "source": "tej3-4/circuits/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 54,
      "sequence_index": 233
    },
    {
      "id": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "kind": "lesson",
      "title": "LED to Capacitor: Simulation-First Build Sequence",
      "summary": "Move from a pushbutton LED to capacitor fade, KVL, KCL, Jupyter functions, and physical verification.",
      "href": "../tej3-4/circuits/led-capacitor-build-sequence.html",
      "source": "tej3-4/circuits/led-capacitor-build-sequence.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 55,
      "sequence_index": 234
    },
    {
      "id": "lesson-tej3-4-computational-engineering-index-qmd",
      "kind": "lesson",
      "title": "Computational Engineering",
      "summary": "Use browser-based or local Python notebooks to calculate, graph, test, debug, and explain engineering evidence.",
      "href": "../tej3-4/computational-engineering/index.html",
      "source": "tej3-4/computational-engineering/index.qmd",
      "course": "tej",
      "track": "programming-interfacing",
      "strands": [
        "programming"
      ],
      "order": 14,
      "sequence_index": 235
    },
    {
      "id": "lesson-tej3-4-computer-systems-computer-power-parts-qmd",
      "kind": "lesson",
      "title": "Computer Power and Parts Lab Shell",
      "summary": "A draft fillable Google Doc for a future lab using one actual classroom computer.",
      "href": "../tej3-4/computer-systems/computer-power-parts.html",
      "source": "tej3-4/computer-systems/computer-power-parts.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 3,
      "sequence_index": 236
    },
    {
      "id": "lesson-tej3-4-computer-systems-computer-recovery-crew-pilot-qmd",
      "kind": "lesson",
      "title": "Computer Recovery and OS Comparison",
      "summary": "A limited pair Side Quest using a crossover comparison of Xubuntu and Linux Mint Xfce.",
      "href": "../tej3-4/computer-systems/computer-recovery-crew-pilot.html",
      "source": "tej3-4/computer-systems/computer-recovery-crew-pilot.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 4,
      "sequence_index": 237
    },
    {
      "id": "lesson-tej3-4-computer-systems-cs01-electricity-bridge-qmd",
      "kind": "lesson",
      "title": "CS01 Fast Electricity-to-Computer Bridge",
      "summary": "Connect familiar circuit roles to computer parts and information flow.",
      "href": "../tej3-4/computer-systems/cs01-electricity-bridge.html",
      "source": "tej3-4/computer-systems/cs01-electricity-bridge.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 5,
      "sequence_index": 238
    },
    {
      "id": "lesson-tej3-4-computer-systems-cs02-parts-baseline-esd-qmd",
      "kind": "lesson",
      "title": "CS02 Parts, Baseline Testing, ESD, and Safe Opening",
      "summary": "Establish a known-good baseline before opening an assigned computer safely.",
      "href": "../tej3-4/computer-systems/cs02-parts-baseline-esd.html",
      "source": "tej3-4/computer-systems/cs02-parts-baseline-esd.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 6,
      "sequence_index": 239
    },
    {
      "id": "lesson-tej3-4-computer-systems-cs03-power-connections-qmd",
      "kind": "lesson",
      "title": "CS03 Computer Power and Connections",
      "summary": "Trace computer power and data paths, read the PSU label, and calculate bounded load power.",
      "href": "../tej3-4/computer-systems/cs03-power-connections.html",
      "source": "tej3-4/computer-systems/cs03-power-connections.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 7,
      "sequence_index": 240
    },
    {
      "id": "lesson-tej3-4-computer-systems-cs04-ready-to-power-qmd",
      "kind": "lesson",
      "title": "CS04 Ready-to-Power Inspection and First Boot",
      "summary": "Use a signed inspection gate before a supervised first boot.",
      "href": "../tej3-4/computer-systems/cs04-ready-to-power.html",
      "source": "tej3-4/computer-systems/cs04-ready-to-power.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 8,
      "sequence_index": 241
    },
    {
      "id": "lesson-tej3-4-computer-systems-cs05-post-firmware-qmd",
      "kind": "lesson",
      "title": "CS05 POST and BIOS/UEFI",
      "summary": "Observe POST and use firmware information to verify essential hardware and boot order.",
      "href": "../tej3-4/computer-systems/cs05-post-firmware.html",
      "source": "tej3-4/computer-systems/cs05-post-firmware.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 9,
      "sequence_index": 242
    },
    {
      "id": "lesson-tej3-4-computer-systems-cs06-linux-mint-qmd",
      "kind": "lesson",
      "title": "CS06 Approved Linux Installation and Commissioning",
      "summary": "Install the classroom Linux system selected by the comparison pilot and verify the workstation.",
      "href": "../tej3-4/computer-systems/cs06-linux-mint.html",
      "source": "tej3-4/computer-systems/cs06-linux-mint.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 10,
      "sequence_index": 243
    },
    {
      "id": "lesson-tej3-4-computer-systems-cs07-ram-upgrade-qmd",
      "kind": "lesson",
      "title": "CS07 RAM Compatibility, Installation, and Verification",
      "summary": "Research, install, and verify a teacher-approved memory upgrade.",
      "href": "../tej3-4/computer-systems/cs07-ram-upgrade.html",
      "source": "tej3-4/computer-systems/cs07-ram-upgrade.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 11,
      "sequence_index": 244
    },
    {
      "id": "lesson-tej3-4-computer-systems-cs08-benchmark-challenge-qmd",
      "kind": "lesson",
      "title": "CS08 Build-the-Best-Computer Benchmarking Challenge",
      "summary": "Use repeatable tests and approved compatible parts to improve a computer for a stated user.",
      "href": "../tej3-4/computer-systems/cs08-benchmark-challenge.html",
      "source": "tej3-4/computer-systems/cs08-benchmark-challenge.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 12,
      "sequence_index": 245
    },
    {
      "id": "lesson-tej3-4-computer-systems-index-qmd",
      "kind": "lesson",
      "title": "6. Computer Systems",
      "summary": "A visual route through computer hardware, storage, displays, USB, peripherals, and safe workstation setup.",
      "href": "../tej3-4/computer-systems/index.html",
      "source": "tej3-4/computer-systems/index.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 13,
      "sequence_index": 246
    },
    {
      "id": "lesson-tej3-4-computer-systems-make-it-print-qmd",
      "kind": "lesson",
      "title": "Make It Print",
      "summary": "A short 3D-printing Side Quest for approved early finishers.",
      "href": "../tej3-4/computer-systems/make-it-print.html",
      "source": "tej3-4/computer-systems/make-it-print.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 14,
      "sequence_index": 247
    },
    {
      "id": "lesson-tej3-4-computer-systems-sq01-teardown-qmd",
      "kind": "lesson",
      "title": "SQ01 Controlled Teardown and Reassembly",
      "summary": "Document, remove, and reinstall approved field-replaceable parts.",
      "href": "../tej3-4/computer-systems/sq01-teardown.html",
      "source": "tej3-4/computer-systems/sq01-teardown.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 15,
      "sequence_index": 248
    },
    {
      "id": "lesson-tej3-4-computer-systems-sq02-fault-stations-qmd",
      "kind": "lesson",
      "title": "SQ02 Teacher-Prepared POST and Hardware Fault Stations",
      "summary": "Diagnose a controlled computer fault by recording evidence and changing one variable at a time.",
      "href": "../tej3-4/computer-systems/sq02-fault-stations.html",
      "source": "tej3-4/computer-systems/sq02-fault-stations.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 16,
      "sequence_index": 249
    },
    {
      "id": "lesson-tej3-4-computer-systems-sq03-storage-expansion-qmd",
      "kind": "lesson",
      "title": "SQ03 Storage and Expansion Upgrades",
      "summary": "Research, install, and verify a compatible SATA, NVMe, or PCIe device.",
      "href": "../tej3-4/computer-systems/sq03-storage-expansion.html",
      "source": "tej3-4/computer-systems/sq03-storage-expansion.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 17,
      "sequence_index": 250
    },
    {
      "id": "lesson-tej3-4-computer-systems-sq04-linux-inventory-qmd",
      "kind": "lesson",
      "title": "SQ04 Linux Hardware Inventory and Introductory Administration",
      "summary": "Compare physical, firmware, and Linux evidence for one workstation.",
      "href": "../tej3-4/computer-systems/sq04-linux-inventory.html",
      "source": "tej3-4/computer-systems/sq04-linux-inventory.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 18,
      "sequence_index": 251
    },
    {
      "id": "lesson-tej3-4-computer-systems-sq05-power-thermal-qmd",
      "kind": "lesson",
      "title": "SQ05 Power, Efficiency, Cooling, and Thermal Behaviour",
      "summary": "Measure power and temperature, then explain computer cooling as a feedback-control system.",
      "href": "../tej3-4/computer-systems/sq05-power-thermal.html",
      "source": "tej3-4/computer-systems/sq05-power-thermal.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 19,
      "sequence_index": 252
    },
    {
      "id": "lesson-tej3-4-computer-systems-sq06-repair-reuse-qmd",
      "kind": "lesson",
      "title": "SQ06 Repair, Reuse, File Recovery, and Advanced Commissioning",
      "summary": "Use evidence and lifecycle criteria to return a computer to useful service or justify another responsible outcome.",
      "href": "../tej3-4/computer-systems/sq06-repair-reuse.html",
      "source": "tej3-4/computer-systems/sq06-repair-reuse.qmd",
      "course": "tej",
      "track": "computer-systems",
      "strands": [
        "systems"
      ],
      "order": 20,
      "sequence_index": 253
    },
    {
      "id": "lesson-tej3-4-curriculum-index-qmd",
      "kind": "lesson",
      "title": "TEJ Curriculum Roadmap",
      "summary": "A concise guide to the TEJ learning pathway, major topics, and practical outcomes.",
      "href": "../tej3-4/curriculum/index.html",
      "source": "tej3-4/curriculum/index.qmd",
      "course": "tej",
      "track": "portfolio",
      "strands": [
        "portfolio"
      ],
      "order": 6,
      "sequence_index": 254
    },
    {
      "id": "lesson-tej3-4-electronics-library-components-index-qmd",
      "kind": "lesson",
      "title": "TEJ Component Index",
      "summary": "Component roles, modules, selection fields, and source boundaries.",
      "href": "../tej3-4/electronics-library/components/index.html",
      "source": "tej3-4/electronics-library/components/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 56,
      "sequence_index": 255
    },
    {
      "id": "lesson-tej3-4-electronics-library-index-qmd",
      "kind": "lesson",
      "title": "TEJ Electronics Library",
      "summary": "A focused table of contents for coordinated notes, slides, problem sets, references, and restricted teacher answers.",
      "href": "../tej3-4/electronics-library/index.html",
      "source": "tej3-4/electronics-library/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 57,
      "sequence_index": 256
    },
    {
      "id": "lesson-tej3-4-electronics-library-labs-index-qmd",
      "kind": "lesson",
      "title": "TEJ Lab Index",
      "summary": "Search-ready hardware labs and Tinkercad activities.",
      "href": "../tej3-4/electronics-library/labs/index.html",
      "source": "tej3-4/electronics-library/labs/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 58,
      "sequence_index": 257
    },
    {
      "id": "lesson-tej3-4-electronics-library-modules-h01-safety-lab-practice-qmd",
      "kind": "lesson",
      "title": "H01 Safety and Lab Practice",
      "summary": "Calculate, simulate, build, measure, troubleshoot, and reflect using a protected low-voltage circuit.",
      "href": "../tej3-4/electronics-library/modules/h01-safety-lab-practice.html",
      "source": "tej3-4/electronics-library/modules/h01-safety-lab-practice.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 59,
      "sequence_index": 258
    },
    {
      "id": "lesson-tej3-4-electronics-library-modules-h09-series-circuits-a-qmd",
      "kind": "lesson",
      "title": "H09 Package 2: Parallel Review and Series Circuits",
      "summary": "One parallel review followed by a five-question series-circuit progression.",
      "href": "../tej3-4/electronics-library/modules/h09-series-circuits-a.html",
      "source": "tej3-4/electronics-library/modules/h09-series-circuits-a.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 60,
      "sequence_index": 259
    },
    {
      "id": "lesson-tej3-4-electronics-library-modules-h11-series-parallel-circuits-a-qmd",
      "kind": "lesson",
      "title": "1.4 Series-Parallel Combination Circuits, Part A",
      "summary": "Identify, redraw, reduce, solve, expand, and check series-parallel resistor networks.",
      "href": "../tej3-4/electronics-library/modules/h11-series-parallel-circuits-a.html",
      "source": "tej3-4/electronics-library/modules/h11-series-parallel-circuits-a.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 61,
      "sequence_index": 260
    },
    {
      "id": "lesson-tej3-4-electronics-library-projects-index-qmd",
      "kind": "lesson",
      "title": "15. Culminating Projects",
      "summary": "Published and planned project pathways indexed by context, components, equipment, difficulty, and safety.",
      "href": "../tej3-4/electronics-library/projects/index.html",
      "source": "tej3-4/electronics-library/projects/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 62,
      "sequence_index": 261
    },
    {
      "id": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "kind": "lesson",
      "title": "Engineering Preparation Track",
      "summary": "A concise extension from practical TEJ work to college and university analysis.",
      "href": "../tej3-4/engineering-preparation-track/index.html",
      "source": "tej3-4/engineering-preparation-track/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 63,
      "sequence_index": 262
    },
    {
      "id": "lesson-tej3-4-index-qmd",
      "kind": "lesson",
      "title": "TEJ3/4 Computer Engineering",
      "summary": "A concise course map for the TEJ3/4 Computer Engineering learning pathway.",
      "href": "../tej3-4/index.html",
      "source": "tej3-4/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 64,
      "sequence_index": 263
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-index-qmd",
      "kind": "lesson",
      "title": "Linux and Operating Systems",
      "summary": "Choose, install, explore, administer, program, and measure a Linux computer in a linear sequence.",
      "href": "../tej3-4/linux-operating-systems/index.html",
      "source": "tej3-4/linux-operating-systems/index.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 16,
      "sequence_index": 264
    },
    {
      "id": "lesson-tej3-4-linux-operating-systems-offline-kit-index-qmd",
      "kind": "lesson",
      "title": "Linux Offline Kit",
      "summary": "Download the assignments, Cinnamon and Xfce appearance scripts, and Bashcrawl for use without Internet access.",
      "href": "../tej3-4/linux-operating-systems/offline-kit/index.html",
      "source": "tej3-4/linux-operating-systems/offline-kit/index.qmd",
      "course": "tej",
      "track": "linux-operating-systems",
      "strands": [
        "linux"
      ],
      "order": 17,
      "sequence_index": 265
    },
    {
      "id": "lesson-tej3-4-networking-index-qmd",
      "kind": "lesson",
      "title": "12. Networking and Systems",
      "summary": "A visual route from Wi-Fi and Ethernet to switches, routers, cable categories, and a tested T568B patch cable.",
      "href": "../tej3-4/networking/index.html",
      "source": "tej3-4/networking/index.qmd",
      "course": "tej",
      "track": "networking",
      "strands": [
        "systems"
      ],
      "order": 4,
      "sequence_index": 266
    },
    {
      "id": "lesson-tej3-4-portfolio-portfolio-rubric-qmd",
      "kind": "lesson",
      "title": "Portfolio Rubric",
      "summary": "How technical evidence, reasoning, communication, and application are evaluated.",
      "href": "../tej3-4/portfolio/portfolio-rubric.html",
      "source": "tej3-4/portfolio/portfolio-rubric.qmd",
      "course": "tej",
      "track": "portfolio",
      "strands": [
        "portfolio"
      ],
      "order": 7,
      "sequence_index": 267
    },
    {
      "id": "lesson-tej3-4-portfolio-student-checklist-qmd",
      "kind": "lesson",
      "title": "Portfolio Checklist",
      "summary": "Check the source, evidence, accessibility, privacy, and rendered site before submitting.",
      "href": "../tej3-4/portfolio/student-checklist.html",
      "source": "tej3-4/portfolio/student-checklist.qmd",
      "course": "tej",
      "track": "portfolio",
      "strands": [
        "portfolio"
      ],
      "order": 8,
      "sequence_index": 268
    },
    {
      "id": "lesson-tej3-4-waterloo-engineering-track-index-qmd",
      "kind": "lesson",
      "title": "Engineering Preparation Track",
      "summary": "This page has moved to the Engineering Preparation Track.",
      "href": "../tej3-4/waterloo-engineering-track/index.html",
      "source": "tej3-4/waterloo-engineering-track/index.qmd",
      "course": "tej",
      "track": "circuits-electronics",
      "strands": [
        "circuits"
      ],
      "order": 65,
      "sequence_index": 269
    }
  ],
  "edges": [
    {
      "from": "commons-hub",
      "to": "course-design-fabrication",
      "type": "contains"
    },
    {
      "from": "commons-hub",
      "to": "course-tej",
      "type": "contains"
    },
    {
      "from": "course-design-fabrication",
      "to": "track-design-fabrication-culture-land",
      "type": "contains"
    },
    {
      "from": "course-design-fabrication",
      "to": "track-design-fabrication-design-process",
      "type": "contains"
    },
    {
      "from": "course-design-fabrication",
      "to": "track-design-fabrication-emotions-visual-communication",
      "type": "contains"
    },
    {
      "from": "course-design-fabrication",
      "to": "track-design-fabrication-logo-design",
      "type": "contains"
    },
    {
      "from": "course-design-fabrication",
      "to": "track-design-fabrication-logo-animation",
      "type": "contains"
    },
    {
      "from": "course-design-fabrication",
      "to": "track-design-fabrication-accessible-design",
      "type": "contains"
    },
    {
      "from": "course-design-fabrication",
      "to": "track-design-fabrication-fabrication-tools",
      "type": "contains"
    },
    {
      "from": "course-design-fabrication",
      "to": "track-design-fabrication-phone-holder-project",
      "type": "contains"
    },
    {
      "from": "course-design-fabrication",
      "to": "track-design-fabrication-advanced-making",
      "type": "contains"
    },
    {
      "from": "course-tej",
      "to": "track-tej-portfolio",
      "type": "contains"
    },
    {
      "from": "course-tej",
      "to": "track-tej-circuits-electronics",
      "type": "contains"
    },
    {
      "from": "course-tej",
      "to": "track-tej-computer-systems",
      "type": "contains"
    },
    {
      "from": "course-tej",
      "to": "track-tej-linux-operating-systems",
      "type": "contains"
    },
    {
      "from": "course-tej",
      "to": "track-tej-networking",
      "type": "contains"
    },
    {
      "from": "course-tej",
      "to": "track-tej-programming-interfacing",
      "type": "contains"
    },
    {
      "from": "course-tej",
      "to": "track-tej-missions-physical-computing",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-culture-land",
      "to": "lesson-design-fabrication-culture-land-based-learning-grandmother-moon-seasons-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-culture-land",
      "to": "lesson-design-fabrication-culture-land-based-learning-land-lettermark-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-design-process-situation-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-design-process-user-needs-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-design-process-necessities-nice-to-haves-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-design-process-rank-priorities-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-design-process-investigate-inquire-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-design-process-create-communicate-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-design-process-evaluate-repeat-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-fear-anxiety-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-anger-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-disgust-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-envy-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-jealousy-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-guilt-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-shame-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-happiness-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-love-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-sadness-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-logo-design-nameplate-text-photopea-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-logo-design-rough-sketch-to-svg-photopea-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-logo-design-02b-advanced-multilayer-tracing-photopea-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-logo-design-03-combine-logo-nameplate-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-animation",
      "to": "lesson-design-fabrication-02-digital-design-animate-your-logo-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-accessible-design",
      "to": "lesson-design-fabrication-accessible-design-access-and-alt-text-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-accessible-design",
      "to": "lesson-design-fabrication-accessible-design-fonts-and-text-effects-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-accessible-design",
      "to": "lesson-design-fabrication-accessible-design-understanding-colour-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-accessible-design",
      "to": "lesson-design-fabrication-accessible-design-contrast-and-output-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-02-make-it-stand-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-assembly-adhesives-finishing-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-08-capstone-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-phone-holder-project",
      "to": "lesson-design-fabrication-cad-parametric-modeling-phone-holder-design-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-phone-holder-project",
      "to": "lesson-design-fabrication-cad-parametric-modeling-introduction-to-cad-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-phone-holder-project",
      "to": "lesson-design-fabrication-hand-tools-tools-machines-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-phone-holder-project",
      "to": "lesson-design-fabrication-hand-tools-phone-holder-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-logo-stamp-mission-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-tinkercad-logo-stamp-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-onshape-logo-stamp-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-blender-stamp-handle-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-tinkercad-faux-enamel-logo-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-faux-enamel-pin-jewellery-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-portfolio",
      "to": "lesson-tej3-4-portfolio-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-components-schematic-basics-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-components-resistors-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-components-capacitors-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-components-rc-charge-discharge-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-components-rc-time-constant-design-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-components-diodes-leds-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-components-transistors-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-components-op-amps-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-circuits-parallel-circuits-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-circuits-series-circuits-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-circuits-series-parallel-circuits-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-circuits-kirchhoffs-laws-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-circuits-linear-algebra-circuits-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-safe-opening-and-parts-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-usb-and-cable-management-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-choosing-a-distribution-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-install-linux-mint-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-explore-linux-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-know-your-computer-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-files-terminal-permissions-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-git-version-control-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-quarto-website-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-publish-github-pages-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-python-data-logging-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-python-analysis-curve-fitting-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-networking-ssh-tmux-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-power-and-raspberry-pi-bridge-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-networking",
      "to": "lesson-tej3-4-networking-how-wifi-and-ethernet-connect-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-networking",
      "to": "lesson-tej3-4-networking-ethernet-cable-categories-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-networking",
      "to": "lesson-tej3-4-networking-build-and-test-ethernet-cable-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-computational-engineering-circuit-quest-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-computational-engineering-python-first-steps-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-computational-engineering-finding-documentation-and-asking-for-help-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-computational-engineering-kirchhoff-jupyter-assignment-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-computational-engineering-midterm-circuit-investigation-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-mission-bank-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-mission-packs-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-mission-briefs-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-git-first-save-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-quarto-course-site-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-beginner-breadboard-pi-led-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-platform-offline-usb-kit-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-platform-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-platform-gpio-progression-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-reaction-timer-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-water-sensor-warning-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-water-pump-controller-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-dc-motor-controller-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-automatic-night-light-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-beaglebone-traffic-light-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-linux-alarm-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-capacitor-sound-demo-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-led-strip-controller-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-automotive-relay-trainer-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-salvage-machine-detective-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-missions-physical-computing",
      "to": "lesson-tej3-4-capstone-projects-student-choice-project-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-01-nice-design-process-01-needs-necessities-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-01-nice-design-process-02-investigate-inquire-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-01-nice-design-process-03-create-communicate-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-01-nice-design-process-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-02-digital-design-01-raster-vector-svg-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-02-digital-design-02-vector-geometry-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-02-digital-design-03-logos-lettermarks-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-02-digital-design-05-animation-ui-ux-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-02-digital-design-06-blender-artistic-3d-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-02-digital-design-07-website-ui-ux-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-02-digital-design-animate-your-logo-teacher-guide-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-02-digital-design-animation-showcase-project-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-02-digital-design-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-holiday-ornament-reindeer-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-active-sequence-slides-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-fabrication-planning-worksheet-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-paper-to-inkscape-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-pill-bottle-organizer-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-02-slicing-orientation-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-03-tolerances-functional-parts-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-04-design-challenge-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-05-cnc-digital-machining-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-06-textiles-soft-goods-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-07-other-fabrication-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-accessible-design",
      "to": "lesson-design-fabrication-accessible-design-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-advanced-making-stamp-faux-enamel-jewellery-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-ai-01-capabilities-limits-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-ai-02-evaluate-output-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-ai-03-verify-sources-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-ai-04-reproducible-workflow-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-ai-05-iterate-purposefully-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-ai-06-document-disclose-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-ai-07-ai-design-audit-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-ai-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-communications-technology-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-computer-technology-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-construction-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-exploring-technologies-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-green-industries-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-hairstyling-aesthetics-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-health-care-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-hospitality-tourism-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-manufacturing-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-technological-design-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-applications-transportation-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-advanced-making",
      "to": "lesson-design-fabrication-cad-parametric-modeling-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-culture-land",
      "to": "lesson-design-fabrication-culture-land-based-learning-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-design-process",
      "to": "lesson-design-fabrication-design-process-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-emotions-visual-communication",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-hand-tools-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-laser-cutting-gallery-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-laser-cutting-headphone-stand-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-laser-cutting-turkey-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-logo-design-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-logo-design",
      "to": "lesson-design-fabrication-logo-design-personal-brand-graphic-photopea-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-resources-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-tools-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-tools-leg-builder-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-grade-9-knife-holder-qmd",
      "type": "contains"
    },
    {
      "from": "track-design-fabrication-fabrication-tools",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-00-expectations-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-00-getting-to-know-you-01-identity-listening-communication-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-00-getting-to-know-you-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-00-getting-to-know-you-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-01-measurement-basic-circuits-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-01-number-systems-01-significant-figures-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-01-number-systems-02-powers-of-10-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-01-number-systems-03-scientific-notation-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-01-number-systems-04-engineering-notation-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-01-number-systems-05-metric-prefixes-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-01-number-systems-06-scientific-calculator-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-01-number-systems-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-02-basic-electronics-01-charge-voltage-current-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-02-basic-electronics-02-circuits-opens-shorts-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-02-basic-electronics-03-ohms-law-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-02-basic-electronics-04-power-energy-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-02-basic-electronics-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-03-digital-logic-inputs-01-digital-levels-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-03-digital-logic-inputs-02-switches-floating-inputs-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-03-digital-logic-inputs-03-pull-down-inputs-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-03-digital-logic-inputs-04-pull-up-active-low-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-03-digital-logic-inputs-05-debounce-protection-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-03-digital-logic-inputs-06-circuits-culminating-project-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-03-digital-logic-inputs-06-logic-gates-truth-tables-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-04-microcontrollers-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c01-control-system-anatomy-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c02-open-loop-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c03-closed-loop-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c04-hysteresis-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c05-proportional-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c06-pid-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c07-state-machines-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c08-safety-interlocks-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c09-motion-control-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c10-cnc-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-c11-culminating-project-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-05-control-systems-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-09-linux-operating-systems-01-choosing-a-distribution-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-09-linux-operating-systems-02-install-linux-mint-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-09-linux-operating-systems-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-portfolio",
      "to": "lesson-tej3-4-capstone-equipment-catalogue-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-capstone-platform-data-extension-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-capstone-platform-linux-introduction-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-capstone-platform-software-platform-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-capstone-platform-teacher-preflight-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-portfolio",
      "to": "lesson-tej3-4-capstone-projects-basys3-level-1-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-portfolio",
      "to": "lesson-tej3-4-capstone-projects-beaglebone-black-level-1-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-portfolio",
      "to": "lesson-tej3-4-capstone-projects-xbee-series2-level-1-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-circuits-hands-on-circuit-stations-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-circuits-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-programming-interfacing",
      "to": "lesson-tej3-4-computational-engineering-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-computer-power-parts-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-computer-recovery-crew-pilot-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-cs01-electricity-bridge-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-cs02-parts-baseline-esd-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-cs03-power-connections-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-cs04-ready-to-power-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-cs05-post-firmware-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-cs06-linux-mint-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-cs07-ram-upgrade-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-cs08-benchmark-challenge-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-make-it-print-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-sq01-teardown-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-sq02-fault-stations-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-sq03-storage-expansion-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-sq04-linux-inventory-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-sq05-power-thermal-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-computer-systems",
      "to": "lesson-tej3-4-computer-systems-sq06-repair-reuse-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-portfolio",
      "to": "lesson-tej3-4-curriculum-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-components-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-labs-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-modules-h01-safety-lab-practice-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-modules-h09-series-circuits-a-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-modules-h11-series-parallel-circuits-a-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-electronics-library-projects-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-linux-operating-systems",
      "to": "lesson-tej3-4-linux-operating-systems-offline-kit-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-networking",
      "to": "lesson-tej3-4-networking-index-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-portfolio",
      "to": "lesson-tej3-4-portfolio-portfolio-rubric-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-portfolio",
      "to": "lesson-tej3-4-portfolio-student-checklist-qmd",
      "type": "contains"
    },
    {
      "from": "track-tej-circuits-electronics",
      "to": "lesson-tej3-4-waterloo-engineering-track-index-qmd",
      "type": "contains"
    },
    {
      "from": "lesson-design-fabrication-culture-land-based-learning-grandmother-moon-seasons-qmd",
      "to": "lesson-design-fabrication-culture-land-based-learning-land-lettermark-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-culture-land-based-learning-grandmother-moon-seasons-qmd",
      "to": "lesson-design-fabrication-culture-land-based-learning-land-lettermark-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-design-process-situation-qmd",
      "to": "lesson-design-fabrication-design-process-user-needs-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-design-process-user-needs-qmd",
      "to": "lesson-design-fabrication-design-process-necessities-nice-to-haves-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-design-process-necessities-nice-to-haves-qmd",
      "to": "lesson-design-fabrication-design-process-rank-priorities-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-design-process-rank-priorities-qmd",
      "to": "lesson-design-fabrication-design-process-investigate-inquire-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-design-process-investigate-inquire-qmd",
      "to": "lesson-design-fabrication-design-process-create-communicate-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-design-process-create-communicate-qmd",
      "to": "lesson-design-fabrication-design-process-evaluate-repeat-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-fear-anxiety-qmd",
      "to": "lesson-design-fabrication-emotions-anger-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-fear-anxiety-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-fear-anxiety-qmd",
      "to": "lesson-design-fabrication-emotions-anger-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-anger-qmd",
      "to": "lesson-design-fabrication-emotions-disgust-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-anger-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-anger-qmd",
      "to": "lesson-design-fabrication-emotions-disgust-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-disgust-qmd",
      "to": "lesson-design-fabrication-emotions-envy-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-disgust-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-disgust-qmd",
      "to": "lesson-design-fabrication-emotions-envy-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-envy-qmd",
      "to": "lesson-design-fabrication-emotions-jealousy-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-envy-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-envy-qmd",
      "to": "lesson-design-fabrication-emotions-jealousy-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-jealousy-qmd",
      "to": "lesson-design-fabrication-emotions-guilt-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-jealousy-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-jealousy-qmd",
      "to": "lesson-design-fabrication-emotions-guilt-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-guilt-qmd",
      "to": "lesson-design-fabrication-emotions-shame-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-guilt-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-guilt-qmd",
      "to": "lesson-design-fabrication-emotions-shame-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-shame-qmd",
      "to": "lesson-design-fabrication-emotions-happiness-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-shame-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-shame-qmd",
      "to": "lesson-design-fabrication-emotions-happiness-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-happiness-qmd",
      "to": "lesson-design-fabrication-emotions-love-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-happiness-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-happiness-qmd",
      "to": "lesson-design-fabrication-emotions-love-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-love-qmd",
      "to": "lesson-design-fabrication-emotions-sadness-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-love-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-love-qmd",
      "to": "lesson-design-fabrication-emotions-sadness-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-emotions-sadness-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-nameplate-text-photopea-qmd",
      "to": "lesson-design-fabrication-logo-design-rough-sketch-to-svg-photopea-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-logo-design-nameplate-text-photopea-qmd",
      "to": "lesson-design-fabrication-accessible-design-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-nameplate-text-photopea-qmd",
      "to": "lesson-design-fabrication-design-process-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-nameplate-text-photopea-qmd",
      "to": "lesson-design-fabrication-logo-design-rough-sketch-to-svg-photopea-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-nameplate-text-photopea-qmd",
      "to": "lesson-design-fabrication-logo-design-03-combine-logo-nameplate-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-rough-sketch-to-svg-photopea-qmd",
      "to": "lesson-design-fabrication-logo-design-02b-advanced-multilayer-tracing-photopea-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-logo-design-rough-sketch-to-svg-photopea-qmd",
      "to": "lesson-design-fabrication-logo-design-02b-advanced-multilayer-tracing-photopea-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-02b-advanced-multilayer-tracing-photopea-qmd",
      "to": "lesson-design-fabrication-logo-design-03-combine-logo-nameplate-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-logo-design-02b-advanced-multilayer-tracing-photopea-qmd",
      "to": "lesson-design-fabrication-logo-design-03-combine-logo-nameplate-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-03-combine-logo-nameplate-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-logo-design-03-combine-logo-nameplate-qmd",
      "to": "lesson-design-fabrication-logo-design-rough-sketch-to-svg-photopea-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-03-combine-logo-nameplate-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "to": "lesson-design-fabrication-logo-design-nameplate-text-photopea-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "to": "lesson-design-fabrication-logo-design-rough-sketch-to-svg-photopea-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "to": "lesson-design-fabrication-logo-design-02b-advanced-multilayer-tracing-photopea-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "to": "lesson-design-fabrication-logo-design-personal-brand-graphic-photopea-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-accessible-design-access-and-alt-text-qmd",
      "to": "lesson-design-fabrication-accessible-design-fonts-and-text-effects-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-accessible-design-fonts-and-text-effects-qmd",
      "to": "lesson-design-fabrication-accessible-design-understanding-colour-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-accessible-design-understanding-colour-qmd",
      "to": "lesson-design-fabrication-accessible-design-contrast-and-output-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-02-make-it-stand-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-02-make-it-stand-qmd",
      "to": "lesson-design-fabrication-tools-leg-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-02-make-it-stand-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-fabrication-planning-worksheet-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-02-make-it-stand-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-paper-to-inkscape-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-02-make-it-stand-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-02-make-it-stand-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-fabrication-planning-worksheet-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-paper-to-inkscape-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-assembly-adhesives-finishing-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-assembly-adhesives-finishing-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-assembly-adhesives-finishing-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-08-capstone-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-08-capstone-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-08-capstone-qmd",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-cad-parametric-modeling-phone-holder-design-qmd",
      "to": "lesson-design-fabrication-cad-parametric-modeling-introduction-to-cad-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-cad-parametric-modeling-phone-holder-design-qmd",
      "to": "lesson-design-fabrication-design-process-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-cad-parametric-modeling-phone-holder-design-qmd",
      "to": "lesson-design-fabrication-cad-parametric-modeling-introduction-to-cad-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-cad-parametric-modeling-introduction-to-cad-qmd",
      "to": "lesson-design-fabrication-hand-tools-tools-machines-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-cad-parametric-modeling-introduction-to-cad-qmd",
      "to": "lesson-design-fabrication-hand-tools-tools-machines-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-hand-tools-tools-machines-qmd",
      "to": "lesson-design-fabrication-hand-tools-phone-holder-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-hand-tools-tools-machines-qmd",
      "to": "lesson-design-fabrication-hand-tools-phone-holder-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-hand-tools-phone-holder-qmd",
      "to": "lesson-design-fabrication-advanced-making-stamp-faux-enamel-jewellery-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-logo-stamp-mission-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-blender-stamp-handle-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-02-slicing-orientation-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-logo-stamp-mission-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-tinkercad-logo-stamp-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-logo-stamp-mission-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-tinkercad-logo-stamp-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-logo-stamp-mission-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-onshape-logo-stamp-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-logo-stamp-mission-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-logo-stamp-mission-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-tinkercad-faux-enamel-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-tinkercad-logo-stamp-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-onshape-logo-stamp-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-tinkercad-logo-stamp-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-tinkercad-logo-stamp-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-onshape-logo-stamp-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-onshape-logo-stamp-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-blender-stamp-handle-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-onshape-logo-stamp-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-blender-stamp-handle-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-tinkercad-faux-enamel-logo-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-blender-stamp-handle-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-logo-stamp-mission-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-tinkercad-faux-enamel-logo-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-faux-enamel-pin-jewellery-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-tinkercad-faux-enamel-logo-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-tinkercad-faux-enamel-logo-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-onshape-logo-stamp-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-tinkercad-faux-enamel-logo-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-faux-enamel-pin-jewellery-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-faux-enamel-pin-jewellery-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-faux-enamel-pin-jewellery-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-02-slicing-orientation-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-faux-enamel-pin-jewellery-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-03-tolerances-functional-parts-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-portfolio-index-qmd",
      "to": "lesson-tej3-4-portfolio-student-checklist-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-portfolio-index-qmd",
      "to": "lesson-tej3-4-portfolio-portfolio-rubric-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-schematic-basics-qmd",
      "to": "lesson-tej3-4-electronics-library-components-resistors-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-resistors-qmd",
      "to": "lesson-tej3-4-electronics-library-components-capacitors-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-capacitors-qmd",
      "to": "lesson-tej3-4-electronics-library-components-rc-charge-discharge-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-capacitors-qmd",
      "to": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-capacitors-qmd",
      "to": "lesson-tej3-4-electronics-library-components-rc-charge-discharge-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-rc-charge-discharge-qmd",
      "to": "lesson-tej3-4-electronics-library-components-rc-time-constant-design-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-rc-charge-discharge-qmd",
      "to": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-rc-charge-discharge-qmd",
      "to": "lesson-tej3-4-electronics-library-components-rc-time-constant-design-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-rc-time-constant-design-qmd",
      "to": "lesson-tej3-4-electronics-library-components-diodes-leds-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-rc-time-constant-design-qmd",
      "to": "lesson-tej3-4-electronics-library-components-diodes-leds-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-rc-time-constant-design-qmd",
      "to": "lesson-tej3-4-electronics-library-components-transistors-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-rc-time-constant-design-qmd",
      "to": "lesson-tej3-4-electronics-library-components-op-amps-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-diodes-leds-qmd",
      "to": "lesson-tej3-4-electronics-library-components-transistors-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-transistors-qmd",
      "to": "lesson-tej3-4-electronics-library-components-op-amps-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-op-amps-qmd",
      "to": "lesson-tej3-4-circuits-parallel-circuits-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-circuits-parallel-circuits-qmd",
      "to": "lesson-tej3-4-circuits-series-circuits-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-circuits-parallel-circuits-qmd",
      "to": "lesson-tej3-4-circuits-series-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-parallel-circuits-qmd",
      "to": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-series-circuits-qmd",
      "to": "lesson-tej3-4-circuits-series-parallel-circuits-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-circuits-series-circuits-qmd",
      "to": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-series-parallel-circuits-qmd",
      "to": "lesson-tej3-4-circuits-kirchhoffs-laws-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-circuits-series-parallel-circuits-qmd",
      "to": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-kirchhoffs-laws-qmd",
      "to": "lesson-tej3-4-circuits-linear-algebra-circuits-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-circuits-kirchhoffs-laws-qmd",
      "to": "lesson-tej3-4-computational-engineering-kirchhoff-jupyter-assignment-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-kirchhoffs-laws-qmd",
      "to": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-linear-algebra-circuits-qmd",
      "to": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-circuits-linear-algebra-circuits-qmd",
      "to": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "to": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "to": "lesson-tej3-4-circuits-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-safe-opening-and-parts-index-qmd",
      "to": "lesson-tej3-4-computer-systems-usb-and-cable-management-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-choosing-a-distribution-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-install-linux-mint-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-install-linux-mint-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-explore-linux-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-explore-linux-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-know-your-computer-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-know-your-computer-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-files-terminal-permissions-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-files-terminal-permissions-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-git-version-control-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-git-version-control-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-quarto-website-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-git-version-control-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-quarto-website-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-quarto-website-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-publish-github-pages-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-quarto-website-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-publish-github-pages-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-publish-github-pages-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-python-data-logging-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-python-data-logging-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-python-analysis-curve-fitting-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-python-data-logging-qmd",
      "to": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-python-data-logging-qmd",
      "to": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-python-analysis-curve-fitting-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-networking-ssh-tmux-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-python-analysis-curve-fitting-qmd",
      "to": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-networking-ssh-tmux-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-power-and-raspberry-pi-bridge-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-networking-how-wifi-and-ethernet-connect-index-qmd",
      "to": "lesson-tej3-4-networking-ethernet-cable-categories-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-networking-ethernet-cable-categories-index-qmd",
      "to": "lesson-tej3-4-networking-build-and-test-ethernet-cable-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "to": "lesson-tej3-4-computational-engineering-circuit-quest-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "to": "lesson-tej3-4-computational-engineering-python-first-steps-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "to": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "to": "lesson-tej3-4-computational-engineering-circuit-quest-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "to": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "to": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-circuit-quest-qmd",
      "to": "lesson-tej3-4-computational-engineering-python-first-steps-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-circuit-quest-qmd",
      "to": "lesson-tej3-4-computational-engineering-midterm-circuit-investigation-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-python-first-steps-qmd",
      "to": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "to": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "to": "lesson-tej3-4-computational-engineering-finding-documentation-and-asking-for-help-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "to": "lesson-tej3-4-computational-engineering-finding-documentation-and-asking-for-help-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "to": "lesson-tej3-4-computational-engineering-python-first-steps-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "to": "lesson-tej3-4-computational-engineering-kirchhoff-jupyter-assignment-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "to": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "to": "lesson-tej3-4-computational-engineering-finding-documentation-and-asking-for-help-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-finding-documentation-and-asking-for-help-qmd",
      "to": "lesson-tej3-4-computational-engineering-kirchhoff-jupyter-assignment-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-kirchhoff-jupyter-assignment-qmd",
      "to": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-kirchhoff-jupyter-assignment-qmd",
      "to": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-kirchhoff-jupyter-assignment-qmd",
      "to": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "to": "lesson-tej3-4-computational-engineering-midterm-circuit-investigation-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "to": "lesson-tej3-4-computational-engineering-finding-documentation-and-asking-for-help-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "to": "lesson-tej3-4-computational-engineering-python-first-steps-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "to": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "to": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-midterm-circuit-investigation-qmd",
      "to": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-midterm-circuit-investigation-qmd",
      "to": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-mission-bank-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-mission-bank-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-equipment-catalogue-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-beginner-breadboard-pi-led-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-git-first-save-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-quarto-course-site-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-platform-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-platform-gpio-progression-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-water-sensor-warning-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-water-pump-controller-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-automatic-night-light-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-dc-motor-controller-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-beaglebone-traffic-light-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-student-choice-project-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-reaction-timer-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-led-strip-controller-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-salvage-machine-detective-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-linux-alarm-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-capacitor-sound-demo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-index-qmd",
      "to": "lesson-tej3-4-capstone-projects-automotive-relay-trainer-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-mission-packs-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-mission-briefs-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-mission-packs-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-git-first-save-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-quarto-course-site-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-equipment-catalogue-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-publish-github-pages-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-portfolio-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-computational-engineering-python-first-steps-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-platform-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-platform-gpio-progression-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-reaction-timer-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-beaglebone-traffic-light-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-linux-alarm-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-networking-build-and-test-ethernet-cable-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-beginner-breadboard-pi-led-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-beaglebone-black-level-1-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-basys3-level-1-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-xbee-series2-level-1-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-circuits-hands-on-circuit-stations-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-water-sensor-warning-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-automatic-night-light-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-water-pump-controller-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-platform-data-extension-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-dc-motor-controller-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-salvage-machine-detective-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-capacitor-sound-demo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-led-strip-controller-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-bank-qmd",
      "to": "lesson-tej3-4-capstone-projects-automotive-relay-trainer-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-packs-qmd",
      "to": "lesson-tej3-4-capstone-mission-briefs-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-mission-briefs-qmd",
      "to": "lesson-tej3-4-capstone-projects-git-first-save-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-git-first-save-qmd",
      "to": "lesson-tej3-4-capstone-projects-quarto-course-site-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-git-first-save-qmd",
      "to": "lesson-tej3-4-capstone-projects-quarto-course-site-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-git-first-save-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-git-version-control-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-quarto-course-site-qmd",
      "to": "lesson-tej3-4-capstone-projects-beginner-breadboard-pi-led-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-quarto-course-site-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-quarto-website-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-beginner-breadboard-pi-led-qmd",
      "to": "lesson-tej3-4-capstone-platform-offline-usb-kit-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-beginner-breadboard-pi-led-qmd",
      "to": "lesson-tej3-4-capstone-platform-offline-usb-kit-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-beginner-breadboard-pi-led-qmd",
      "to": "lesson-tej3-4-capstone-platform-gpio-progression-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-beginner-breadboard-pi-led-qmd",
      "to": "lesson-tej3-4-capstone-projects-reaction-timer-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-offline-usb-kit-qmd",
      "to": "lesson-tej3-4-capstone-platform-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-index-qmd",
      "to": "lesson-tej3-4-capstone-platform-gpio-progression-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-index-qmd",
      "to": "lesson-tej3-4-capstone-platform-offline-usb-kit-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-index-qmd",
      "to": "lesson-tej3-4-capstone-platform-linux-introduction-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-index-qmd",
      "to": "lesson-tej3-4-capstone-platform-gpio-progression-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-index-qmd",
      "to": "lesson-tej3-4-capstone-platform-software-platform-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-index-qmd",
      "to": "lesson-tej3-4-capstone-platform-data-extension-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-gpio-progression-qmd",
      "to": "lesson-tej3-4-capstone-projects-reaction-timer-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-reaction-timer-qmd",
      "to": "lesson-tej3-4-capstone-projects-water-sensor-warning-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-water-sensor-warning-qmd",
      "to": "lesson-tej3-4-capstone-projects-water-pump-controller-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-water-sensor-warning-qmd",
      "to": "lesson-tej3-4-capstone-projects-water-pump-controller-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-water-pump-controller-qmd",
      "to": "lesson-tej3-4-capstone-projects-dc-motor-controller-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-dc-motor-controller-qmd",
      "to": "lesson-tej3-4-capstone-projects-automatic-night-light-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-dc-motor-controller-qmd",
      "to": "lesson-tej3-4-capstone-projects-water-pump-controller-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-automatic-night-light-qmd",
      "to": "lesson-tej3-4-capstone-projects-beaglebone-traffic-light-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-beaglebone-traffic-light-qmd",
      "to": "lesson-tej3-4-capstone-projects-linux-alarm-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-linux-alarm-qmd",
      "to": "lesson-tej3-4-capstone-projects-capacitor-sound-demo-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-capacitor-sound-demo-qmd",
      "to": "lesson-tej3-4-capstone-projects-led-strip-controller-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-led-strip-controller-qmd",
      "to": "lesson-tej3-4-capstone-projects-automotive-relay-trainer-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-automotive-relay-trainer-qmd",
      "to": "lesson-tej3-4-capstone-projects-salvage-machine-detective-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-salvage-machine-detective-qmd",
      "to": "lesson-tej3-4-capstone-projects-student-choice-project-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-design-process-evaluate-repeat-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-01-needs-necessities-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-01-needs-necessities-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-02-investigate-inquire-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-01-needs-necessities-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-02-investigate-inquire-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-02-investigate-inquire-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-03-create-communicate-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-02-investigate-inquire-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-03-create-communicate-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-03-create-communicate-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-03-create-communicate-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "to": "lesson-design-fabrication-02-digital-design-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-index-qmd",
      "to": "lesson-design-fabrication-design-process-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "to": "lesson-design-fabrication-02-digital-design-01-raster-vector-svg-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-01-raster-vector-svg-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-01-raster-vector-svg-qmd",
      "to": "lesson-design-fabrication-02-digital-design-05-animation-ui-ux-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-01-raster-vector-svg-qmd",
      "to": "lesson-design-fabrication-02-digital-design-02-vector-geometry-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-02-vector-geometry-qmd",
      "to": "lesson-design-fabrication-02-digital-design-03-logos-lettermarks-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-02-vector-geometry-qmd",
      "to": "lesson-design-fabrication-02-digital-design-03-logos-lettermarks-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-03-logos-lettermarks-qmd",
      "to": "lesson-design-fabrication-logo-design-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-03-logos-lettermarks-qmd",
      "to": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "to": "lesson-design-fabrication-02-digital-design-05-animation-ui-ux-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "to": "lesson-design-fabrication-02-digital-design-05-animation-ui-ux-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-05-animation-ui-ux-qmd",
      "to": "lesson-design-fabrication-02-digital-design-animate-your-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-05-animation-ui-ux-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-05-animation-ui-ux-qmd",
      "to": "lesson-design-fabrication-02-digital-design-06-blender-artistic-3d-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-06-blender-artistic-3d-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-06-blender-artistic-3d-qmd",
      "to": "lesson-design-fabrication-02-digital-design-07-website-ui-ux-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-06-blender-artistic-3d-qmd",
      "to": "lesson-design-fabrication-02-digital-design-07-website-ui-ux-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-07-website-ui-ux-qmd",
      "to": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-07-website-ui-ux-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-07-website-ui-ux-qmd",
      "to": "lesson-design-fabrication-02-digital-design-animate-your-logo-teacher-guide-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-animate-your-logo-teacher-guide-qmd",
      "to": "lesson-design-fabrication-02-digital-design-animate-your-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-animate-your-logo-teacher-guide-qmd",
      "to": "lesson-design-fabrication-02-digital-design-animation-showcase-project-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-animation-showcase-project-qmd",
      "to": "lesson-design-fabrication-02-digital-design-animate-your-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-animation-showcase-project-qmd",
      "to": "lesson-design-fabrication-02-digital-design-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-01-raster-vector-svg-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-02-vector-geometry-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-03-logos-lettermarks-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-05-animation-ui-ux-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-animate-your-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-06-blender-artistic-3d-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-07-website-ui-ux-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-08-capstone-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-holiday-ornament-reindeer-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-holiday-ornament-reindeer-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-holiday-ornament-reindeer-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-design-process-evaluate-repeat-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-tools-leg-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-pill-bottle-organizer-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-assembly-adhesives-finishing-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-08-capstone-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-active-sequence-slides-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-active-sequence-slides-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-fabrication-planning-worksheet-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-fabrication-planning-worksheet-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-fabrication-planning-worksheet-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-paper-to-inkscape-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-active-sequence-slides-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-pill-bottle-organizer-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-paper-to-inkscape-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-paper-to-inkscape-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-fabrication-planning-worksheet-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-paper-to-inkscape-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-paper-to-inkscape-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-paper-to-inkscape-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-pill-bottle-organizer-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-pill-bottle-organizer-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-pill-bottle-organizer-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-pill-bottle-organizer-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-pill-bottle-organizer-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-fabrication-planning-worksheet-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-faux-enamel-pin-jewellery-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-02-slicing-orientation-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-02-slicing-orientation-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-03-tolerances-functional-parts-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-02-slicing-orientation-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-03-tolerances-functional-parts-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-03-tolerances-functional-parts-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-04-design-challenge-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-03-tolerances-functional-parts-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-04-design-challenge-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-04-design-challenge-qmd",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-04-design-challenge-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-04-design-challenge-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-01-additive-cad-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-logo-stamp-mission-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-02-slicing-orientation-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-03-tolerances-functional-parts-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-tinkercad-logo-stamp-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-onshape-logo-stamp-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-blender-stamp-handle-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-tinkercad-faux-enamel-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-faux-enamel-pin-jewellery-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-04-design-challenge-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "to": "lesson-design-fabrication-05-cnc-digital-machining-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-05-cnc-digital-machining-index-qmd",
      "to": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-05-cnc-digital-machining-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-05-cnc-digital-machining-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-05-cnc-digital-machining-index-qmd",
      "to": "lesson-design-fabrication-06-textiles-soft-goods-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-06-textiles-soft-goods-index-qmd",
      "to": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-06-textiles-soft-goods-index-qmd",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-06-textiles-soft-goods-index-qmd",
      "to": "lesson-design-fabrication-07-other-fabrication-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-07-other-fabrication-index-qmd",
      "to": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-07-other-fabrication-index-qmd",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-accessible-design-contrast-and-output-qmd",
      "to": "lesson-design-fabrication-accessible-design-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-accessible-design-index-qmd",
      "to": "lesson-design-fabrication-accessible-design-access-and-alt-text-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-accessible-design-index-qmd",
      "to": "lesson-design-fabrication-accessible-design-fonts-and-text-effects-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-accessible-design-index-qmd",
      "to": "lesson-design-fabrication-accessible-design-understanding-colour-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-accessible-design-index-qmd",
      "to": "lesson-design-fabrication-accessible-design-contrast-and-output-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "to": "lesson-design-fabrication-advanced-making-stamp-faux-enamel-jewellery-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-07-other-fabrication-index-qmd",
      "to": "lesson-design-fabrication-ai-01-capabilities-limits-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-ai-01-capabilities-limits-qmd",
      "to": "lesson-design-fabrication-ai-02-evaluate-output-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-01-capabilities-limits-qmd",
      "to": "lesson-design-fabrication-ai-02-evaluate-output-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-ai-02-evaluate-output-qmd",
      "to": "lesson-design-fabrication-ai-03-verify-sources-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-02-evaluate-output-qmd",
      "to": "lesson-design-fabrication-ai-03-verify-sources-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-ai-03-verify-sources-qmd",
      "to": "lesson-design-fabrication-ai-04-reproducible-workflow-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-03-verify-sources-qmd",
      "to": "lesson-design-fabrication-ai-04-reproducible-workflow-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-ai-04-reproducible-workflow-qmd",
      "to": "lesson-design-fabrication-ai-05-iterate-purposefully-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-04-reproducible-workflow-qmd",
      "to": "lesson-design-fabrication-ai-05-iterate-purposefully-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-ai-05-iterate-purposefully-qmd",
      "to": "lesson-design-fabrication-ai-06-document-disclose-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-05-iterate-purposefully-qmd",
      "to": "lesson-design-fabrication-ai-06-document-disclose-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-ai-06-document-disclose-qmd",
      "to": "lesson-design-fabrication-ai-07-ai-design-audit-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-06-document-disclose-qmd",
      "to": "lesson-design-fabrication-ai-07-ai-design-audit-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-ai-07-ai-design-audit-qmd",
      "to": "lesson-design-fabrication-02-digital-design-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-07-ai-design-audit-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-07-ai-design-audit-qmd",
      "to": "lesson-design-fabrication-ai-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-ai-index-qmd",
      "to": "lesson-design-fabrication-ai-01-capabilities-limits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-index-qmd",
      "to": "lesson-design-fabrication-ai-02-evaluate-output-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-index-qmd",
      "to": "lesson-design-fabrication-ai-03-verify-sources-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-index-qmd",
      "to": "lesson-design-fabrication-ai-04-reproducible-workflow-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-index-qmd",
      "to": "lesson-design-fabrication-ai-05-iterate-purposefully-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-index-qmd",
      "to": "lesson-design-fabrication-ai-06-document-disclose-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-index-qmd",
      "to": "lesson-design-fabrication-ai-07-ai-design-audit-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-ai-index-qmd",
      "to": "lesson-design-fabrication-applications-communications-technology-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-communications-technology-index-qmd",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-communications-technology-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-communications-technology-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-communications-technology-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-communications-technology-index-qmd",
      "to": "lesson-design-fabrication-applications-computer-technology-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-computer-technology-index-qmd",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-computer-technology-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-03-tolerances-functional-parts-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-computer-technology-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-computer-technology-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-04-design-challenge-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-computer-technology-index-qmd",
      "to": "lesson-design-fabrication-applications-construction-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-construction-index-qmd",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-construction-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-construction-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-construction-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-construction-index-qmd",
      "to": "lesson-design-fabrication-applications-exploring-technologies-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-exploring-technologies-index-qmd",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-exploring-technologies-index-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-exploring-technologies-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-exploring-technologies-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-exploring-technologies-index-qmd",
      "to": "lesson-design-fabrication-applications-green-industries-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-green-industries-index-qmd",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-green-industries-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-green-industries-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-02-investigate-inquire-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-green-industries-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-green-industries-index-qmd",
      "to": "lesson-design-fabrication-applications-hairstyling-aesthetics-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-hairstyling-aesthetics-index-qmd",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-hairstyling-aesthetics-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-hairstyling-aesthetics-index-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-hairstyling-aesthetics-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-01-needs-necessities-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-hairstyling-aesthetics-index-qmd",
      "to": "lesson-design-fabrication-applications-health-care-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-health-care-index-qmd",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-health-care-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-04-layout-typography-colour-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-health-care-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-03-create-communicate-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-health-care-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-01-needs-necessities-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-health-care-index-qmd",
      "to": "lesson-design-fabrication-applications-hospitality-tourism-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-hospitality-tourism-index-qmd",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-hospitality-tourism-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-02-make-it-stand-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-hospitality-tourism-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-02-investigate-inquire-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-hospitality-tourism-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-hospitality-tourism-index-qmd",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-index-qmd",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-index-qmd",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-index-qmd",
      "to": "lesson-design-fabrication-applications-technological-design-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-index-qmd",
      "to": "lesson-design-fabrication-applications-manufacturing-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-index-qmd",
      "to": "lesson-design-fabrication-applications-transportation-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-index-qmd",
      "to": "lesson-design-fabrication-applications-manufacturing-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-manufacturing-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-manufacturing-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-07-wall-bench-module-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-manufacturing-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-manufacturing-index-qmd",
      "to": "lesson-design-fabrication-applications-technological-design-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-technological-design-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-04-prototype-evaluate-iterate-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-technological-design-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-04-material-fit-calibration-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-technological-design-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-05-assemblies-hybrid-fabrication-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-technological-design-index-qmd",
      "to": "lesson-design-fabrication-applications-transportation-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-applications-transportation-index-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-transportation-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-03-measure-place-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-transportation-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-02-vector-geometry-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-advanced-making-stamp-faux-enamel-jewellery-qmd",
      "to": "lesson-design-fabrication-cad-parametric-modeling-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-cad-parametric-modeling-index-qmd",
      "to": "lesson-design-fabrication-cad-parametric-modeling-phone-holder-design-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-cad-parametric-modeling-index-qmd",
      "to": "lesson-design-fabrication-cad-parametric-modeling-introduction-to-cad-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-cad-parametric-modeling-index-qmd",
      "to": "lesson-design-fabrication-hand-tools-tools-machines-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-cad-parametric-modeling-index-qmd",
      "to": "lesson-design-fabrication-hand-tools-phone-holder-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-culture-land-based-learning-land-lettermark-qmd",
      "to": "lesson-design-fabrication-culture-land-based-learning-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-01-nice-design-process-index-qmd",
      "to": "lesson-design-fabrication-design-process-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-sadness-qmd",
      "to": "lesson-design-fabrication-emotions-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-emotions-index-qmd",
      "to": "lesson-design-fabrication-logo-design-personal-brand-graphic-photopea-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-applications-transportation-index-qmd",
      "to": "lesson-design-fabrication-hand-tools-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-hand-tools-index-qmd",
      "to": "lesson-design-fabrication-cad-parametric-modeling-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-hand-tools-index-qmd",
      "to": "lesson-design-fabrication-hand-tools-tools-machines-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-hand-tools-index-qmd",
      "to": "lesson-design-fabrication-hand-tools-phone-holder-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-hand-tools-index-qmd",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-index-qmd",
      "to": "lesson-design-fabrication-laser-cutting-gallery-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-gallery-qmd",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-gallery-qmd",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-gallery-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-gallery-qmd",
      "to": "lesson-design-fabrication-laser-cutting-turkey-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-gallery-qmd",
      "to": "lesson-design-fabrication-laser-cutting-headphone-stand-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-gallery-qmd",
      "to": "lesson-design-fabrication-laser-cutting-headphone-stand-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-headphone-stand-qmd",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-headphone-stand-qmd",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-tools-leg-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-grade-9-knife-holder-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-index-qmd",
      "to": "lesson-design-fabrication-laser-cutting-turkey-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-turkey-qmd",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-02-digital-design-index-qmd",
      "to": "lesson-design-fabrication-logo-design-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-logo-design-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-01-name-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-index-qmd",
      "to": "lesson-design-fabrication-logo-design-personal-brand-graphic-photopea-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-index-qmd",
      "to": "lesson-design-fabrication-02-digital-design-animate-your-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-index-qmd",
      "to": "lesson-design-fabrication-logo-design-personal-brand-graphic-photopea-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-logo-design-personal-brand-graphic-photopea-qmd",
      "to": "lesson-design-fabrication-02-digital-design-animate-your-logo-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-logo-design-personal-brand-graphic-photopea-qmd",
      "to": "lesson-design-fabrication-accessible-design-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-laser-cutting-turkey-qmd",
      "to": "lesson-design-fabrication-resources-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-resources-index-qmd",
      "to": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-resources-index-qmd",
      "to": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-resources-reverse-engineer-improve-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-resources-work-in-progress-index-qmd",
      "to": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "to": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "to": "lesson-design-fabrication-01-nice-design-process-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "to": "lesson-design-fabrication-05-cnc-digital-machining-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "to": "lesson-design-fabrication-03-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "to": "lesson-design-fabrication-04-3d-printing-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "to": "lesson-design-fabrication-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "to": "lesson-design-fabrication-applications-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-systems-design-fabrication-track-index-qmd",
      "to": "lesson-design-fabrication-tools-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-tools-index-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-tools-index-qmd",
      "to": "lesson-design-fabrication-tools-leg-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-tools-index-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-tools-index-qmd",
      "to": "lesson-design-fabrication-tools-leg-builder-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-tools-leg-builder-index-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-tools-leg-builder-index-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-tools-leg-builder-index-qmd",
      "to": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-tools-plate-builder-index-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-grade-9-knife-holder-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-design-fabrication-tools-tool-organizer-gallery-grade-9-knife-holder-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-tools-tool-organizer-gallery-grade-9-knife-holder-qmd",
      "to": "lesson-design-fabrication-laser-cutting-gallery-qmd",
      "type": "related"
    },
    {
      "from": "lesson-design-fabrication-tools-tool-organizer-gallery-grade-9-knife-holder-qmd",
      "to": "lesson-design-fabrication-tools-tool-organizer-gallery-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-circuits-tinkercad-circuits-qmd",
      "to": "lesson-tej3-4-00-expectations-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-00-expectations-index-qmd",
      "to": "lesson-tej3-4-00-getting-to-know-you-01-identity-listening-communication-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-00-getting-to-know-you-01-identity-listening-communication-qmd",
      "to": "lesson-tej3-4-00-expectations-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-00-getting-to-know-you-01-identity-listening-communication-qmd",
      "to": "lesson-tej3-4-00-getting-to-know-you-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-00-getting-to-know-you-index-qmd",
      "to": "lesson-tej3-4-00-expectations-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-00-getting-to-know-you-index-qmd",
      "to": "lesson-tej3-4-00-getting-to-know-you-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-00-getting-to-know-you-qmd",
      "to": "lesson-tej3-4-00-expectations-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-00-getting-to-know-you-qmd",
      "to": "lesson-tej3-4-01-measurement-basic-circuits-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-01-measurement-basic-circuits-qmd",
      "to": "lesson-tej3-4-01-number-systems-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-01-measurement-basic-circuits-qmd",
      "to": "lesson-tej3-4-01-number-systems-01-significant-figures-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-01-significant-figures-qmd",
      "to": "lesson-tej3-4-01-number-systems-02-powers-of-10-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-02-powers-of-10-qmd",
      "to": "lesson-tej3-4-01-number-systems-03-scientific-notation-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-03-scientific-notation-qmd",
      "to": "lesson-tej3-4-01-number-systems-04-engineering-notation-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-04-engineering-notation-qmd",
      "to": "lesson-tej3-4-01-number-systems-05-metric-prefixes-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-05-metric-prefixes-qmd",
      "to": "lesson-tej3-4-01-number-systems-06-scientific-calculator-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-06-scientific-calculator-qmd",
      "to": "lesson-tej3-4-01-number-systems-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-index-qmd",
      "to": "lesson-tej3-4-01-number-systems-01-significant-figures-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-index-qmd",
      "to": "lesson-tej3-4-01-number-systems-02-powers-of-10-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-index-qmd",
      "to": "lesson-tej3-4-01-number-systems-06-scientific-calculator-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-index-qmd",
      "to": "lesson-tej3-4-01-number-systems-03-scientific-notation-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-index-qmd",
      "to": "lesson-tej3-4-01-number-systems-04-engineering-notation-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-index-qmd",
      "to": "lesson-tej3-4-01-number-systems-05-metric-prefixes-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-01-number-systems-index-qmd",
      "to": "lesson-tej3-4-02-basic-electronics-01-charge-voltage-current-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-02-basic-electronics-01-charge-voltage-current-qmd",
      "to": "lesson-tej3-4-02-basic-electronics-02-circuits-opens-shorts-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-02-basic-electronics-02-circuits-opens-shorts-qmd",
      "to": "lesson-tej3-4-02-basic-electronics-03-ohms-law-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-02-basic-electronics-03-ohms-law-qmd",
      "to": "lesson-tej3-4-02-basic-electronics-04-power-energy-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-02-basic-electronics-04-power-energy-qmd",
      "to": "lesson-tej3-4-02-basic-electronics-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-02-basic-electronics-index-qmd",
      "to": "lesson-tej3-4-02-basic-electronics-01-charge-voltage-current-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-02-basic-electronics-index-qmd",
      "to": "lesson-tej3-4-02-basic-electronics-02-circuits-opens-shorts-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-02-basic-electronics-index-qmd",
      "to": "lesson-tej3-4-02-basic-electronics-03-ohms-law-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-02-basic-electronics-index-qmd",
      "to": "lesson-tej3-4-02-basic-electronics-04-power-energy-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-02-basic-electronics-index-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-01-digital-levels-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-01-digital-levels-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-02-switches-floating-inputs-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-02-switches-floating-inputs-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-03-pull-down-inputs-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-03-pull-down-inputs-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-04-pull-up-active-low-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-04-pull-up-active-low-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-05-debounce-protection-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-05-debounce-protection-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-06-circuits-culminating-project-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-06-circuits-culminating-project-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-06-logic-gates-truth-tables-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-06-logic-gates-truth-tables-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-05-debounce-protection-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-06-logic-gates-truth-tables-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-06-circuits-culminating-project-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-06-logic-gates-truth-tables-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-01-digital-levels-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-02-switches-floating-inputs-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-03-pull-down-inputs-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-04-pull-up-active-low-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-05-debounce-protection-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-06-logic-gates-truth-tables-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-06-circuits-culminating-project-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "to": "lesson-tej3-4-curriculum-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "to": "lesson-tej3-4-computer-systems-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "to": "lesson-tej3-4-04-microcontrollers-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-04-microcontrollers-index-qmd",
      "to": "lesson-tej3-4-curriculum-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-04-microcontrollers-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c01-control-system-anatomy-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c01-control-system-anatomy-qmd",
      "to": "lesson-tej3-4-05-control-systems-c02-open-loop-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c02-open-loop-qmd",
      "to": "lesson-tej3-4-05-control-systems-c03-closed-loop-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c03-closed-loop-qmd",
      "to": "lesson-tej3-4-05-control-systems-c04-hysteresis-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c04-hysteresis-qmd",
      "to": "lesson-tej3-4-05-control-systems-c05-proportional-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c05-proportional-qmd",
      "to": "lesson-tej3-4-05-control-systems-c06-pid-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c06-pid-qmd",
      "to": "lesson-tej3-4-05-control-systems-c07-state-machines-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c07-state-machines-qmd",
      "to": "lesson-tej3-4-05-control-systems-c08-safety-interlocks-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c08-safety-interlocks-qmd",
      "to": "lesson-tej3-4-05-control-systems-c09-motion-control-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c09-motion-control-qmd",
      "to": "lesson-tej3-4-05-control-systems-c10-cnc-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c10-cnc-qmd",
      "to": "lesson-design-fabrication-laser-cutting-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c10-cnc-qmd",
      "to": "lesson-tej3-4-05-control-systems-c11-culminating-project-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-c11-culminating-project-qmd",
      "to": "lesson-tej3-4-05-control-systems-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c01-control-system-anatomy-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c02-open-loop-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c03-closed-loop-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c04-hysteresis-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c05-proportional-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c06-pid-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c07-state-machines-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c08-safety-interlocks-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c09-motion-control-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c10-cnc-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-05-control-systems-c11-culminating-project-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-power-and-raspberry-pi-bridge-qmd",
      "to": "lesson-tej3-4-09-linux-operating-systems-01-choosing-a-distribution-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-09-linux-operating-systems-01-choosing-a-distribution-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-choosing-a-distribution-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-09-linux-operating-systems-01-choosing-a-distribution-qmd",
      "to": "lesson-tej3-4-09-linux-operating-systems-02-install-linux-mint-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-09-linux-operating-systems-02-install-linux-mint-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-install-linux-mint-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-09-linux-operating-systems-02-install-linux-mint-qmd",
      "to": "lesson-tej3-4-09-linux-operating-systems-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-09-linux-operating-systems-index-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-portfolio-index-qmd",
      "to": "lesson-tej3-4-capstone-equipment-catalogue-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-midterm-circuit-investigation-qmd",
      "to": "lesson-tej3-4-capstone-platform-data-extension-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-data-extension-qmd",
      "to": "lesson-tej3-4-capstone-platform-linux-introduction-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-linux-introduction-qmd",
      "to": "lesson-tej3-4-capstone-platform-offline-usb-kit-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-linux-introduction-qmd",
      "to": "lesson-tej3-4-capstone-platform-software-platform-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-software-platform-qmd",
      "to": "lesson-tej3-4-capstone-platform-teacher-preflight-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-teacher-preflight-qmd",
      "to": "lesson-tej3-4-capstone-platform-offline-usb-kit-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-equipment-catalogue-qmd",
      "to": "lesson-tej3-4-capstone-projects-basys3-level-1-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-basys3-level-1-qmd",
      "to": "lesson-tej3-4-capstone-projects-beaglebone-black-level-1-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-beaglebone-black-level-1-qmd",
      "to": "lesson-tej3-4-capstone-platform-offline-usb-kit-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-beaglebone-black-level-1-qmd",
      "to": "lesson-tej3-4-capstone-projects-xbee-series2-level-1-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-05-control-systems-index-qmd",
      "to": "lesson-tej3-4-circuits-hands-on-circuit-stations-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-circuits-hands-on-circuit-stations-qmd",
      "to": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-hands-on-circuit-stations-qmd",
      "to": "lesson-tej3-4-circuits-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-circuits-index-qmd",
      "to": "lesson-tej3-4-circuits-parallel-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-index-qmd",
      "to": "lesson-tej3-4-circuits-series-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-index-qmd",
      "to": "lesson-tej3-4-circuits-series-parallel-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-index-qmd",
      "to": "lesson-tej3-4-circuits-kirchhoffs-laws-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-index-qmd",
      "to": "lesson-tej3-4-circuits-linear-algebra-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-index-qmd",
      "to": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-index-qmd",
      "to": "lesson-tej3-4-circuits-hands-on-circuit-stations-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-index-qmd",
      "to": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "to": "lesson-tej3-4-electronics-library-components-rc-charge-discharge-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "to": "lesson-tej3-4-electronics-library-components-diodes-leds-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-platform-teacher-preflight-qmd",
      "to": "lesson-tej3-4-computational-engineering-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-circuit-quest-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-python-first-steps-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-python-numpy-foundations-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-finding-documentation-and-asking-for-help-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-kirchhoff-jupyter-assignment-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-midterm-circuit-investigation-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-python-data-logging-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computational-engineering-index-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-python-analysis-curve-fitting-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-usb-and-cable-management-index-qmd",
      "to": "lesson-tej3-4-computer-systems-computer-power-parts-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-computer-power-parts-qmd",
      "to": "lesson-tej3-4-computer-systems-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-computer-power-parts-qmd",
      "to": "lesson-tej3-4-computer-systems-computer-recovery-crew-pilot-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-computer-recovery-crew-pilot-qmd",
      "to": "lesson-tej3-4-computer-systems-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-computer-recovery-crew-pilot-qmd",
      "to": "lesson-tej3-4-computer-systems-cs01-electricity-bridge-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs01-electricity-bridge-qmd",
      "to": "lesson-tej3-4-03-digital-logic-inputs-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs01-electricity-bridge-qmd",
      "to": "lesson-tej3-4-computer-systems-cs02-parts-baseline-esd-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs01-electricity-bridge-qmd",
      "to": "lesson-tej3-4-computer-systems-cs02-parts-baseline-esd-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs02-parts-baseline-esd-qmd",
      "to": "lesson-tej3-4-computer-systems-cs03-power-connections-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs02-parts-baseline-esd-qmd",
      "to": "lesson-tej3-4-computer-systems-cs03-power-connections-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs03-power-connections-qmd",
      "to": "lesson-tej3-4-computer-systems-cs04-ready-to-power-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs03-power-connections-qmd",
      "to": "lesson-tej3-4-computer-systems-cs04-ready-to-power-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs04-ready-to-power-qmd",
      "to": "lesson-tej3-4-computer-systems-cs05-post-firmware-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs04-ready-to-power-qmd",
      "to": "lesson-tej3-4-computer-systems-cs05-post-firmware-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs05-post-firmware-qmd",
      "to": "lesson-tej3-4-computer-systems-cs06-linux-mint-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs05-post-firmware-qmd",
      "to": "lesson-tej3-4-computer-systems-sq02-fault-stations-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs05-post-firmware-qmd",
      "to": "lesson-tej3-4-computer-systems-cs06-linux-mint-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs06-linux-mint-qmd",
      "to": "lesson-tej3-4-computer-systems-cs07-ram-upgrade-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs06-linux-mint-qmd",
      "to": "lesson-tej3-4-computer-systems-cs07-ram-upgrade-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs07-ram-upgrade-qmd",
      "to": "lesson-tej3-4-computer-systems-cs08-benchmark-challenge-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs07-ram-upgrade-qmd",
      "to": "lesson-tej3-4-computer-systems-cs08-benchmark-challenge-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs08-benchmark-challenge-qmd",
      "to": "lesson-tej3-4-computer-systems-safe-opening-and-parts-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs08-benchmark-challenge-qmd",
      "to": "lesson-tej3-4-computer-systems-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-cs08-benchmark-challenge-qmd",
      "to": "lesson-tej3-4-computer-systems-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-index-qmd",
      "to": "lesson-tej3-4-computer-systems-make-it-print-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-make-it-print-qmd",
      "to": "lesson-tej3-4-computer-systems-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-make-it-print-qmd",
      "to": "lesson-tej3-4-computer-systems-sq01-teardown-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq01-teardown-qmd",
      "to": "lesson-tej3-4-computer-systems-cs08-benchmark-challenge-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq01-teardown-qmd",
      "to": "lesson-tej3-4-computer-systems-sq02-fault-stations-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq01-teardown-qmd",
      "to": "lesson-tej3-4-computer-systems-sq02-fault-stations-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq02-fault-stations-qmd",
      "to": "lesson-tej3-4-computer-systems-sq03-storage-expansion-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq02-fault-stations-qmd",
      "to": "lesson-tej3-4-computer-systems-sq03-storage-expansion-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq03-storage-expansion-qmd",
      "to": "lesson-tej3-4-computer-systems-sq04-linux-inventory-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq03-storage-expansion-qmd",
      "to": "lesson-tej3-4-computer-systems-sq04-linux-inventory-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq04-linux-inventory-qmd",
      "to": "lesson-tej3-4-computer-systems-sq05-power-thermal-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq04-linux-inventory-qmd",
      "to": "lesson-tej3-4-computer-systems-sq05-power-thermal-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq05-power-thermal-qmd",
      "to": "lesson-tej3-4-computer-systems-sq06-repair-reuse-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq05-power-thermal-qmd",
      "to": "lesson-tej3-4-computer-systems-sq06-repair-reuse-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-computer-systems-sq06-repair-reuse-qmd",
      "to": "lesson-tej3-4-04-microcontrollers-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-capstone-projects-xbee-series2-level-1-qmd",
      "to": "lesson-tej3-4-curriculum-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-curriculum-index-qmd",
      "to": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "to": "lesson-tej3-4-electronics-library-components-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-index-qmd",
      "to": "lesson-tej3-4-electronics-library-components-schematic-basics-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-index-qmd",
      "to": "lesson-tej3-4-electronics-library-components-resistors-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-index-qmd",
      "to": "lesson-tej3-4-electronics-library-components-capacitors-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-index-qmd",
      "to": "lesson-tej3-4-electronics-library-components-rc-charge-discharge-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-index-qmd",
      "to": "lesson-tej3-4-electronics-library-components-rc-time-constant-design-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-index-qmd",
      "to": "lesson-tej3-4-electronics-library-components-diodes-leds-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-index-qmd",
      "to": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-index-qmd",
      "to": "lesson-tej3-4-electronics-library-components-transistors-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-index-qmd",
      "to": "lesson-tej3-4-electronics-library-components-op-amps-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-components-index-qmd",
      "to": "lesson-tej3-4-electronics-library-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-index-qmd",
      "to": "lesson-tej3-4-circuits-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-index-qmd",
      "to": "lesson-tej3-4-electronics-library-labs-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-labs-index-qmd",
      "to": "lesson-tej3-4-electronics-library-modules-h01-safety-lab-practice-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-modules-h01-safety-lab-practice-qmd",
      "to": "lesson-tej3-4-electronics-library-modules-h09-series-circuits-a-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-modules-h09-series-circuits-a-qmd",
      "to": "lesson-tej3-4-circuits-series-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-modules-h09-series-circuits-a-qmd",
      "to": "lesson-tej3-4-electronics-library-modules-h11-series-parallel-circuits-a-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-modules-h11-series-parallel-circuits-a-qmd",
      "to": "lesson-tej3-4-circuits-series-parallel-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-modules-h11-series-parallel-circuits-a-qmd",
      "to": "lesson-tej3-4-electronics-library-projects-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-electronics-library-projects-index-qmd",
      "to": "lesson-tej3-4-curriculum-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-electronics-library-projects-index-qmd",
      "to": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "to": "lesson-tej3-4-circuits-series-circuits-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "to": "lesson-tej3-4-circuits-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-python-data-logging-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-python-analysis-curve-fitting-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-jupyter-electronics-lab-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-index-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-engineering-preparation-track-index-qmd",
      "to": "lesson-tej3-4-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-index-qmd",
      "to": "lesson-tej3-4-circuits-led-capacitor-build-sequence-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-index-qmd",
      "to": "lesson-tej3-4-electronics-library-components-capacitors-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-index-qmd",
      "to": "lesson-tej3-4-circuits-hands-on-circuit-stations-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-09-linux-operating-systems-index-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-index-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-explore-linux-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-jupyterlite-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-index-qmd",
      "to": "lesson-tej3-4-computational-engineering-local-python-jupyter-qmd",
      "type": "related"
    },
    {
      "from": "lesson-tej3-4-linux-operating-systems-index-qmd",
      "to": "lesson-tej3-4-linux-operating-systems-offline-kit-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-networking-build-and-test-ethernet-cable-index-qmd",
      "to": "lesson-tej3-4-networking-index-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-curriculum-index-qmd",
      "to": "lesson-tej3-4-portfolio-portfolio-rubric-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-portfolio-portfolio-rubric-qmd",
      "to": "lesson-tej3-4-portfolio-student-checklist-qmd",
      "type": "sequence"
    },
    {
      "from": "lesson-tej3-4-index-qmd",
      "to": "lesson-tej3-4-waterloo-engineering-track-index-qmd",
      "type": "sequence"
    }
  ]
};
