import {
  type SportUnit,
  type InsertSportUnit,
  type GameCategory,
  type InsertGameCategory,
  type ProfessionalLearningResource,
  type InsertProfessionalLearningResource,
  type OverviewContent,
  type InsertOverviewContent,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getSports(): Promise<SportUnit[]>;
  getSportBySlug(slug: string): Promise<SportUnit | undefined>;
  createSport(sport: InsertSportUnit): Promise<SportUnit>;

  getGameCategories(): Promise<GameCategory[]>;
  getGameCategoryBySlug(slug: string): Promise<GameCategory | undefined>;
  createGameCategory(category: InsertGameCategory): Promise<GameCategory>;

  getResources(): Promise<ProfessionalLearningResource[]>;
  createResource(resource: InsertProfessionalLearningResource): Promise<ProfessionalLearningResource>;

  getOverviewContent(): Promise<OverviewContent[]>;
  createOverviewContent(content: InsertOverviewContent): Promise<OverviewContent>;
}

export class MemStorage implements IStorage {
  private sports: Map<string, SportUnit>;
  private gameCategories: Map<string, GameCategory>;
  private resources: Map<string, ProfessionalLearningResource>;
  private overviewContent: Map<string, OverviewContent>;

  constructor() {
    this.sports = new Map();
    this.gameCategories = new Map();
    this.resources = new Map();
    this.overviewContent = new Map();
    this.seedData();
  }

