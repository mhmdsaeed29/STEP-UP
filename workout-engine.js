/* ============================================
   Workout Engine
   Exercise database + workout plan generator
   ============================================ */

// Complete exercise database with metadata
const EXERCISE_DB = {
  // ---- CHEST ----
  pushup: {
    id: 'pushup', name: 'Push-Up', muscles: ['chest', 'triceps', 'shoulders'],
    category: 'upper', difficulty: 1,
    description: 'Classic push-up. Keep your body straight, lower chest to the ground, push back up.',
    contraindicated: ['shoulder'],
    sets: { beginner: 3, intermediate: 4, advanced: 5 },
    reps: { beginner: '8-10', intermediate: '12-15', advanced: '15-20' },
    rest: '60s'
  },
  wide_pushup: {
    id: 'wide_pushup', name: 'Wide Push-Up', muscles: ['chest', 'shoulders'],
    category: 'upper', difficulty: 1,
    description: 'Hands wider than shoulder width. Emphasizes chest activation.',
    contraindicated: ['shoulder'],
    sets: { beginner: 3, intermediate: 4, advanced: 4 },
    reps: { beginner: '6-8', intermediate: '10-12', advanced: '15-18' },
    rest: '60s'
  },
  diamond_pushup: {
    id: 'diamond_pushup', name: 'Diamond Push-Up', muscles: ['triceps', 'chest'],
    category: 'upper', difficulty: 2,
    description: 'Hands close together forming a diamond. Targets triceps heavily.',
    contraindicated: ['shoulder'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '5-8', intermediate: '8-12', advanced: '12-15' },
    rest: '60s'
  },
  pike_pushup: {
    id: 'pike_pushup', name: 'Pike Push-Up', muscles: ['shoulders', 'triceps'],
    category: 'upper', difficulty: 2,
    description: 'Hips high, body in inverted V. Targets shoulders like an overhead press.',
    contraindicated: ['shoulder', 'neck'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '5-8', intermediate: '8-10', advanced: '10-15' },
    rest: '60s'
  },
  wall_pushup: {
    id: 'wall_pushup', name: 'Wall Push-Up', muscles: ['chest', 'shoulders'],
    category: 'upper', difficulty: 0,
    description: 'Push-up against a wall. Great for beginners or those with shoulder issues.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 3 },
    reps: { beginner: '10-15', intermediate: '15-20', advanced: '20-25' },
    rest: '45s'
  },

  // ---- TRICEPS ----
  tricep_dip: {
    id: 'tricep_dip', name: 'Tricep Dip', muscles: ['triceps', 'shoulders'],
    category: 'upper', difficulty: 1,
    description: 'Using a chair or bench. Lower body by bending elbows, push back up.',
    contraindicated: ['shoulder'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '6-8', intermediate: '10-12', advanced: '12-15' },
    rest: '60s'
  },

  // ---- LEGS ----
  squat: {
    id: 'squat', name: 'Squat', muscles: ['quads', 'glutes', 'hamstrings'],
    category: 'lower', difficulty: 1,
    description: 'Stand with feet shoulder width, lower hips as if sitting, drive back up.',
    contraindicated: ['knee'],
    sets: { beginner: 3, intermediate: 4, advanced: 5 },
    reps: { beginner: '10-12', intermediate: '15-20', advanced: '20-25' },
    rest: '60s'
  },
  lunge: {
    id: 'lunge', name: 'Lunge', muscles: ['quads', 'glutes', 'hamstrings'],
    category: 'lower', difficulty: 1,
    description: 'Step forward, lower back knee toward ground, push back to start.',
    contraindicated: ['knee', 'ankle'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '8/leg', intermediate: '12/leg', advanced: '15/leg' },
    rest: '60s'
  },
  wall_sit: {
    id: 'wall_sit', name: 'Wall Sit', muscles: ['quads', 'glutes'],
    category: 'lower', difficulty: 1,
    description: 'Lean against wall with knees at 90°. Hold for time.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '20s', intermediate: '30s', advanced: '45s' },
    rest: '60s'
  },
  glute_bridge: {
    id: 'glute_bridge', name: 'Glute Bridge', muscles: ['glutes', 'hamstrings', 'core'],
    category: 'lower', difficulty: 0,
    description: 'Lie on back, knees bent, drive hips toward ceiling. Squeeze glutes at top.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '10-12', intermediate: '15-18', advanced: '20-25' },
    rest: '45s'
  },
  calf_raise: {
    id: 'calf_raise', name: 'Calf Raise', muscles: ['calves'],
    category: 'lower', difficulty: 0,
    description: 'Stand on edge of step, raise onto toes, lower slowly.',
    contraindicated: ['ankle'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '12-15', intermediate: '15-20', advanced: '20-30' },
    rest: '30s'
  },
  step_up: {
    id: 'step_up', name: 'Step-Up', muscles: ['quads', 'glutes', 'calves'],
    category: 'lower', difficulty: 1,
    description: 'Step onto a platform or sturdy chair, drive through heel.',
    contraindicated: ['knee', 'ankle'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '8/leg', intermediate: '10/leg', advanced: '15/leg' },
    rest: '60s'
  },
  donkey_kick: {
    id: 'donkey_kick', name: 'Donkey Kick', muscles: ['glutes', 'hamstrings'],
    category: 'lower', difficulty: 0,
    description: 'On all fours, kick one leg back and up. Squeeze glute at top.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '10/leg', intermediate: '15/leg', advanced: '20/leg' },
    rest: '30s'
  },
  seated_leg_ext: {
    id: 'seated_leg_ext', name: 'Seated Leg Extension', muscles: ['quads'],
    category: 'lower', difficulty: 0,
    description: 'Sit on chair, extend one leg straight, hold, lower slowly. Knee-friendly.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '10/leg', intermediate: '12/leg', advanced: '15/leg' },
    rest: '30s'
  },

  // ---- CORE ----
  plank: {
    id: 'plank', name: 'Plank', muscles: ['core', 'abs', 'shoulders'],
    category: 'core', difficulty: 1,
    description: 'Hold push-up position on forearms. Keep body straight like a board.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '20s', intermediate: '30-45s', advanced: '60s+' },
    rest: '45s'
  },
  side_plank: {
    id: 'side_plank', name: 'Side Plank', muscles: ['core', 'shoulders'],
    category: 'core', difficulty: 1,
    description: 'Support body on one forearm, stack feet. Hold for time.',
    contraindicated: ['shoulder'],
    sets: { beginner: 2, intermediate: 3, advanced: 3 },
    reps: { beginner: '15s/side', intermediate: '25s/side', advanced: '40s/side' },
    rest: '30s'
  },
  crunch: {
    id: 'crunch', name: 'Crunch', muscles: ['abs', 'core'],
    category: 'core', difficulty: 0,
    description: 'Lie on back, knees bent, curl upper body toward knees.',
    contraindicated: ['neck'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '10-15', intermediate: '15-20', advanced: '25-30' },
    rest: '30s'
  },
  bicycle_crunch: {
    id: 'bicycle_crunch', name: 'Bicycle Crunch', muscles: ['abs', 'core'],
    category: 'core', difficulty: 1,
    description: 'Lie on back, bring opposite elbow to knee in cycling motion.',
    contraindicated: ['neck'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '10/side', intermediate: '15/side', advanced: '20/side' },
    rest: '30s'
  },
  leg_raise: {
    id: 'leg_raise', name: 'Leg Raise', muscles: ['abs', 'core'],
    category: 'core', difficulty: 1,
    description: 'Lie on back, legs straight. Raise legs to 90°, lower slowly.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '8-10', intermediate: '12-15', advanced: '15-20' },
    rest: '45s'
  },
  flutter_kick: {
    id: 'flutter_kick', name: 'Flutter Kick', muscles: ['abs', 'core'],
    category: 'core', difficulty: 1,
    description: 'Lie on back, legs slightly elevated, alternate kicking up and down.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '15s', intermediate: '25s', advanced: '40s' },
    rest: '30s'
  },
  dead_bug: {
    id: 'dead_bug', name: 'Dead Bug', muscles: ['abs', 'core'],
    category: 'core', difficulty: 0,
    description: 'Lie on back, arms and legs up. Extend opposite arm/leg, return.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '8/side', intermediate: '10/side', advanced: '15/side' },
    rest: '30s'
  },
  shoulder_tap: {
    id: 'shoulder_tap', name: 'Shoulder Tap', muscles: ['core', 'shoulders'],
    category: 'core', difficulty: 1,
    description: 'In plank position, tap opposite shoulder with each hand.',
    contraindicated: ['shoulder'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '8/side', intermediate: '12/side', advanced: '15/side' },
    rest: '30s'
  },

  // ---- FULL BODY / CARDIO ----
  burpee: {
    id: 'burpee', name: 'Burpee', muscles: ['chest', 'quads', 'core', 'shoulders'],
    category: 'cardio', difficulty: 2,
    description: 'Squat, jump to plank, push-up optional, jump back, explode up.',
    contraindicated: ['knee', 'ankle', 'shoulder'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '5-8', intermediate: '10-12', advanced: '15-20' },
    rest: '90s'
  },
  mountain_climber: {
    id: 'mountain_climber', name: 'Mountain Climber', muscles: ['core', 'shoulders', 'quads'],
    category: 'cardio', difficulty: 1,
    description: 'In plank, drive knees to chest alternately at pace.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '20s', intermediate: '30s', advanced: '45s' },
    rest: '60s'
  },
  jumping_jack: {
    id: 'jumping_jack', name: 'Jumping Jack', muscles: ['shoulders', 'quads', 'calves'],
    category: 'cardio', difficulty: 0,
    description: 'Jump feet apart and raise arms overhead, jump back together.',
    contraindicated: ['ankle'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '20', intermediate: '30', advanced: '50' },
    rest: '30s'
  },
  high_knee: {
    id: 'high_knee', name: 'High Knees', muscles: ['quads', 'core', 'calves'],
    category: 'cardio', difficulty: 1,
    description: 'Run in place, driving knees as high as possible.',
    contraindicated: ['knee', 'ankle'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '20s', intermediate: '30s', advanced: '45s' },
    rest: '45s'
  },
  inchworm: {
    id: 'inchworm', name: 'Inchworm', muscles: ['core', 'shoulders', 'hamstrings'],
    category: 'cardio', difficulty: 1,
    description: 'Stand, bend forward, walk hands to plank, walk feet to hands, stand.',
    contraindicated: [],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '5', intermediate: '8', advanced: '10' },
    rest: '60s'
  },

  // ---- BACK ----
  superman: {
    id: 'superman', name: 'Superman', muscles: ['back', 'glutes'],
    category: 'upper', difficulty: 0,
    description: 'Lie face down, lift arms and legs off ground simultaneously.',
    contraindicated: ['neck'],
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: { beginner: '8-10', intermediate: '12-15', advanced: '15-20' },
    rest: '45s'
  }
};

