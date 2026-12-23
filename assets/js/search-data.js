// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Categorized in reverse chronological order. # indicates equal contribution.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-resume",
          title: "Resume",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-tada-my-academic-website-is-now-live-stay-tuned-for-updates",
          title: ':tada: My academic website is now live! Stay tuned for updates!',
          description: "",
          section: "News",},{id: "news-presented-at-asme-idetc-cie-2025-conference-our-paper-on-hall-thruster-rul-was-selected-as-paper-of-distinction-trophy",
          title: 'Presented at ASME IDETC-CIE 2025 conference — our paper on Hall thruster RUL...',
          description: "",
          section: "News",},{id: "news-my-first-authored-idetc-cie-paper-of-distinction-remaining-useful-life-prediction-for-hall-thrusters-based-on-adaptive-self-cognizant-dynamic-system-and-multi-physics-modeling-is-accepted-by-journal-of-mechanical-design-asme-jmd",
          title: 'My first-authored IDETC-CIE Paper of Distinction, Remaining Useful Life Prediction for Hall Thrusters...',
          description: "",
          section: "News",},{id: "news-check-my-latest-collaborated-research-here-on-in-situ-hall-thruster-erosion-and-plasma-diagnostic-sensor-it-will-be-presented-at-aiaa-scitech-2026",
          title: 'Check my latest collaborated research here on in-situ Hall thruster erosion and plasma...',
          description: "",
          section: "News",},{id: "news-i-m-honored-to-be-recognized-as-a-2025-outstanding-reviewer-for-ieee-transactions-on-instrumentation-and-measurement-medal-sports",
          title: 'I’m honored to be recognized as a 2025 Outstanding Reviewer for IEEE Transactions...',
          description: "",
          section: "News",},{id: "news-selected-as-ioe-isye-ms-amp-amp-e-joint-rising-star-and-attended-the-workshop-at-umich-ioe-presented-research-on-physics-informed-digital-twins-for-multi-physics-systems",
          title: 'Selected as IOE-ISyE-MS&amp;amp;amp;E Joint Rising Star and attended the workshop at UMich IOE....',
          description: "",
          section: "News",},{id: "news-my-co-first-authored-paper-spatiotemporal-design-aware-surrogate-modeling-of-thermal-runaway-propagation-in-lithium-ion-battery-packs-has-been-selected-as-a-finalist-for-the-m-amp-amp-d-best-track-paper-competition-at-the-2026-iise-annual-conference-amp-amp-expo",
          title: 'My co-first-authored paper, Spatiotemporal Design-Aware Surrogate Modeling of Thermal Runaway Propagation in Lithium-ion...',
          description: "",
          section: "News",},{id: "news-my-first-authored-journal-paper-physics-informed-cross-attention-operator-network-with-hard-constrained-fourier-features-for-heat-map-prediction-of-large-scale-battery-packs-is-accepted-by-engineering-applications-of-artificial-intelligence-eaai-open-accessed-to-everyone",
          title: 'My first-authored journal paper, Physics-informed Cross-attention Operator Network with Hard-constrained Fourier Features for...',
          description: "",
          section: "News",},{id: "news-our-work-a-review-on-mitigating-thermal-runaway-propagation-in-battery-packs-from-mechanisms-to-modeling-and-design-optimization-is-accepted-by-energy-advances",
          title: 'Our work, A Review on Mitigating Thermal Runaway Propagation in Battery Packs: From...',
          description: "",
          section: "News",},{id: "news-my-work-pi-caon-won-second-place-in-the-poster-competition-at-the-uiuc-ise-student-conference",
          title: 'My work PI-CAON won Second Place in the Poster Competition at the UIUC...',
          description: "",
          section: "News",},{id: "news-successfully-passed-my-preliminary-exam-one-step-forward-to-completing-my-ph-d-journey",
          title: 'Successfully passed my preliminary exam! One step forward to completing my Ph.D. journey....',
          description: "",
          section: "News",},{id: "news-excited-to-join-rivian-as-a-computational-methods-development-intern-during-summer-2026",
          title: 'Excited to join Rivian as a Computational Methods Development Intern during Summer 2026!...',
          description: "",
          section: "News",},{id: "news-selected-as-a-mavis-future-faculty-fellow-at-uiuc",
          title: 'Selected as a Mavis Future Faculty Fellow at UIUC!',
          description: "",
          section: "News",},{id: "news-presented-at-2026-iise-annual-conference-won-qcre-best-student-poster-award-and-m-amp-amp-d-best-track-paper-finalist",
          title: 'Presented at 2026 IISE Annual Conference. Won QCRE Best Student Poster Award and...',
          description: "",
          section: "News",},{id: "news-my-first-authored-journal-paper-iterative-dispersive-vold-kalman-filter-with-local-adaptive-bandwidth-for-dispersive-signal-decomposition-in-structural-health-monitoring-is-accepted-by-ieee-transactions-on-industrial-informatics-ieee-tii-source-code-available",
          title: 'My first-authored journal paper, Iterative Dispersive Vold-Kalman Filter with Local Adaptive Bandwidth for...',
          description: "",
          section: "News",},{id: "news-honored-to-be-selected-for-the-phm-society-doctoral-symposium-at-the-2026-annual-conference-of-the-phm-society-as-one-of-10-selected-doctoral-students-i-will-present-my-dissertation-research-and-receive-complimentary-conference-registration-and-up-to-1500-in-travel-support",
          title: 'Honored to be selected for the PHM Society Doctoral Symposium at the 2026...',
          description: "",
          section: "News",},{id: "news-excited-to-attend-asme-idetc-cie-2026-at-houston-tx-my-paper-has-been-selected-as-an-asme-dac-paper-of-distinction-trophy",
          title: 'Excited to attend ASME IDETC-CIE 2026 at Houston, TX! My paper has been...',
          description: "",
          section: "News",},{id: "news-honored-to-receive-the-asme-dac-johnson-controls-best-paper-award-at-idetc-cie-2026-for-our-work-on-physics-informed-ai-for-battery-pack-thermal-management-trophy",
          title: 'Honored to receive the ASME DAC Johnson Controls Best Paper Award at IDETC-CIE...',
          description: "",
          section: "News",},{id: "news-honored-to-participate-in-the-phm-doctoral-symposium-and-receive-the-outstanding-presentation-award-trophy",
          title: 'Honored to participate in the PHM Doctoral Symposium and receive the Outstanding Presentation...',
          description: "",
          section: "News",},{id: "news-i-am-invited-to-join-the-technical-program-committee-for-the-phm-society-conference",
          title: 'I am invited to join the Technical Program Committee for the PHM Society...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=CK8UMPkAAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/yuanjiang-phm", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%75%61%6E%6A%35@%69%6C%6C%69%6E%6F%69%73.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/yuanjiang-lance", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-7247-8818", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
