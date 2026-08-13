import { detectIntent } from "./intentEngine";

export function generateFallbackResponse(userQuery) {
  let cleanQuery = (userQuery || "").trim();
  if (cleanQuery.includes("User Question:")) {
    cleanQuery = cleanQuery.split("User Question:")[1].trim();
  }
  
  const queryLower = cleanQuery.toLowerCase();
  const intent = detectIntent(cleanQuery);

  let result = {
    subject: "General",
    title: cleanQuery || "Visual Learning Experience",
    visualization: "Text",
    model: "",
    asset: "",
    location: "",
    equation: "",
    explanation: "",
    flowchart: [],
    timeline: [],
  };

  if (intent === "GRAPH" || /[=^+\-*\/]|sin|cos|tan|log|sqrt|x\^|y\^/i.test(queryLower)) {
    result.subject = "Mathematics";
    result.title = "3D Mathematical Surface Plot";
    result.visualization = "Graph";
    result.equation = cleanQuery.includes("=") ? cleanQuery : `z = ${cleanQuery || "sin(x) * cos(y)"}`;
    result.explanation = `Mathematical Plot Visualization for: "${cleanQuery}".\n\nThis 3D surface plot visualizes the relation across 3D coordinates (x, y, z). You can drag to rotate the 3D surface and scroll to zoom in/out.`;
    return JSON.stringify(result);
  }

  if (intent === "3D") {
    result.subject = "3D Geometry & Models";
    result.visualization = "3D";

    const shapes = ["cube", "sphere", "cylinder", "cone", "pyramid", "torus", "prism", "octahedron"];
    const matchedShape = shapes.find((s) => queryLower.includes(s));

    if (matchedShape) {
      result.title = `${matchedShape.charAt(0).toUpperCase() + matchedShape.slice(1)} 3D Model`;
      result.model = matchedShape;
      result.explanation = `Interactive 3D geometry model of a ${matchedShape}.\n\nRotate and inspect the vertices, edges, and 3D mesh surface using your mouse or touch controls.`;
    } else if (queryLower.includes("heart")) {
      result.title = "Human Heart Anatomy 3D";
      result.subject = "Science & Biology";
      result.model = "HumanHeart";
      result.asset = "human-heart";
      result.explanation = "The human heart is a muscular organ that pumps blood through the blood vessels of the circulatory system. Blood provides the body with oxygen and nutrients, as well as assisting in the removal of metabolic wastes.";
    } else if (queryLower.includes("brain")) {
      result.title = "Human Brain Anatomy 3D";
      result.subject = "Science & Biology";
      result.model = "Brain";
      result.asset = "human-brain";
      result.explanation = "The human brain is the central organ of the human nervous system. It controls most of the activities of the body, processing, integrating, and coordinating the information it receives from the sensory organs.";
    } else if (queryLower.includes("earth")) {
      result.title = "Planet Earth 3D Model";
      result.subject = "Geography & Astronomy";
      result.model = "Earth";
      result.asset = "earth";
      result.explanation = "Planet Earth is the third planet from the Sun and the only astronomical object known to harbor life. Interactive 3D globe visualization.";
    } else if (queryLower.includes("dna")) {
      result.title = "DNA Double Helix 3D";
      result.subject = "Science & Biology";
      result.model = "DNA";
      result.asset = "dna";
      result.explanation = "Deoxyribonucleic acid (DNA) is a molecule composed of two polynucleotide chains that coil around each other to form a double helix carrying genetic instructions.";
    } else if (queryLower.includes("atom")) {
      result.title = "Atomic Structure 3D";
      result.subject = "Physics & Chemistry";
      result.model = "Atom";
      result.asset = "atom";
      result.explanation = "An atom is a basic unit of matter that consists of a central nucleus surrounded by a cloud of negatively charged electrons.";
    } else {
      result.title = "3D Geometric Model";
      result.model = "cube";
      result.explanation = `Interactive 3D visual demonstration for: "${cleanQuery}". You can interact with the 3D canvas above.`;
    }
    return JSON.stringify(result);
  }

  if (intent === "FLOWCHART" || queryLower.includes("photosynthesis") || queryLower.includes("cycle") || queryLower.includes("process") || queryLower.includes("algorithm")) {
    result.subject = queryLower.includes("sort") || queryLower.includes("algorithm") ? "Programming" : "Science";
    result.title = queryLower.includes("photosynthesis") ? "Photosynthesis Process Flowchart" : "Step-by-Step Process Flowchart";
    result.visualization = "Flowchart";

    if (queryLower.includes("photosynthesis")) {
      result.explanation = "Photosynthesis is the process used by plants, algae, and certain bacteria to harness energy from sunlight and turn it into chemical energy.";
      result.flowchart = [
        { title: "Light Absorption", description: "Chlorophyll in plant cells absorbs light energy from the sun." },
        { title: "Water Splitting", description: "Water (H2O) absorbed by roots is split into hydrogen and oxygen." },
        { title: "Carbon Fixation", description: "Carbon dioxide (CO2) from air is converted into glucose sugar." },
        { title: "Oxygen Release", description: "Oxygen (O2) gas is released into the atmosphere as a byproduct." }
      ];
    } else if (queryLower.includes("water cycle")) {
      result.explanation = "The water cycle shows the continuous movement of water within the Earth and atmosphere.";
      result.flowchart = [
        { title: "Evaporation", description: "Sun heats water in oceans and rivers, turning it into vapor." },
        { title: "Condensation", description: "Water vapor cools and condenses into clouds in the atmosphere." },
        { title: "Precipitation", description: "Water falls back to Earth as rain, snow, or sleet." },
        { title: "Collection", description: "Water accumulates in oceans, lakes, and underground reservoirs." }
      ];
    } else {
      result.explanation = `Visual process workflow for: "${cleanQuery}". Follow the step-by-step flowchart below.`;
      result.flowchart = [
        { title: "Step 1: Initialization", description: "Define inputs and prepare initial parameters." },
        { title: "Step 2: Processing", description: "Execute core logic operations and transformations." },
        { title: "Step 3: Verification", description: "Validate intermediate state and handle exceptions." },
        { title: "Step 4: Completion", description: "Produce final output or state resolution." }
      ];
    }
    return JSON.stringify(result);
  }

  if (intent === "TIMELINE" || queryLower.includes("war") || queryLower.includes("history") || queryLower.includes("timeline")) {
    result.subject = "History";
    result.title = queryLower.includes("world war") ? "World War II Timeline" : "Historical Events Timeline";
    result.visualization = "Timeline";

    if (queryLower.includes("world war ii") || queryLower.includes("world war 2") || queryLower.includes("ww2")) {
      result.explanation = "World War II was a global conflict that lasted from 1939 to 1945, involving the vast majority of the world's nations.";
      result.timeline = [
        {
          year: "1939",
          title: "Outbreak of War",
          description: "Germany invades Poland on September 1, leading Britain and France to declare war.",
          impact: "Marked the official beginning of World War II in Europe, ending months of appeasement and triggering global military mobilization.",
          keyFigures: "Winston Churchill, Neville Chamberlain, Adolf Hitler",
          details: "Panzer divisions rapidly penetrated Polish defenses under Blitzkrieg tactics. Britain & France issued an ultimatum demanding immediate withdrawal."
        },
        {
          year: "1940",
          title: "Battle of Britain",
          description: "Royal Air Force defends the United Kingdom against large-scale attacks by Nazi Germany's Luftwaffe.",
          impact: "First major military campaign fought entirely by air forces. Successfully thwarted Germany's invasion plan (Operation Sea Lion).",
          keyFigures: "Hugh Dowding, Winston Churchill, Hermann Göring",
          details: "Radar technology (Chain Home) gave RAF Fighter Command critical early warnings to intercept incoming bomber formations over the English Channel."
        },
        {
          year: "1941",
          title: "Pearl Harbor & US Entry",
          description: "Japan attacks Pearl Harbor; United States officially enters World War II.",
          impact: "Brought the immense economic and industrial power of the United States directly into the Allied coalition, turning global momentum.",
          keyFigures: "Franklin D. Roosevelt, Isoroku Yamamoto, Chester W. Nimitz",
          details: "Japanese carrier task forces launched a surprise air attack on Hawaii. President Roosevelt delivered his famous 'Day of Infamy' address."
        },
        {
          year: "1944",
          title: "D-Day Normandy Landings",
          description: "Allied forces launch massive amphibious invasion of Normandy beaches.",
          impact: "Opened the Western Front in Europe, liberating Nazi-occupied France and forcing Germany into a two-front war.",
          keyFigures: "Dwight D. Eisenhower, Bernard Montgomery, Erwin Rommel",
          details: "Over 156,000 Allied troops landed across Utah, Omaha, Gold, Juno, and Sword beaches supported by 7,000 naval vessels and 11,000 aircraft."
        },
        {
          year: "1945",
          title: "End of World War II",
          description: "Germany surrenders in May (V-E Day) and Japan surrenders in August (V-J Day).",
          impact: "Led to the creation of the United Nations, reshaping global geopolitical boundaries and initiating the nuclear space age.",
          keyFigures: "Harry S. Truman, Joseph Stalin, Douglas MacArthur",
          details: "Following Soviet advances into Berlin and atomic strikes on Hiroshima & Nagasaki, formal surrender documents were signed aboard USS Missouri."
        }
      ];
    } else {
      result.explanation = `Key historical timeline of events related to: "${cleanQuery}".`;
      result.timeline = [
        {
          year: "Phase 1",
          title: "Inception & Beginnings",
          description: "Early origins and foundational developments.",
          impact: "Established the initial groundwork and conceptual models.",
          details: "Initial events and key figures catalyzed early interest and technological breakthroughs."
        },
        {
          year: "Phase 2",
          title: "Expansion & Growth",
          description: "Key transformations and escalating historical events.",
          impact: "Rapidly accelerated adoption and societal transformation.",
          details: "Widespread institutional changes and cross-border developments took place during this era."
        },
        {
          year: "Phase 3",
          title: "Climax & Resolution",
          description: "Major turning points leading to modern impact.",
          impact: "Defined contemporary standards and strategic frameworks.",
          details: "Key treaties, innovations, and structural shifts finalized the historical outcome."
        }
      ];
    }
    return JSON.stringify(result);
  }

  if (intent === "MAP" || queryLower.includes("paris") || queryLower.includes("where is") || queryLower.includes("map") || queryLower.includes("location")) {
    let targetLoc = cleanQuery;
    targetLoc = targetLoc.replace(/[?"']/g, "").replace(/^where\s+is\s+/i, "").replace(/^location\s+of\s+/i, "").replace(/\s+located$/i, "").trim();
    
    result.subject = "Geography";
    result.title = `Geographical Map: ${targetLoc || "Paris"}`;
    result.visualization = "Map";
    result.location = targetLoc || "Paris";
    result.explanation = `Interactive 3D Earth Globe & 2D World Map visualization showing geographical details, landmarks, and coordinates for ${targetLoc || "Paris"}.`;
    return JSON.stringify(result);
  }

  result.explanation = `Here is detailed educational information about "${cleanQuery}".\n\nThis topic covers essential concepts, core principles, and key insights tailored for visual and interactive learning.`;
  return JSON.stringify(result);
}