// Workout plan templates based on goals and fitness level
const WORKOUT_TEMPLATES = {
  lean: {
    name: 'Lean & Toned',
    focus: 'Balanced cardio + strength for fat loss and toning',
    split: {
      beginner: [
        { day: 'Monday', type: 'Full Body', exercises: ['squat', 'pushup', 'plank', 'glute_bridge', 'jumping_jack'] },
        { day: 'Tuesday', type: 'Rest', exercises: [] },
        { day: 'Wednesday', type: 'Cardio + Core', exercises: ['high_knee', 'mountain_climber', 'crunch', 'flutter_kick', 'jumping_jack'] },
        { day: 'Thursday', type: 'Rest', exercises: [] },
        { day: 'Friday', type: 'Full Body', exercises: ['lunge', 'wall_pushup', 'leg_raise', 'calf_raise', 'inchworm'] },
        { day: 'Saturday', type: 'Active Recovery', exercises: ['dead_bug', 'glute_bridge', 'wall_sit'] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ],
      intermediate: [
        { day: 'Monday', type: 'Upper Body + Core', exercises: ['pushup', 'diamond_pushup', 'tricep_dip', 'plank', 'shoulder_tap'] },
        { day: 'Tuesday', type: 'Lower Body + Cardio', exercises: ['squat', 'lunge', 'glute_bridge', 'calf_raise', 'high_knee'] },
        { day: 'Wednesday', type: 'Cardio HIIT', exercises: ['burpee', 'mountain_climber', 'jumping_jack', 'high_knee'] },
        { day: 'Thursday', type: 'Rest', exercises: [] },
        { day: 'Friday', type: 'Full Body', exercises: ['wide_pushup', 'squat', 'plank', 'superman', 'bicycle_crunch'] },
        { day: 'Saturday', type: 'Core + Cardio', exercises: ['leg_raise', 'flutter_kick', 'mountain_climber', 'crunch', 'side_plank'] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ],
      advanced: [
        { day: 'Monday', type: 'Upper Power', exercises: ['diamond_pushup', 'pike_pushup', 'wide_pushup', 'tricep_dip', 'shoulder_tap', 'plank'] },
        { day: 'Tuesday', type: 'Lower Power', exercises: ['squat', 'lunge', 'step_up', 'glute_bridge', 'calf_raise', 'wall_sit'] },
        { day: 'Wednesday', type: 'HIIT Cardio', exercises: ['burpee', 'mountain_climber', 'high_knee', 'jumping_jack', 'inchworm'] },
        { day: 'Thursday', type: 'Core Shred', exercises: ['plank', 'side_plank', 'bicycle_crunch', 'leg_raise', 'flutter_kick', 'dead_bug'] },
        { day: 'Friday', type: 'Full Body Blast', exercises: ['pushup', 'squat', 'burpee', 'superman', 'mountain_climber', 'plank'] },
        { day: 'Saturday', type: 'Active Recovery', exercises: ['glute_bridge', 'dead_bug', 'inchworm', 'calf_raise'] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ]
    }
  },
  athletic: {
    name: 'Athletic',
    focus: 'Functional strength + explosiveness',
    split: {
      beginner: [
        { day: 'Monday', type: 'Full Body', exercises: ['squat', 'pushup', 'plank', 'superman', 'jumping_jack'] },
        { day: 'Tuesday', type: 'Rest', exercises: [] },
        { day: 'Wednesday', type: 'Lower + Core', exercises: ['lunge', 'glute_bridge', 'calf_raise', 'crunch', 'mountain_climber'] },
        { day: 'Thursday', type: 'Rest', exercises: [] },
        { day: 'Friday', type: 'Upper + Cardio', exercises: ['pushup', 'tricep_dip', 'plank', 'shoulder_tap', 'high_knee'] },
        { day: 'Saturday', type: 'Rest', exercises: [] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ],
      intermediate: [
        { day: 'Monday', type: 'Push + Core', exercises: ['pushup', 'wide_pushup', 'pike_pushup', 'plank', 'shoulder_tap'] },
        { day: 'Tuesday', type: 'Legs + Cardio', exercises: ['squat', 'lunge', 'step_up', 'calf_raise', 'high_knee'] },
        { day: 'Wednesday', type: 'Rest', exercises: [] },
        { day: 'Thursday', type: 'Full Body HIIT', exercises: ['burpee', 'mountain_climber', 'squat', 'pushup', 'jumping_jack'] },
        { day: 'Friday', type: 'Core + Posterior', exercises: ['superman', 'glute_bridge', 'donkey_kick', 'bicycle_crunch', 'leg_raise'] },
        { day: 'Saturday', type: 'Cardio Endurance', exercises: ['jumping_jack', 'high_knee', 'mountain_climber', 'inchworm'] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ],
      advanced: [
        { day: 'Monday', type: 'Upper Power', exercises: ['diamond_pushup', 'pike_pushup', 'wide_pushup', 'tricep_dip', 'shoulder_tap', 'superman'] },
        { day: 'Tuesday', type: 'Lower Power', exercises: ['squat', 'lunge', 'step_up', 'glute_bridge', 'donkey_kick', 'calf_raise'] },
        { day: 'Wednesday', type: 'HIIT Circuit', exercises: ['burpee', 'mountain_climber', 'high_knee', 'pushup', 'squat', 'jumping_jack'] },
        { day: 'Thursday', type: 'Core + Stability', exercises: ['plank', 'side_plank', 'dead_bug', 'bicycle_crunch', 'leg_raise', 'flutter_kick'] },
        { day: 'Friday', type: 'Full Body Strength', exercises: ['pushup', 'squat', 'pike_pushup', 'lunge', 'superman', 'plank'] },
        { day: 'Saturday', type: 'Cardio + Mobility', exercises: ['inchworm', 'jumping_jack', 'glute_bridge', 'high_knee', 'dead_bug'] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ]
    }
  },
  muscular: {
    name: 'Muscular',
    focus: 'Maximum muscle building with high volume bodyweight training',
    split: {
      beginner: [
        { day: 'Monday', type: 'Upper Body', exercises: ['pushup', 'wide_pushup', 'tricep_dip', 'superman', 'plank'] },
        { day: 'Tuesday', type: 'Lower Body', exercises: ['squat', 'lunge', 'glute_bridge', 'calf_raise', 'wall_sit'] },
        { day: 'Wednesday', type: 'Rest', exercises: [] },
        { day: 'Thursday', type: 'Full Body', exercises: ['pushup', 'squat', 'plank', 'superman', 'mountain_climber'] },
        { day: 'Friday', type: 'Rest', exercises: [] },
        { day: 'Saturday', type: 'Core + Arms', exercises: ['diamond_pushup', 'crunch', 'leg_raise', 'tricep_dip', 'shoulder_tap'] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ],
      intermediate: [
        { day: 'Monday', type: 'Chest + Triceps', exercises: ['pushup', 'wide_pushup', 'diamond_pushup', 'tricep_dip', 'plank'] },
        { day: 'Tuesday', type: 'Legs + Glutes', exercises: ['squat', 'lunge', 'step_up', 'glute_bridge', 'donkey_kick', 'calf_raise'] },
        { day: 'Wednesday', type: 'Core + Back', exercises: ['superman', 'plank', 'side_plank', 'bicycle_crunch', 'leg_raise', 'flutter_kick'] },
        { day: 'Thursday', type: 'Rest', exercises: [] },
        { day: 'Friday', type: 'Shoulders + Arms', exercises: ['pike_pushup', 'diamond_pushup', 'tricep_dip', 'shoulder_tap', 'pushup'] },
        { day: 'Saturday', type: 'Legs + Core', exercises: ['squat', 'wall_sit', 'glute_bridge', 'crunch', 'mountain_climber'] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ],
      advanced: [
        { day: 'Monday', type: 'Chest + Triceps', exercises: ['wide_pushup', 'pushup', 'diamond_pushup', 'tricep_dip', 'plank', 'shoulder_tap'] },
        { day: 'Tuesday', type: 'Legs Hypertrophy', exercises: ['squat', 'lunge', 'step_up', 'wall_sit', 'glute_bridge', 'donkey_kick', 'calf_raise'] },
        { day: 'Wednesday', type: 'Shoulders + Back', exercises: ['pike_pushup', 'superman', 'side_plank', 'inchworm', 'shoulder_tap'] },
        { day: 'Thursday', type: 'Core Destruction', exercises: ['plank', 'bicycle_crunch', 'leg_raise', 'flutter_kick', 'dead_bug', 'side_plank', 'crunch'] },
        { day: 'Friday', type: 'Full Body Power', exercises: ['burpee', 'pushup', 'squat', 'pike_pushup', 'lunge', 'mountain_climber'] },
        { day: 'Saturday', type: 'Arms + Accessory', exercises: ['diamond_pushup', 'tricep_dip', 'pushup', 'calf_raise', 'glute_bridge'] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ]
    }
  },
  shredded: {
    name: 'Shredded',
    focus: 'High intensity + high volume for maximum definition',
    split: {
      beginner: [
        { day: 'Monday', type: 'Full Body + Cardio', exercises: ['squat', 'pushup', 'plank', 'jumping_jack', 'mountain_climber'] },
        { day: 'Tuesday', type: 'Core Focus', exercises: ['crunch', 'leg_raise', 'plank', 'glute_bridge', 'dead_bug'] },
        { day: 'Wednesday', type: 'Rest', exercises: [] },
        { day: 'Thursday', type: 'Upper + HIIT', exercises: ['pushup', 'tricep_dip', 'jumping_jack', 'shoulder_tap', 'high_knee'] },
        { day: 'Friday', type: 'Lower + Core', exercises: ['squat', 'lunge', 'calf_raise', 'flutter_kick', 'mountain_climber'] },
        { day: 'Saturday', type: 'Rest', exercises: [] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ],
      intermediate: [
        { day: 'Monday', type: 'Push + HIIT', exercises: ['pushup', 'diamond_pushup', 'pike_pushup', 'burpee', 'plank', 'mountain_climber'] },
        { day: 'Tuesday', type: 'Legs + Cardio', exercises: ['squat', 'lunge', 'step_up', 'high_knee', 'calf_raise', 'wall_sit'] },
        { day: 'Wednesday', type: 'Core Burn', exercises: ['plank', 'side_plank', 'bicycle_crunch', 'leg_raise', 'flutter_kick', 'dead_bug'] },
        { day: 'Thursday', type: 'Rest', exercises: [] },
        { day: 'Friday', type: 'Full Body HIIT', exercises: ['burpee', 'pushup', 'squat', 'mountain_climber', 'jumping_jack', 'tricep_dip'] },
        { day: 'Saturday', type: 'Posterior + Core', exercises: ['superman', 'glute_bridge', 'donkey_kick', 'crunch', 'shoulder_tap', 'inchworm'] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ],
      advanced: [
        { day: 'Monday', type: 'Upper Shred', exercises: ['wide_pushup', 'diamond_pushup', 'pike_pushup', 'tricep_dip', 'pushup', 'shoulder_tap', 'plank'] },
        { day: 'Tuesday', type: 'Lower Shred', exercises: ['squat', 'lunge', 'step_up', 'wall_sit', 'glute_bridge', 'donkey_kick', 'calf_raise'] },
        { day: 'Wednesday', type: 'HIIT Madness', exercises: ['burpee', 'mountain_climber', 'high_knee', 'jumping_jack', 'pushup', 'squat'] },
        { day: 'Thursday', type: 'Core Annihilation', exercises: ['plank', 'side_plank', 'bicycle_crunch', 'leg_raise', 'flutter_kick', 'dead_bug', 'crunch'] },
        { day: 'Friday', type: 'Full Body Power', exercises: ['pushup', 'squat', 'burpee', 'pike_pushup', 'lunge', 'mountain_climber', 'superman'] },
        { day: 'Saturday', type: 'Cardio + Accessories', exercises: ['high_knee', 'jumping_jack', 'inchworm', 'calf_raise', 'glute_bridge', 'dead_bug'] },
        { day: 'Sunday', type: 'Rest', exercises: [] }
      ]
    }
  }
};

class WorkoutEngine {
  constructor() {
    this.profile = null;
    this.plan = null;
  }

  setProfile(profile) {
    this.profile = profile;
  }

  // Determine fitness level from profile data
  getFitnessLevel() {
    if (!this.profile) return 'beginner';
    const activity = this.profile.activity; // sedentary, lightly, moderately, very
    const days = parseInt(this.profile.daysPerWeek) || 3;

    if (days <= 2 || activity === 'sedentary') return 'beginner';
    if (days >= 5 || activity === 'very') return 'advanced';
    return 'intermediate';
  }

  // Map goal body type to focus area
  getGoalTemplate() {
    if (!this.profile) return 'lean';
    return this.profile.goalBody || 'lean';
  }

  // Filter exercises based on injuries
  getValidExercises() {
    const injuries = this.profile?.injuries || [];
    const allIds = Object.keys(EXERCISE_DB);
    if (injuries.includes('none') || injuries.length === 0) return allIds;

    return allIds.filter(id => {
      const ex = EXERCISE_DB[id];
      if (!ex) return false;
      return !ex.contraindicated.some(ci => injuries.includes(ci));
    });
  }

  // Distribute workout days evenly across the week
  distributeDays(n) {
    const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const patterns = {
      1: [0, 0, 1, 0, 0, 0, 0],
      2: [1, 0, 0, 1, 0, 0, 0],
      3: [1, 0, 1, 0, 1, 0, 0],
      4: [1, 1, 0, 1, 1, 0, 0],
      5: [1, 1, 0, 1, 1, 1, 0],
      6: [1, 1, 1, 1, 1, 1, 0],
      7: [1, 1, 1, 1, 1, 1, 1]
    };
    const p = patterns[n] || patterns[3];
    return dayNames.map((name, i) => ({
      dayName: name,
      isWorkout: p[i] === 1,
      index: i
    }));
  }

  // Generate the complete workout plan
  generatePlan() {
    const daysPerWeek = parseInt(this.profile?.daysPerWeek) || 3;
    const targetDuration = parseInt(this.profile?.duration) || 30; // 15, 30, 45, 60
    const level = this.getFitnessLevel();
    const validExerciseIds = this.getValidExercises();
    
    // Scale number of exercises based on duration (approx 5 mins per exercise including rest)
    const numExercises = Math.max(3, Math.floor(targetDuration / 6));

    const schedule = this.distributeDays(daysPerWeek);
    
    this.plan = schedule.map(dayObj => {
      if (!dayObj.isWorkout) {
        return { day: dayObj.dayName, type: 'Rest', exercises: [], exerciseDetails: [] };
      }

      const dayExercises = [];
      const usedIds = new Set();
      
      // Basic rotation for balanced full body
      const sequence = ['lower', 'upper', 'core', 'cardio'];
      let seqIndex = dayObj.index; // start sequence differently each day

      for(let i = 0; i < numExercises; i++) {
        const targetCategory = sequence[(seqIndex + i) % sequence.length];
        const candidates = validExerciseIds.filter(id => {
          const ex = EXERCISE_DB[id];
          return ex.category === targetCategory && !usedIds.has(id);
        });

        if (candidates.length > 0) {
          const picked = candidates[Math.floor(Math.random() * candidates.length)];
          dayExercises.push(picked);
          usedIds.add(picked);
        } else {
          // Fallback to any valid unused exercise
          const fallback = validExerciseIds.filter(id => !usedIds.has(id));
          if (fallback.length > 0) {
            const picked = fallback[Math.floor(Math.random() * fallback.length)];
            dayExercises.push(picked);
            usedIds.add(picked);
          }
        }
      }

      const exerciseDetails = dayExercises.map(id => {
        const ex = EXERCISE_DB[id];
        return {
          ...ex,
          sets: ex.sets[level],
          reps: ex.reps[level]
        };
      });

      return { 
        day: dayObj.dayName, 
        type: `Full Body (${targetDuration}m)`, 
        exercises: dayExercises,
        exerciseDetails 
      };
    });

    return this.plan;
  }

  // Get workout summary stats
  getSummary() {
    if (!this.plan) return null;

    const workoutDays = this.plan.filter(d => d.exercises.length > 0);
    const totalExercises = workoutDays.reduce((sum, d) => sum + d.exerciseDetails.length, 0);
    const allMuscles = new Set();
    workoutDays.forEach(d => {
      d.exerciseDetails.forEach(ex => {
        ex.muscles.forEach(m => allMuscles.add(m));
      });
    });

    return {
      daysPerWeek: workoutDays.length,
      totalExercises,
      musclesCovered: allMuscles.size,
      level: this.getFitnessLevel(),
      goal: this.getGoalTemplate()
    };
  }

  // Calculate estimated calories burned per workout
  getEstimatedCaloriesBurned(dayIndex) {
    if (!this.plan || !this.plan[dayIndex]) return 0;
    const day = this.plan[dayIndex];
    if (day.exercises.length === 0) return 0;

    const weight = this.profile?.weight || 70; // kg
    const level = this.getFitnessLevel();
    const baseCalPerMin = weight * 0.08;

    let totalMins = 0;
    day.exerciseDetails.forEach(ex => {
      const sets = ex.sets;
      const minsPerSet = ex.category === 'cardio' ? 2 : 1.5;
      totalMins += sets * minsPerSet;
    });

    const intensityMultiplier = level === 'beginner' ? 0.8 : level === 'intermediate' ? 1 : 1.2;
    return Math.round(totalMins * baseCalPerMin * intensityMultiplier);
  }

  // Get estimated workout duration
  getEstimatedDuration(dayIndex) {
    if (!this.plan || !this.plan[dayIndex]) return 0;
    const day = this.plan[dayIndex];
    if (day.exercises.length === 0) return 0;

    let totalMins = 5; // warm-up
    day.exerciseDetails.forEach(ex => {
      const sets = ex.sets;
      const restSec = parseInt(ex.rest) || 60;
      const workSec = ex.category === 'cardio' ? 45 : 30;
      totalMins += (sets * (workSec + restSec)) / 60;
    });
    totalMins += 3; // cool-down

    return Math.round(totalMins);
  }
}

// Auto-map animation types based on exercise keywords
Object.keys(EXERCISE_DB).forEach(key => {
  if (key.includes('squat') || key.includes('wall_sit')) {
    EXERCISE_DB[key].animType = 'squat';
  } else if (key.includes('lunge') || key.includes('step_up')) {
    EXERCISE_DB[key].animType = 'lunge';
  } else if (key.includes('plank') || key.includes('mountain_climber')) {
    EXERCISE_DB[key].animType = 'plank';
  } else if (key.includes('crunch') || key.includes('sit_up') || key.includes('leg_raise') || key.includes('flutter_kick') || key.includes('dead_bug')) {
    EXERCISE_DB[key].animType = 'crunch';
  } else if (key.includes('pull') || key.includes('chin') || key.includes('row')) {
    EXERCISE_DB[key].animType = 'pullup';
  } else if (key.includes('dip') || key.includes('tricep')) {
    EXERCISE_DB[key].animType = 'dip';
  } else if (key.includes('calf_raise') || key.includes('jump')) {
    EXERCISE_DB[key].animType = 'calf_raise';
  } else {
    // pushup, burpee, or default
    EXERCISE_DB[key].animType = 'pushup'; 
  }
});