  private seedData() {
    const sportsData: InsertSportUnit[] = [
      {
        slug: "netball",
        name: "Netball",
        description: "Develop passing, catching, and court movement skills through progressive drills and modified games.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/5948",
        category: "sport-specific",
        weeks: [
          {
            week: 1,
            focus: "Introduction to Netball - Basic Skills",
            fastStart: "Footwork Frenzy - Students practice pivoting and landing techniques while moving around the court",
            skillDevelopment: [
              "Passing Pairs - Chest pass and bounce pass practice",
              "Catch and Balance - Receiving the ball and finding stable position",
              "Moving to Space - Finding open positions on court",
              "Target Practice - Accurate passing to stationary targets"
            ],
            modifiedGames: "4v4 modified netball on half court - Focus on passing and moving to space",
            reflection: "Discuss how finding space helps your team and what makes a good pass",
            videoUrl: "https://www.youtube.com/embed/jRV4CRBkrGs"
          },
          {
            week: 2,
            focus: "Court Movement and Positioning",
            fastStart: "Zone Tag - Students move within designated court zones practicing quick direction changes",
            skillDevelopment: [
              "Lead and Drive - Practice leading movements and drives to receive passes",
              "Defensive Positioning - Learning to defend space and intercept",
              "Shoulder Pass Practice - Developing longer range passing",
              "Shot Technique - Introduction to shooting basics"
            ],
            modifiedGames: "5v5 modified netball - Introduce shooting circle and goal scoring",
            reflection: "Identify positions on court and discuss teamwork strategies",
            videoUrl: "https://www.youtube.com/embed/MNctsEFMFUE"
          },
          {
            week: 3,
            focus: "Team Play and Strategy",
            fastStart: "Partner Passing Sprint - Moving down court with a partner using various passes",
            skillDevelopment: [
              "Center Pass Plays - Learning set plays from center",
              "Quick Transitions - Moving from defense to attack",
              "Shooting Under Pressure - Practicing shots with light defense",
              "Intercept Drills - Reading play and intercepting passes"
            ],
            modifiedGames: "6v6 modified netball - Apply center pass plays and transitions",
            reflection: "Discuss effective team strategies and communication on court",
            videoUrl: "https://www.youtube.com/embed/Z8LXZ3W8dqQ"
          },
          {
            week: 4,
            focus: "Competitive Play",
            fastStart: "Skills Circuit - Rotation through passing, shooting, and defensive stations",
            skillDevelopment: [
              "Advanced Shooting - Different shot techniques and accuracy",
              "Pressure Defense - Defending opponent movements closely",
              "Court Coverage - Team defensive formations",
              "Fast Break - Quick attacking plays"
            ],
            modifiedGames: "Full court 7v7 netball games with rotating positions",
            reflection: "Evaluate team performance and individual contributions",
            videoUrl: "https://www.youtube.com/embed/KVo2eJe0WHM"
          },
          {
            week: 5,
            focus: "Finals Tournament",
            fastStart: "Team Warm-up - Each team leads their own warm-up routine",
            skillDevelopment: [
              "Pre-game Strategy - Teams plan their approach",
              "Position Specialization - Focus on specific role skills",
              "Game Tactics Review - Quick recap of key strategies",
              "Mental Preparation - Building confidence and focus"
            ],
            modifiedGames: "Tournament finals - Teams compete in structured competition format",
            reflection: "Celebrate achievements, discuss sportsmanship, and recognize team efforts"
          }
        ]
      },
      {
        slug: "football",
        name: "Football (Soccer)",
        description: "Learn ball control, passing, and team play through skill-based activities and small-sided games.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/5949",
        category: "sport-specific",
        weeks: [
          {
            week: 1,
            focus: "Introduction to Football - Ball Control",
            fastStart: "Dribble Tag - Students dribble while playing tag, keeping ball under control",
            skillDevelopment: [
              "Stationary Ball Control - Touch and control with different parts of foot",
              "Dribbling in Space - Moving with the ball at different speeds",
              "Inside Foot Pass - Short passing technique practice",
              "Receiving and Trapping - Stopping the ball effectively"
            ],
            modifiedGames: "3v3 small-sided games in grids - Focus on maintaining possession",
            reflection: "Discuss importance of ball control and keeping head up while dribbling",
            videoUrl: "https://www.youtube.com/embed/OL3w00a6BAQ"
          },
          {
            week: 2,
            focus: "Passing and Movement",
            fastStart: "Triangle Passing - Groups of 3 practice continuous passing patterns",
            skillDevelopment: [
              "Short Passing Sequences - Passing accuracy and weight of pass",
              "Moving to Support - Finding space to receive passes",
              "First Touch Control - Receiving and directing the ball",
              "Outside Foot Pass - Alternative passing technique"
            ],
            modifiedGames: "4v4 games with goals - Encourage passing before shooting",
            reflection: "Identify when to pass and when to dribble during games",
            videoUrl: "https://www.youtube.com/embed/Kq2911fh6G4"
          },
          {
            week: 3,
            focus: "Shooting and Goalkeeping",
            fastStart: "Shooting Gallery - Rotation through different shooting stations",
            skillDevelopment: [
              "Shooting Technique - Striking the ball with laces for power",
              "Placement Over Power - Accuracy in shooting",
              "Basic Goalkeeping - Catching and positioning",
              "1v1 Attacking - Taking on defenders near goal"
            ],
            modifiedGames: "5v5 with goalkeepers - Apply shooting and goalkeeping skills",
            reflection: "Discuss what makes an effective shot and goalkeeper position",
            videoUrl: "https://www.youtube.com/embed/47v2RUXfwms"
          },
          {
            week: 4,
            focus: "Team Play and Tactics",
            fastStart: "Possession Squares - Teams compete to maintain possession in grids",
            skillDevelopment: [
              "Width in Attack - Spreading out to create space",
              "Defensive Shape - Compact defending as a unit",
              "Transition Play - Quick switches from attack to defense",
              "Through Balls - Passing into space behind defenders"
            ],
            modifiedGames: "6v6 tournament format - Implement tactical concepts",
            reflection: "Analyze team tactics and communication on the field"
          },
          {
            week: 5,
            focus: "Competition and Skills Challenge",
            fastStart: "Skills Competition - Individual challenges including dribbling, passing accuracy, shooting",
            skillDevelopment: [
              "Technical Refinement - Focus on individual skill improvement",
              "Set Plays - Corner kicks and throw-ins",
              "Fair Play Review - Sportsmanship and rules understanding",
              "Position Play - Understanding different player roles"
            ],
            modifiedGames: "Mini World Cup - Team tournament with fair play awards",
            reflection: "Celebrate progress, discuss favorite moments, and team achievements"
          }
        ]
      },
      {
        slug: "cricket",
        name: "Cricket",
        description: "Master batting, bowling, and fielding techniques in a modified game format suitable for school environments.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/5951",
        category: "sport-specific",
        weeks: [
          {
            week: 1,
            focus: "Introduction to Cricket - Basic Skills",
            fastStart: "Bean Bag Bowling - Students practice underarm throwing technique at targets",
            skillDevelopment: [
              "Underarm Bowling - Developing smooth, straight bowling action",
              "Catching Practice - Two-handed catching technique",
              "Bat Grip and Stance - Correct holding and ready position",
              "Striking Practice - Hitting ball off tee or from soft toss"
            ],
            modifiedGames: "Continuous Cricket - Teams rotate through batting, bowling, fielding",
            reflection: "Discuss safety procedures and basic cricket rules",
            videoUrl: "https://www.youtube.com/embed/g1fSJkg4Qzs"
          },
          {
            week: 2,
            focus: "Batting and Bowling Development",
            fastStart: "Target Bowling - Accuracy practice bowling at wickets or cones",
            skillDevelopment: [
              "Forward Defensive Shot - Protecting wicket technique",
              "Drive Shot Practice - Hitting ball along ground",
              "Overarm Bowling Basics - Introduction to overarm technique",
              "Wicket Keeping - Catching behind stumps"
            ],
            modifiedGames: "Pairs Cricket - Two batters, rest field and bowl in rotation",
            reflection: "Identify differences between batting shots and when to use them",
            videoUrl: "https://www.youtube.com/embed/aAv62cc_lJE"
          },
          {
            week: 3,
            focus: "Fielding and Game Awareness",
            fastStart: "Fielding Circuit - Rotation through catching, throwing, and stopping drills",
            skillDevelopment: [
              "Ground Fielding - Stopping and collecting rolling balls",
              "Throwing Technique - Accurate overarm throws to wicket",
              "Running Between Wickets - Batting partnerships and calling",
              "Pull and Hook Shots - Hitting short-pitched deliveries"
            ],
            modifiedGames: "Modified T20 - Short format games with all players involved",
            reflection: "Discuss fielding positions and tactical placement"
          },
          {
            week: 4,
            focus: "Match Play and Strategy",
            fastStart: "Power Hitting Challenge - Practice hitting ball to boundaries",
            skillDevelopment: [
              "Reading the Bowler - Anticipating delivery type",
              "Placement Batting - Hitting to gaps in field",
              "Bowling Variations - Pace and flight changes",
              "Team Tactics - Field settings and bowling plans"
            ],
            modifiedGames: "Zone Cricket - Scoring zones encourage placement over power",
            reflection: "Analyze game strategies and team communication"
          },
          {
            week: 5,
            focus: "Cricket Tournament",
            fastStart: "Skills Relay - Team competition combining batting, bowling, fielding",
            skillDevelopment: [
              "Match Preparation - Team warm-ups and strategy",
              "Role Specialization - Batters, bowlers, all-rounders",
              "Umpiring Basics - Understanding signals and decisions",
              "Sportsmanship - Spirit of cricket and fair play"
            ],
            modifiedGames: "House Tournament - Inter-team competition with rotation",
            reflection: "Celebrate achievements and discuss cricket values"
          }
        ]
      },
      {
        slug: "basketball",
        name: "Basketball",
        description: "Develop dribbling, shooting, and team tactics through progressive skill development and game play.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6052",
        category: "sport-specific",
        weeks: [
          {
            week: 1,
            focus: "Introduction to Basketball - Ball Handling",
            fastStart: "Dribble Relay - Students practice controlled dribbling in relay format",
            skillDevelopment: [
              "Stationary Dribbling - Control with both hands",
              "Ball Handling Drills - Figure-8s and around-the-body",
              "Chest Pass Technique - Two-handed passing fundamentals",
              "Triple Threat Position - Ready stance for offense"
            ],
            modifiedGames: "Dribble Tag - Keep control while playing tag in bounded area",
            reflection: "Discuss keeping head up while dribbling and court awareness",
            videoUrl: "https://www.youtube.com/embed/55mQ-DpOSXs"
          },
          {
            week: 2,
            focus: "Shooting and Passing Skills",
            fastStart: "Passing Lines - Continuous passing drill with movement",
            skillDevelopment: [
              "Shooting Technique - BEEF (Balance, Eyes, Elbow, Follow-through)",
              "Layup Practice - Approaching basket from both sides",
              "Bounce Pass - When and how to use it effectively",
              "Catching and Pivoting - Receiving pass and protecting ball"
            ],
            modifiedGames: "3v3 Half Court - Focus on shooting and passing opportunities",
            reflection: "Identify good shooting opportunities versus passing options",
            videoUrl: "https://www.youtube.com/embed/fJZ6yQk_EJM"
          },
          {
            week: 3,
            focus: "Defense and Rebounding",
            fastStart: "Shadow Defense - Mirroring partner's movements in defensive stance",
            skillDevelopment: [
              "Defensive Stance - Low position with active hands",
              "Rebounding Position - Boxing out and securing ball",
              "Stealing and Intercepting - Reading passes and anticipating",
              "Fast Break - Quick transition from defense to offense"
            ],
            modifiedGames: "4v4 Full Court - Introduce defensive pressure and rebounding",
            reflection: "Discuss defensive positioning and teamwork on defense",
            videoUrl: "https://www.youtube.com/embed/qC5gWQCY8bY"
          },
          {
            week: 4,
            focus: "Team Play and Game Strategy",
            fastStart: "Passing Circuit - Team passing patterns and cutting to basket",
            skillDevelopment: [
              "Pick and Roll - Basic screening and roll technique",
              "Give and Go - Pass and cut to basket",
              "Zone Defense - Team defensive structure",
              "Offensive Spacing - Creating and using space"
            ],
            modifiedGames: "5v5 Modified Rules - Implement team plays and strategies",
            reflection: "Analyze team tactics and communication during games"
          },
          {
            week: 5,
            focus: "Basketball Tournament",
            fastStart: "Free Throw Competition - Individual shooting challenge",
            skillDevelopment: [
              "Game Situations - Pressure shooting and decision making",
              "Position Play - Understanding guards, forwards, center roles",
              "Time Management - Shot clock awareness and game tempo",
              "Team Strategy - Offensive and defensive game plans"
            ],
            modifiedGames: "Class Tournament - Teams compete with rotation and substitutions",
            reflection: "Celebrate progress, teamwork, and sportsmanship"
          }
        ]
      },
      {
        slug: "touch-football",
        name: "Touch Football",
        description: "Build passing skills, strategic play, and teamwork in this non-contact version of rugby league.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/5985",
        category: "sport-specific",
        weeks: [
          {
            week: 1,
            focus: "Introduction to Touch Football - Passing Skills",
            fastStart: "Circle Passing - Students practice pop passes in moving circles",
            skillDevelopment: [
              "Pop Pass Technique - Correct passing grip and release",
              "Catching Fundamentals - Two-handed catching at chest height",
              "Running Lines - Straight running and support play",
              "Touch and Release - Proper touch technique when defending"
            ],
            modifiedGames: "3v3 Touch - Small sided games focusing on passing and movement",
            reflection: "Discuss importance of communication and support in attack",
            videoUrl: "https://www.youtube.com/embed/5eC_FJjBqLo"
          },
          {
            week: 2,
            focus: "Movement and Support Play",
            fastStart: "Support Run Relay - Teams practice running in support of ball carrier",
            skillDevelopment: [
              "Draw and Pass - Attracting defender before passing",
              "Running Angles - Supporting on the inside and outside",
              "Dummy Half Play - Quick play from the ground",
              "Defensive Line - Moving up as a unit"
            ],
            modifiedGames: "4v4 Touch with zones - Encourage width in attack",
            reflection: "Identify effective support positions and timing",
            videoUrl: "https://www.youtube.com/embed/xZjvRiKHBDE"
          },
          {
            week: 3,
            focus: "Attack and Defense Strategies",
            fastStart: "Touch and Return - Practicing quick defensive touches and line reset",
            skillDevelopment: [
              "Passing Options - When to pass, run, or kick",
              "Defensive Positioning - Numbered defense system",
              "Rollball Technique - Fast play-the-ball skills",
              "Wing Attack - Using width to beat defense"
            ],
            modifiedGames: "5v5 Touch - Implement defensive structures",
            reflection: "Analyze attack and defense patterns in games"
          },
          {
            week: 4,
            focus: "Game Tactics and Team Play",
            fastStart: "Set Play Practice - Teams design and practice attacking plays",
            skillDevelopment: [
              "Structured Attack - Set plays from tap or rollball",
              "Line Speed - Coordinated defensive pressure",
              "Transition Play - From defense to attack quickly",
              "Game Management - Touch count awareness and territory"
            ],
            modifiedGames: "6v6 Modified Rules - Apply tactical concepts",
            reflection: "Discuss team strategies and decision making"
          },
          {
            week: 5,
            focus: "Touch Football Tournament",
            fastStart: "Team Warm-up - Student-led dynamic preparation",
            skillDevelopment: [
              "Tournament Preparation - Strategy and role clarity",
              "Skill Refinement - Position-specific practice",
              "Fair Play Values - Sportsmanship and spirit of the game",
              "Fitness and Conditioning - Game intensity preparation"
            ],
            modifiedGames: "Round Robin Tournament - Teams compete with fair play focus",
            reflection: "Celebrate teamwork, effort, and sportsmanship"
          }
        ]
      },
      {
        slug: "australian-football",
        name: "Australian Football",
        description: "Experience marking, handballing, and kicking skills in modified Australian Rules football games.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/5950",
        category: "sport-specific",
        weeks: [
          {
            week: 1,
            focus: "Introduction to AFL - Kicking and Handballing",
            fastStart: "Kick and Catch - Partners practice drop punt and marking",
            skillDevelopment: [
              "Drop Punt Technique - Correct kicking action and follow through",
              "Handballing Basics - Fist contact and accuracy",
              "Marking Practice - Two-handed chest marking",
              "Bouncing the Ball - Running with the ball technique"
            ],
            modifiedGames: "Handball Circle - Keep away games focusing on quick handballs",
            reflection: "Discuss differences between kicking and handballing situations",
            videoUrl: "https://www.youtube.com/embed/xp9mXlsZKNY"
          },
          {
            week: 2,
            focus: "Game Skills and Movement",
            fastStart: "Agility Circuit - Dodging, weaving, and quick direction changes",
            skillDevelopment: [
              "Leading and Marking - Creating space and timing leads",
              "Ground Ball Pickup - Scooping ball at pace",
              "Kicking on the Run - Moving targets and accuracy",
              "Shepherding - Protecting teammate with the ball"
            ],
            modifiedGames: "Modified AFL on smaller field - 5v5 with simplified rules",
            reflection: "Identify when to kick versus handball in game situations"
          },
          {
            week: 3,
            focus: "Team Play and Positioning",
            fastStart: "Target Kicking - Accuracy to moving and stationary targets",
            skillDevelopment: [
              "Positional Play - Understanding different roles",
              "Spoiling and Contested Marks - Defensive marking techniques",
              "Crumbing Skills - Picking up loose ball from contests",
              "Clearing Kicks - Moving ball from defense to attack"
            ],
            modifiedGames: "6v6 AFL with zones - Encourage position rotation",
            reflection: "Discuss team structures and support play"
          },
          {
            week: 4,
            focus: "Advanced Skills and Tactics",
            fastStart: "Skills Stations - Rotation through kicking, marking, handballing drills",
            skillDevelopment: [
              "Goal Kicking - Technique for scoring accurately",
              "Tackling Basics - Safe contact and wrapping up",
              "Ruck Work - Contesting bounces and throw-ins",
              "Game Strategy - Reading play and making decisions"
            ],
            modifiedGames: "Modified Match Play - Full rules with scoring",
            reflection: "Analyze individual and team performance"
          },
          {
            week: 5,
            focus: "AFL Carnival",
            fastStart: "Team Drills - Groups lead skill warm-up activities",
            skillDevelopment: [
              "Match Preparation - Physical and mental readiness",
              "Specialty Skills - Goal kicking, rucking, defending",
              "Fair Play and Respect - Understanding AFL values",
              "Game Awareness - Reading the play and positioning"
            ],
            modifiedGames: "AFL Tournament - Round robin competition with fair play awards",
            reflection: "Celebrate achievements and discuss AFL spirit"
          }
        ]
      },
      {
        slug: "gymnastics",
        name: "Gymnastics",
        description: "Explore movement patterns, balance, and creative sequences through gymnastics fundamentals.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/5953",
        category: "sport-specific",
        weeks: [
          {
            week: 1,
            focus: "Introduction to Gymnastics - Balance and Body Awareness",
            fastStart: "Animal Movements - Students imitate animal movements to develop body control",
            skillDevelopment: [
              "Balance Beam Walk - Walking forwards, backwards, sideways on low beam",
              "Log Roll - Controlled rolling in straight line",
              "Tuck and Pike Shapes - Basic body positions",
              "Landing Practice - Safe landing technique with bent knees"
            ],
            modifiedGames: "Balance Challenge - Stations with different balance tasks",
            reflection: "Discuss importance of body control and safety in gymnastics",
            videoUrl: "https://www.youtube.com/embed/mzp-0n3gzgE"
          },
          {
            week: 2,
            focus: "Rolls and Rotation Skills",
            fastStart: "Rock and Roll - Rocking movements to prepare for forward rolls",
            skillDevelopment: [
              "Forward Roll - Technique on mat with chin tucked",
              "Backward Roll - Rolling backwards safely",
              "Pencil Roll - Straight body rotation",
              "Star Shape to Tucked Shape - Shape transitions"
            ],
            modifiedGames: "Rolling Circuit - Rotation through different rolling stations",
            reflection: "Identify which body parts touch the mat during rolls",
            videoUrl: "https://www.youtube.com/embed/RQZ5VvJNEcY"
          },
          {
            week: 3,
            focus: "Flight and Spring",
            fastStart: "Jumping Jacks and Variations - Building explosive power",
            skillDevelopment: [
              "Straight Jump - Jump with arms and body extended",
              "Tuck Jump - Bring knees to chest in air",
              "Star Jump - Arms and legs spread in flight",
              "Spring onto Mat - Safe landing from springboard or box"
            ],
            modifiedGames: "Jump and Stick - Focus on controlled landings",
            reflection: "Discuss takeoff and landing techniques"
          },
          {
            week: 4,
            focus: "Balance Elements and Sequences",
            fastStart: "Static Balance Challenge - Hold different balance positions",
            skillDevelopment: [
              "Arabesque - One leg balance with extension",
              "Scale Balance - Front support position",
              "Cartwheel Preparation - Side movements and hand placement",
              "Sequence Creation - Linking 3-4 movements together"
            ],
            modifiedGames: "Partner Balances - Working together to create balances",
            reflection: "Analyze effective sequences and smooth transitions"
          },
          {
            week: 5,
            focus: "Gymnastics Showcase",
            fastStart: "Flexibility Warm-up - Full body stretching routine",
            skillDevelopment: [
              "Routine Refinement - Practice individual sequences",
              "Performance Skills - Presentation and performance quality",
              "Peer Support - Helping and encouraging classmates",
              "Creative Movement - Adding personal style to routines"
            ],
            modifiedGames: "Gymnastics Showcase - Students perform their sequences",
            reflection: "Celebrate achievements and discuss gymnastics appreciation"
          }
        ]
      },
      {
        slug: "rugby-sevens",
        name: "Try Rugby Sevens",
        description: "Introduction to rugby skills including passing, running, and evasion in a safe, modified format.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6004",
        category: "sport-specific",
      },
      {
        slug: "softball",
        name: "Softball",
        description: "Learn throwing, catching, and batting skills through engaging activities and modified gameplay.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6064",
        category: "sport-specific",
      },
      {
        slug: "t-ball",
        name: "T-Ball",
        description: "Develop hand-eye coordination and basic baseball skills with simplified equipment and rules.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6015",
        category: "sport-specific",
      },
      {
        slug: "volleyball",
        name: "Volleyball",
        description: "Practice serving, setting, and team coordination through modified volleyball activities.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6106",
        category: "sport-specific",
        weeks: [
          {
            week: 1,
            focus: "Introduction to Volleyball - Passing Fundamentals",
            fastStart: "Ball Handling - Students practice catching and controlling volleyball",
            skillDevelopment: [
              "Underhand Pass (Dig) - Platform positioning and contact point",
              "Ready Position - Athletic stance and movement",
              "Catching and Throwing - Building ball control",
              "Forearm Passing Pairs - Partner passing practice"
            ],
            modifiedGames: "Keep It Up - Teams try to keep ball in air using passes",
            reflection: "Discuss importance of platform and body position in passing",
            videoUrl: "https://www.youtube.com/embed/vXC-H4VGLgo"
          },
          {
            week: 2,
            focus: "Setting and Overhead Skills",
            fastStart: "Wall Passing - Self-passing against wall for control",
            skillDevelopment: [
              "Overhead Pass (Set) - Hand position and touch",
              "Setting Technique - Pushing ball up and forward",
              "Pass-Set Combinations - Linking skills together",
              "Footwork and Movement - Getting to the ball quickly"
            ],
            modifiedGames: "Pass-Set-Catch - Groups of 3 practice sequence",
            reflection: "Identify when to use dig versus set during play",
            videoUrl: "https://www.youtube.com/embed/zAYfDOpAUZ4"
          },
          {
            week: 3,
            focus: "Serving and Court Awareness",
            fastStart: "Target Serving - Practice underhand serves to marked zones",
            skillDevelopment: [
              "Underhand Serve - Consistent technique and accuracy",
              "Serve Reception - Moving to receive serves",
              "Court Positions - Understanding rotation and positions",
              "Basic Attacking Hits - Controlled overhead hits"
            ],
            modifiedGames: "Modified 3v3 Volleyball - Serve, pass, set, attack",
            reflection: "Discuss court coverage and position responsibilities",
            videoUrl: "https://www.youtube.com/embed/bTaBPJTN2Jw"
          },
          {
            week: 4,
            focus: "Team Play and Strategy",
            fastStart: "Passing Circuit - Rotation through various passing drills",
            skillDevelopment: [
              "Three-Touch System - Pass, set, hit sequence",
              "Communication - Calling the ball and coordinating",
              "Defensive Positioning - Reading the attack",
              "Rotation System - Understanding rotation rules"
            ],
            modifiedGames: "4v4 Modified Volleyball - Implement rotation and three touches",
            reflection: "Analyze team tactics and communication effectiveness"
          },
          {
            week: 5,
            focus: "Volleyball Tournament",
            fastStart: "Team Warm-up - Student-led serving and passing routines",
            skillDevelopment: [
              "Game Preparation - Strategy and position assignments",
              "Skill Refinement - Focused practice on weak areas",
              "Teamwork and Support - Encouraging and assisting teammates",
              "Match Awareness - Scoring, rotation, and game rules"
            ],
            modifiedGames: "Class Tournament - Teams compete with full rotation system",
            reflection: "Celebrate progress and discuss volleyball values"
          }
        ]
      },
      {
        slug: "athletics",
        name: "Athletics",
        description: "Explore running, jumping, and throwing events to develop fundamental movement skills and competition experience.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/5952",
        category: "sport-specific",
        weeks: [
          {
            week: 1,
            focus: "Introduction to Running Events",
            fastStart: "Dynamic Warm-up - High knees, butt kicks, and leg swings",
            skillDevelopment: [
              "Sprinting Technique - Arm drive and leg action",
              "Starting Position - Block or standing starts",
              "Relay Baton Pass - Underhand exchange technique",
              "Finish Line Sprint - Leaning and dipping technique"
            ],
            modifiedGames: "Sprint Relays - Teams compete in 4x50m relay races",
            reflection: "Discuss running form and relay teamwork",
            videoUrl: "https://www.youtube.com/embed/iw7GXZo5_XE"
          },
          {
            week: 2,
            focus: "Jumping Events",
            fastStart: "Jumping Circuit - Variety of jumping activities for power",
            skillDevelopment: [
              "Standing Long Jump - Two-foot takeoff and landing",
              "Triple Jump - Hop, step, jump technique basics",
              "High Jump - Scissor or flop approach and clearance",
              "Run-up Technique - Building speed for jump approach"
            ],
            modifiedGames: "Jumping Pentathlon - Stations with different jump events",
            reflection: "Identify key elements of takeoff and landing",
            videoUrl: "https://www.youtube.com/embed/4vhCUqWwqiU"
          },
          {
            week: 3,
            focus: "Throwing Events",
            fastStart: "Throwing Warm-up - Shoulder mobility and light throwing",
            skillDevelopment: [
              "Shot Put - Push technique with standing throw",
              "Discus Throw - Spin and release fundamentals",
              "Javelin Throw - Overarm throwing for distance",
              "Safety Procedures - Understanding throwing zone safety"
            ],
            modifiedGames: "Throwing Rotation - Stations with modified implements",
            reflection: "Discuss throwing technique and safety awareness"
          },
          {
            week: 4,
            focus: "Multi-Event Competition",
            fastStart: "Event-Specific Warm-ups - Students choose their focus event",
            skillDevelopment: [
              "Pacing Strategies - Running different distances",
              "Personal Bests - Setting and achieving goals",
              "Event Transitions - Moving between track and field",
              "Performance Analysis - Reviewing technique videos"
            ],
            modifiedGames: "Mini Decathlon - Students compete in variety of events",
            reflection: "Analyze performance and set improvement goals"
          },
          {
            week: 5,
            focus: "Athletics Carnival",
            fastStart: "Team Warm-up - House or team-based preparation",
            skillDevelopment: [
              "Competition Preparation - Mental and physical readiness",
              "Event Specialization - Focused practice in chosen events",
              "Track and Field Etiquette - Sportsmanship and rules",
              "Recording Results - Understanding scoring and placing"
            ],
            modifiedGames: "School Athletics Carnival - Full competition experience",
            reflection: "Celebrate achievements and discuss athletic values"
          }
        ]
      },
      {
        slug: "squash",
        name: "Squash",
        description: "Learn racquet skills, court movement, and strategic shot placement in modified squash games.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6217",
        category: "sport-specific",
      },
      {
        slug: "rugby-league",
        name: "Modified Rugby League",
        description: "Develop ball handling, running, and passing skills in a safe, modified rugby league format.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6270",
        category: "sport-specific",
      },
      {
        slug: "golf",
        name: "Golf",
        description: "Introduction to putting, chipping, and swinging techniques through fun, skill-based activities.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6288",
        category: "sport-specific",
      },
      {
        slug: "table-tennis",
        name: "Table Tennis",
        description: "Develop hand-eye coordination, footwork, and rallying skills through table tennis activities.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6190",
        category: "sport-specific",
      },
      {
        slug: "ultimate-frisbee",
        name: "Ultimate Frisbee",
        description: "Learn throwing, catching, and strategic team play in this dynamic flying disc sport.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6323",
        category: "sport-specific",
      },
      {
        slug: "lawn-bowls",
        name: "Lawn Bowls",
        description: "Explore precision, strategy, and teamwork through modified lawn bowls activities.",
        stage: "Stage 2-3",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6257",
        category: "sport-specific",
      },
    ];

    const gameCategoriesData: InsertGameCategory[] = [
      {
        slug: "movement-exploration",
        name: "Movement Exploration Games",
        description: "Movement exploration games provide students with the opportunity to discover the body's potential for movement by experimenting with different ways of moving.",
        stage: "Early Stage 1 & Stage 1",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6686",
        relatedSports: "Fundamental movement skills, dance, gymnastics",
      },
      {
        slug: "target-games",
        name: "Target Games",
        description: "Target games are activities in which players send an object toward a target while avoiding any obstacles. Students can learn and develop the knowledge, skills and concepts associated with sports such as ten-pin bowling, lawn bowls, golf, archery and boccia.",
        stage: "Early Stage 1 & Stage 1",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6708",
        relatedSports: "Ten-pin bowling, lawn bowls, golf, archery, boccia",
      },
      {
        slug: "striking-fielding",
        name: "Striking and Fielding Games",
        description: "Striking and Fielding games are those in which one team can score points when a player strikes a ball (or similar object) and runs to designated playing areas while the other team attempts to retrieve the ball and return it to prevent their opponents from scoring. Students can learn and develop the knowledge, skills and concepts associated with sports such as softball, baseball, cricket and t-ball.",
        stage: "Stage 1",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6873",
        relatedSports: "Softball, baseball, cricket, t-ball",
      },
      {
        slug: "net-court-games",
        name: "Net and Court Games",
        description: "Net and court games involve players sending an object towards a court or target area that an opponent is defending. The aim of net and court games is to cause the object to land in the target area while making it difficult for the opponent to return the object. Students can learn and develop the knowledge, skills and concepts associated with sports such as volleyball, tennis, squash and badminton.",
        stage: "Early Stage 1 & Stage 1",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6700",
        relatedSports: "Volleyball, tennis, squash, badminton",
      },
      {
        slug: "invasion-territory",
        name: "Invasion/Territory Games",
        description: "Invasion and territory games are activities in which players with the ball score by getting the object into opponents' target while players without the ball stop opponents from scoring. Students can learn and develop the knowledge, skills and concepts associated with sports such as soccer, basketball, hockey, football, netball and rugby.",
        stage: "Stage 1",
        activityCardsUrl: "https://app.education.nsw.gov.au/sport/File/6834",
        relatedSports: "Soccer, basketball, hockey, football, netball, rugby",
      },
    ];

    const resourcesData: InsertProfessionalLearningResource[] = [
      {
        title: "School Sport - Game-based learning in sport and physical activity",
        description: "Develop your knowledge and skills of implementing a game-based approach in school sport. This e-learning course covers the fundamentals of game-based teaching, including the SAAFE principles framework for delivering effective sport sessions.",
        type: "e-learning",
        url: "https://myplsso.education.nsw.gov.au/mylearning/catalogue/details/df491e82-fcce-eb11-869d-0003ff1533fa",
        provider: "NSW Department of Education"
      },
      {
        title: "Delivering engaging sport and physical activity programs in K-2",
        description: "Develop further knowledge and skills in planning and delivering engaging sport and physical activity learning experiences to Early Stage 1 and Stage 1 students. Learn age-appropriate teaching strategies and activity modifications.",
        type: "course",
        url: "https://app.education.nsw.gov.au/sport/File/5782",
        provider: "School Sport Unit"
      },
      {
        title: "Inclusive and adaptive practices in sport and physical activity",
        description: "Learn more about delivering quality sport and physical activity lessons for all students, including those with disability. Participants will learn to use research-based frameworks to modify and adapt sport and physical activity lessons.",
        type: "e-learning",
        url: "https://myplsso.education.nsw.gov.au/mylearning/catalogue/details/27c74839-78b1-ed11-ba76-0003ff498a19",
        provider: "NSW Department of Education"
      },
      {
        title: "School Sport Unit Professional Learning",
        description: "Access a comprehensive range of professional learning opportunities provided by the School Sport Unit to enhance your teaching of sport and physical activity.",
        type: "external-link",
        url: "https://app.education.nsw.gov.au/sport/Professional-learning-opportunities",
        provider: "School Sport Unit"
      },
      {
        title: "Sport Australia - Playing for Life Resources",
        description: "Access and download a range of game-based physical activity cards on the Sport Australia website. These resources complement the School Sport teaching resource and provide additional activity ideas.",
        type: "external-link",
        url: "https://www.sportaus.gov.au/p4l",
        provider: "Sport Australia"
      }
    ];

    const overviewData: InsertOverviewContent[] = [
      {
        section: "purpose",
        title: "Purpose of the Resource",
        content: "The Sport Education teaching resource has been created to support schools in providing 150 minutes of planned moderate to vigorous physical activity per week for all years, K-10 as stated by the Sport and Physical Activity Policy. The 150 minutes must include a minimum of 60 minutes of sport per week for Years 3-6.",
        bulletPoints: []
      },
      {
        section: "implementation",
        title: "Implementation Flexibility",
        content: "The Sport education teaching resource can be adapted to meet the organisational needs of the school.",
        bulletPoints: [
          "Schools can implement the units (sports) in any order they choose",
          "You may choose to align your School sport program to be the same as the Zone PSSA sports each term",
          "You can have a number of sport units running at the one time to ensure there is enough equipment available",
          "Other schools may have all students participating in the same sport"
        ]
      }
    ];

    sportsData.forEach(sport => this.createSport(sport));
    gameCategoriesData.forEach(category => this.createGameCategory(category));
    resourcesData.forEach(resource => this.createResource(resource));
    overviewData.forEach(content => this.createOverviewContent(content));
  }

  async getSports(): Promise<SportUnit[]> {
    return Array.from(this.sports.values());
  }

  async getSportBySlug(slug: string): Promise<SportUnit | undefined> {
    return Array.from(this.sports.values()).find(sport => sport.slug === slug);
  }

  async createSport(insertSport: InsertSportUnit): Promise<SportUnit> {
    const id = randomUUID();
    const sport: SportUnit = { ...insertSport, id };
    this.sports.set(id, sport);
    return sport;
  }

  async getGameCategories(): Promise<GameCategory[]> {
    return Array.from(this.gameCategories.values());
  }

  async getGameCategoryBySlug(slug: string): Promise<GameCategory | undefined> {
    return Array.from(this.gameCategories.values()).find(cat => cat.slug === slug);
  }

  async createGameCategory(insertCategory: InsertGameCategory): Promise<GameCategory> {
    const id = randomUUID();
    const category: GameCategory = { ...insertCategory, id };
    this.gameCategories.set(id, category);
    return category;
  }

  async getResources(): Promise<ProfessionalLearningResource[]> {
    return Array.from(this.resources.values());
  }

  async createResource(insertResource: InsertProfessionalLearningResource): Promise<ProfessionalLearningResource> {
    const id = randomUUID();
    const resource: ProfessionalLearningResource = { ...insertResource, id };
    this.resources.set(id, resource);
    return resource;
  }

  async getOverviewContent(): Promise<OverviewContent[]> {
    return Array.from(this.overviewContent.values());
  }

  async createOverviewContent(insertContent: InsertOverviewContent): Promise<OverviewContent> {
    const id = randomUUID();
    const content: OverviewContent = { ...insertContent, id };
    this.overviewContent.set(id, content);
    return content;
  }
}

export const storage = new MemStorage();
