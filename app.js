/* ============================================
   Project STEP-UP — Core Application Logic
   State management, wizard, routing, UI
   ============================================ */

class StepUpApp {
  constructor() {
    this.currentScreen = 'landing';
    this.wizardStep = 0;
    this.totalSteps = 11;
    this.profile = {};
    this.workoutEngine = new WorkoutEngine();
    this.mealEngine = new MealEngine();
    this.animators = [];

    this.init();
  }

  init() {
    this.loadProfile();
    this.mealEngine.loadLog();
    this.bindEvents();
    this.updateWizardProgress();

    // If profile exists, go to dashboard
    if (this.profile && this.profile.completed) {
      this.workoutEngine.setProfile(this.profile);
      this.mealEngine.setProfile(this.profile);
      this.navigateTo('dashboard');
    } else if (this.profile && this.profile.lastStep !== undefined) {
      this.wizardStep = this.profile.lastStep;
      this.navigateTo('wizard');
      this.showWizardStep(this.wizardStep);
    }
  }

  // ---- State Management ----

  loadProfile() {
    try {
      const saved = localStorage.getItem('stepup_profile');
      if (saved) {
        this.profile = JSON.parse(saved);
      }
    } catch (e) {
      this.profile = {};
    }
  }

  saveProfile() {
    localStorage.setItem('stepup_profile', JSON.stringify(this.profile));
  }

  resetProfile() {
    localStorage.removeItem('stepup_profile');
    localStorage.removeItem('stepup_calorie_log');
    this.profile = {};
    this.mealEngine.calorieLog = [];
    this.wizardStep = 0;
    this.navigateTo('landing');
  }

  // ---- Navigation ----

  navigateTo(screenId) {
    // Stop all animators
    this.animators.forEach(a => a.stop());
    this.animators = [];

    // Hide all screens
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

    // Show target screen
    const screen = document.getElementById(screenId);
    if (screen) {
      screen.classList.add('active');
      this.currentScreen = screenId;
    }

    // Update navbar
    const navbar = document.querySelector('.navbar');
    if (screenId === 'landing' || screenId === 'wizard') {
      navbar.classList.remove('visible');
    } else {
      navbar.classList.add('visible');
    }

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.dataset.screen === screenId) {
        link.classList.add('active');
      }
    });

    // Screen-specific initialization
    if (screenId === 'dashboard') this.renderDashboard();
    if (screenId === 'workout') this.renderWorkout();
    if (screenId === 'meals') this.renderMeals();
    if (screenId === 'calories') this.renderCalories();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---- Event Binding ----

  bindEvents() {
    // Landing CTA
    document.getElementById('startBtn')?.addEventListener('click', () => {
      this.navigateTo('wizard');
      this.wizardStep = 0;
      this.profile = {}; 
      this.showWizardStep(0);
    });

    // Navbar links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        const screen = link.dataset.screen;
        if (screen) this.navigateTo(screen);
        // Close mobile nav
        document.querySelector('.navbar-links')?.classList.remove('show');
      });
    });

    // Mobile nav toggle
    document.querySelector('.nav-toggle')?.addEventListener('click', () => {
      document.querySelector('.navbar-links')?.classList.toggle('show');
    });

    // Wizard navigation
    document.getElementById('wizardNext')?.addEventListener('click', () => this.wizardNext());
    document.getElementById('wizardBack')?.addEventListener('click', () => this.wizardBack());

    // Option cards (single select)
    document.querySelectorAll('.options-grid .option-card').forEach(card => {
      card.addEventListener('click', () => {
        const group = card.closest('.options-grid');
        group.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });

    // Body type cards
    document.querySelectorAll('.body-type-grid .body-type-card').forEach(card => {
      card.addEventListener('click', () => {
        const grid = card.closest('.body-type-grid');
        grid.querySelectorAll('.body-type-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });

    // Injury cards (multi-select)
    document.querySelectorAll('.injury-grid .injury-card').forEach(card => {
      card.addEventListener('click', () => {
        const isNone = card.dataset.injury === 'none';
        const grid = card.closest('.injury-grid');

        if (isNone) {
          // If "None" clicked, deselect all others
          grid.querySelectorAll('.injury-card').forEach(c => {
            c.classList.remove('selected');
            c.classList.remove('none-selected');
          });
          card.classList.add('none-selected');
        } else {
          // Deselect "None" if it was selected
          const noneCard = grid.querySelector('[data-injury="none"]');
          noneCard?.classList.remove('none-selected');
          card.classList.toggle('selected');
        }
      });
    });

    // Reset button
    document.getElementById('resetBtn')?.addEventListener('click', () => {
      if (confirm('Are you sure? This will reset all your data.')) {
        this.resetProfile();
      }
    });

    // Regenerate meals
    document.getElementById('regenerateMeals')?.addEventListener('click', () => {
      this.renderMeals();
      this.showToast('New meal plan generated!', 'success');
    });

    // Calorie tracker - search
    const calorieSearch = document.getElementById('calorieSearch');
    if (calorieSearch) {
      calorieSearch.addEventListener('input', (e) => this.handleFoodSearch(e.target.value));
      calorieSearch.addEventListener('focus', (e) => {
        if (e.target.value.length >= 2) this.handleFoodSearch(e.target.value);
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-wrapper')) {
          document.getElementById('searchResults')?.classList.remove('show');
        }
      });
    }

    // Timeline Slider
    const modifierSlider = document.getElementById('modifierSlider');
    if (modifierSlider) {
      modifierSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        document.getElementById('sliderValueText').textContent = (val > 0 ? '+' : '') + val + ' kcal';
      });
      modifierSlider.addEventListener('change', (e) => {
        const val = parseInt(e.target.value);
        this.profile.calorieModifier = val;
        this.saveProfile();
        this.mealEngine.setProfile(this.profile); // Recalculate
        this.renderDashboard();
      });
    }

    // Dashboard Settings
    const dashboardDaysSelect = document.getElementById('dashboardDaysSelect');
    if (dashboardDaysSelect) {
      dashboardDaysSelect.addEventListener('change', (e) => {
        this.profile.daysPerWeek = parseInt(e.target.value);
        this.saveProfile();
        this.workoutEngine.generatePlan();
        this.renderDashboard();
      });
    }
    
    const dashboardDurationSelect = document.getElementById('dashboardDurationSelect');
    if (dashboardDurationSelect) {
      dashboardDurationSelect.addEventListener('change', (e) => {
        this.profile.duration = parseInt(e.target.value);
        this.saveProfile();
        this.workoutEngine.generatePlan();
        this.renderDashboard();
      });
    }

    // Meal type tabs for calorie tracker
    document.querySelectorAll('.meal-type-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.meal-type-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });
  }

  // ---- Wizard Logic ----

  showWizardStep(stepIndex) {
    document.querySelectorAll('.wizard-step').forEach(s => s.classList.remove('active'));
    const step = document.getElementById(`step${stepIndex}`);
    if (step) step.classList.add('active');

    this.wizardStep = stepIndex;
    this.updateWizardProgress();

    // Update back button visibility
    const backBtn = document.getElementById('wizardBack');
    if (backBtn) {
      backBtn.style.visibility = stepIndex === 0 ? 'hidden' : 'visible';
    }

    // Update next button text
    const nextBtn = document.getElementById('wizardNext');
    if (nextBtn) {
      if (stepIndex === this.totalSteps - 1) {
        nextBtn.innerHTML = 'Generate My Plan ✨';
      } else {
        nextBtn.innerHTML = 'Continue →';
      }
    }
  }

  updateWizardProgress() {
    // Update dots
    document.querySelectorAll('.progress-dot').forEach((dot, i) => {
      dot.classList.remove('active', 'completed');
      if (i === this.wizardStep) dot.classList.add('active');
      else if (i < this.wizardStep) dot.classList.add('completed');
    });

    // Update progress bar
    const fill = document.querySelector('.wizard-progress-fill');
    if (fill) {
      const pct = ((this.wizardStep + 1) / this.totalSteps) * 100;
      fill.style.width = pct + '%';
    }
  }

  collectStepData() {
    switch (this.wizardStep) {
      case 0: { // Basic info
        this.profile.age = document.getElementById('inputAge')?.value;
        this.profile.heightFeet = document.getElementById('inputHeightFt')?.value;
        this.profile.heightInches = document.getElementById('inputHeightIn')?.value;
        this.profile.weight = document.getElementById('inputWeight')?.value;
        this.profile.targetWeight = document.getElementById('inputTargetWeight')?.value || this.profile.weight;
        this.profile.gender = document.querySelector('#step0 .option-card.selected')?.dataset.value || 'male';
        if (!this.profile.age || !this.profile.heightFeet || !this.profile.weight) {
          this.showToast('Please fill in all fields', 'error');
          return false;
        }
        break;
      }
      case 1: { // Activity level
        const selected = document.querySelector('#step1 .option-card.selected');
        if (!selected) { this.showToast('Please select an option', 'error'); return false; }
        this.profile.activity = selected.dataset.value;
        break;
      }
      case 2: { // Drinking
        const selected = document.querySelector('#step2 .option-card.selected');
        if (!selected) { this.showToast('Please select an option', 'error'); return false; }
        this.profile.drinks = selected.dataset.value;
        break;
      }
      case 3: { // Smoking
        const selected = document.querySelector('#step3 .option-card.selected');
        if (!selected) { this.showToast('Please select an option', 'error'); return false; }
        this.profile.smokes = selected.dataset.value;
        break;
      }
      case 4: { // Workout frequency
        const selected = document.querySelector('#step4 .option-card.selected');
        if (!selected) { this.showToast('Please select how many days', 'error'); return false; }
        this.profile.daysPerWeek = parseInt(selected.dataset.value);
        break;
      }
      case 5: { // Workout duration
        const selected = document.querySelector('#step5 .option-card.selected');
        if (!selected) { this.showToast('Please select a duration', 'error'); return false; }
        this.profile.duration = parseInt(selected.dataset.value);
        break;
      }
      case 6: { // Current body type
        const selected = document.querySelector('#step6 .body-type-card.selected');
        if (!selected) { this.showToast('Please select your current body type', 'error'); return false; }
        this.profile.currentBody = selected.dataset.value;
        break;
      }
      case 7: { // Goal body type
        const selected = document.querySelector('#step7 .body-type-card.selected');
        if (!selected) { this.showToast('Please select your goal body type', 'error'); return false; }
        this.profile.goalBody = selected.dataset.value;
        break;
      }
      case 8: { // Injuries
        const injuries = [];
        document.querySelectorAll('#step8 .injury-card.selected').forEach(c => injuries.push(c.dataset.injury));
        if (document.querySelector('#step8 .injury-card.none-selected')) injuries.push('none');
        this.profile.injuries = injuries.length ? injuries : ['none'];
        break;
      }
      case 9: { // Diet Preference
        const dietCard = document.querySelector('#step9 .option-card.selected');
        this.profile.diet = dietCard ? dietCard.dataset.value : 'nonveg';
        break;
      }
      case 10: { // Cuisine Preference
        const cuisineCard = document.querySelector('#step10 .option-card.selected');
        this.profile.cuisine = cuisineCard ? cuisineCard.dataset.value : 'american';
        break;
      }
    }
    return true;
  }

  wizardNext() {
    const success = this.collectStepData(this.wizardStep);
    if (success === false) return; // Validation failed

    if (this.wizardStep === this.totalSteps - 1) {
      this.finishWizard();
    } else {
      this.wizardStep++;
      this.profile.lastStep = this.wizardStep;
      this.saveProfile();
      this.showWizardStep(this.wizardStep);
    }
  }

  wizardBack() {
    if (this.wizardStep > 0) {
      this.wizardStep--;
      this.profile.lastStep = this.wizardStep;
      this.saveProfile();
      this.showWizardStep(this.wizardStep);
    }
  }

  finishWizard() {
    this.collectStepData(this.wizardStep);
    this.profile.completed = true;
    delete this.profile.lastStep; // Clean up
    this.saveProfile();

    // Setup engines
    this.workoutEngine.setProfile(this.profile);
    this.workoutEngine.generatePlan();
    this.mealEngine.setProfile(this.profile);
    this.mealEngine.generateMealPlan();

    this.showToast('Your personalized plan is ready! 🎉', 'success');
    this.navigateTo('dashboard');
  }

  // ---- Dashboard ----

  renderDashboard() {
    this.workoutEngine.setProfile(this.profile);
    this.workoutEngine.generatePlan();
    this.mealEngine.setProfile(this.profile);

    // Greeting
    const hour = new Date().getHours();
    let greeting = 'Good Morning';
    if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';
    else if (hour >= 17) greeting = 'Good Evening';

    const greetingEl = document.querySelector('.dashboard-header .greeting');
    if (greetingEl) greetingEl.textContent = greeting;

    // Stats
    const bmi = this.mealEngine.getBMI();
    const bmiCategory = this.mealEngine.getBMICategory();
    const todayTotals = this.mealEngine.getTodayTotals();
    const targetCal = this.mealEngine.targetCalories;
    const summary = this.workoutEngine.getSummary();

    document.getElementById('statBMI').textContent = bmi || '--';
    document.getElementById('statBMICategory').textContent = bmiCategory || '--';
    document.getElementById('statCalTarget').textContent = targetCal || '--';
    document.getElementById('statCalConsumed').textContent = todayTotals.calories;
    document.getElementById('statWorkoutDays').textContent = summary?.daysPerWeek || 0;
    document.getElementById('statTotalExercises').textContent = summary?.totalExercises || 0;

    // Render Timeline
    const timelineCard = document.getElementById('goalTimelineCard');
    if (timelineCard) {
      if (this.profile.targetWeight && this.profile.targetWeight !== this.profile.weight) {
        timelineCard.style.display = 'block';
        const isDeficit = parseFloat(this.profile.targetWeight) < parseFloat(this.profile.weight);
        const typeText = isDeficit ? 'Fat Loss' : 'Muscle Gain';
        document.getElementById('timelineType').textContent = typeText;
        
        const currentModifier = this.profile.calorieModifier !== undefined ? this.profile.calorieModifier : (isDeficit ? -500 : 400);
        document.getElementById('modifierSlider').value = currentModifier;
        document.getElementById('sliderValueText').textContent = (currentModifier > 0 ? '+' : '') + currentModifier + ' kcal';
        
        document.getElementById('modifierValue').textContent = currentModifier;
        document.getElementById('targetWeightText').textContent = this.profile.targetWeight;
        document.getElementById('estimatedDays').textContent = this.mealEngine.estimatedDays ? this.mealEngine.estimatedDays + ' days' : '∞ days (change modifier)';
      } else {
        timelineCard.style.display = 'none';
      }
    }

    // Dashboard settings update
    const daysSelect = document.getElementById('dashboardDaysSelect');
    if (daysSelect && this.profile.daysPerWeek) {
      daysSelect.value = this.profile.daysPerWeek;
    }
    const durationSelect = document.getElementById('dashboardDurationSelect');
    if (durationSelect && this.profile.duration) {
      durationSelect.value = this.profile.duration;
    }

    // Today's workout preview
    const dayIndex = new Date().getDay(); // 0=Sun, 1=Mon...
    const dayMap = [6, 0, 1, 2, 3, 4, 5]; // Map JS day to our plan index (Mon=0)
    const planDayIndex = dayMap[dayIndex];
    const todayWorkout = this.workoutEngine.plan?.[planDayIndex];
    const todayPreview = document.getElementById('todayWorkoutPreview');

    if (todayPreview && todayWorkout) {
      if (todayWorkout.exercises.length === 0) {
        todayPreview.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon">😴</div>
            <h3>Rest Day</h3>
            <p>Recovery is just as important as training. Take it easy!</p>
          </div>
        `;
      } else {
        todayPreview.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: var(--space-sm);">
            <div class="chip active">${todayWorkout.type}</div>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">
              ${todayWorkout.exerciseDetails.length} exercises · ~${this.workoutEngine.getEstimatedDuration(planDayIndex)} min · ~${this.workoutEngine.getEstimatedCaloriesBurned(planDayIndex)} cal
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: var(--space-xs); margin-top: var(--space-xs);">
              ${todayWorkout.exerciseDetails.map(ex => `<span class="chip">${ex.name}</span>`).join('')}
            </div>
            <button class="btn btn-primary btn-sm mt-md" onclick="app.navigateTo('workout')">
              View Full Workout →
            </button>
          </div>
        `;
      }
    }

    // Today's nutrition preview
    const nutritionPreview = document.getElementById('todayNutritionPreview');
    if (nutritionPreview) {
      const remaining = this.mealEngine.targetCalories - todayTotals.calories;
      const pct = Math.min((todayTotals.calories / this.mealEngine.targetCalories) * 100, 100);
      nutritionPreview.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: var(--space-md);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 0.85rem; color: var(--text-secondary);">${todayTotals.calories} / ${this.mealEngine.targetCalories} cal</span>
            <span style="font-size: 0.85rem; color: var(--accent-cyan);">${remaining > 0 ? remaining + ' remaining' : 'Goal reached!'}</span>
          </div>
          <div style="width: 100%; height: 8px; background: rgba(255,255,255,0.06); border-radius: 999px; overflow: hidden;">
            <div style="width: ${pct}%; height: 100%; background: var(--accent-gradient); border-radius: 999px; transition: width 0.8s ease;"></div>
          </div>
          <div style="display: flex; justify-content: space-around;">
            <div style="text-align: center;">
              <div style="font-weight: 700; color: var(--accent-purple);">${todayTotals.protein}g</div>
              <div style="font-size: 0.7rem; color: var(--text-tertiary);">PROTEIN</div>
            </div>
            <div style="text-align: center;">
              <div style="font-weight: 700; color: var(--warning);">${todayTotals.carbs}g</div>
              <div style="font-size: 0.7rem; color: var(--text-tertiary);">CARBS</div>
            </div>
            <div style="text-align: center;">
              <div style="font-weight: 700; color: var(--accent-pink);">${todayTotals.fat}g</div>
              <div style="font-size: 0.7rem; color: var(--text-tertiary);">FAT</div>
            </div>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="app.navigateTo('calories')">
            Track a Meal →
          </button>
        </div>
      `;
    }
  }

  // ---- Workout Rendering ----

  renderWorkout() {
    this.workoutEngine.setProfile(this.profile);
    this.workoutEngine.generatePlan();

    const plan = this.workoutEngine.plan;
    if (!plan) return;

    // Render summary
    const summary = this.workoutEngine.getSummary();
    const summaryEl = document.getElementById('workoutSummary');
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="summary-stat">
          <div class="summary-value gradient-text">${summary.daysPerWeek}</div>
          <div class="summary-label">Days/Week</div>
        </div>
        <div class="summary-stat">
          <div class="summary-value gradient-text">${summary.totalExercises}</div>
          <div class="summary-label">Total Exercises</div>
        </div>
        <div class="summary-stat">
          <div class="summary-value gradient-text">${summary.musclesCovered}</div>
          <div class="summary-label">Muscle Groups</div>
        </div>
        <div class="summary-stat">
          <div class="summary-value gradient-text" style="text-transform: capitalize;">${summary.level}</div>
          <div class="summary-label">Level</div>
        </div>
        <div class="summary-stat">
          <div class="summary-value gradient-text" style="text-transform: capitalize;">${summary.goal}</div>
          <div class="summary-label">Goal</div>
        </div>
      `;
    }

    // Render day tabs
    const tabsEl = document.getElementById('dayTabs');
    if (tabsEl) {
      const dayIndex = new Date().getDay();
      const dayMap = [6, 0, 1, 2, 3, 4, 5];
      const todayIndex = dayMap[dayIndex];

      tabsEl.innerHTML = plan.map((day, i) => `
        <button class="day-tab ${i === todayIndex ? 'active' : ''} ${day.exercises.length === 0 ? 'rest-day' : ''}"
                data-day="${i}" onclick="app.showWorkoutDay(${i})">
          ${day.day.substring(0, 3)}${i === todayIndex ? ' (Today)' : ''}
        </button>
      `).join('');

      this.showWorkoutDay(todayIndex);
    }
  }

  showWorkoutDay(dayIndex) {
    // Stop existing animators
    this.animators.forEach(a => a.stop());
    this.animators = [];

    // Update active tab
    document.querySelectorAll('.day-tab').forEach(tab => {
      tab.classList.remove('active');
      if (parseInt(tab.dataset.day) === dayIndex) tab.classList.add('active');
    });

    const plan = this.workoutEngine.plan;
    if (!plan) return;
    const day = plan[dayIndex];
    const contentEl = document.getElementById('workoutDayContent');
    if (!contentEl) return;

    if (day.exercises.length === 0) {
      contentEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🧘</div>
          <h3>Rest Day — ${day.day}</h3>
          <p>Your muscles grow during rest! Stay hydrated, stretch, and get good sleep.</p>
        </div>
      `;
      return;
    }

    const duration = this.workoutEngine.getEstimatedDuration(dayIndex);
    const cals = this.workoutEngine.getEstimatedCaloriesBurned(dayIndex);

    contentEl.innerHTML = `
      <div style="margin-bottom: var(--space-lg); display: flex; align-items: center; gap: var(--space-md); flex-wrap: wrap;">
        <h3>${day.day} — ${day.type}</h3>
        <span class="chip active">~${duration} min</span>
        <span class="chip">~${cals} cal burn</span>
      </div>
      <div class="exercise-grid">
        ${day.exerciseDetails.map((ex, i) => `
          <div class="exercise-card">
            <div class="exercise-animation">
              <canvas id="exCanvas_${dayIndex}_${i}" width="300" height="220"></canvas>
              <div class="exercise-muscles-badge">
                ${ex.muscles.map(m => `<span class="muscle-tag">${m}</span>`).join('')}
              </div>
            </div>
            <div class="exercise-info">
              <h4>${ex.name}</h4>
              <div class="exercise-meta">
                <div class="exercise-meta-item">
                  <span class="meta-label">Sets</span>
                  <span class="meta-value">${ex.sets}</span>
                </div>
                <div class="exercise-meta-item">
                  <span class="meta-label">Reps</span>
                  <span class="meta-value">${ex.reps}</span>
                </div>
                <div class="exercise-meta-item">
                  <span class="meta-label">Rest</span>
                  <span class="meta-value">${ex.rest}</span>
                </div>
              </div>
              <p class="exercise-description">${ex.description}</p>
              <button class="btn btn-sm btn-secondary mt-sm" onclick="app.openAnimationModal('${ex.id}', '${ex.name.replace(/'/g, "\\'")}')">▶ View Demo</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Initialize exercise animators
    setTimeout(() => {
      day.exerciseDetails.forEach((ex, i) => {
        const canvas = document.getElementById(`exCanvas_${dayIndex}_${i}`);
        if (canvas) {
          const animator = new ExerciseAnimator(canvas);
          animator.setExercise(ex.id);
          this.animators.push(animator);
        }
      });
    }, 100);
  }

  // ---- Meals Rendering ----

  renderMeals() {
    this.mealEngine.setProfile(this.profile);
    const plan = this.mealEngine.generateMealPlan();
    if (!plan) return;

    // Render meal info
    const mealPlanTypeEl = document.getElementById('mealPlanType');
    if (mealPlanTypeEl) mealPlanTypeEl.textContent = MEAL_PLANS[plan.planType]?.name || 'Custom';
    const mealCalTargetEl = document.getElementById('mealCalTarget');
    if (mealCalTargetEl) mealCalTargetEl.textContent = plan.targetCalories + ' cal/day';

    const renderMealCard = (meal, type) => `
      <div class="meal-card" style="cursor: pointer; transition: transform 0.2s;" onclick="app.openRecipeModal('${type}')" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
        <div class="meal-emoji">${meal.emoji}</div>
        <h4>${meal.name}</h4>
        <p class="meal-desc">${meal.itemDetails.map(i => i.name).join(' + ')}</p>
        <div class="meal-macros">
          <div class="macro-item calories">
            <span class="macro-value">${meal.totalCal}</span>
            <span class="macro-label">Cal</span>
          </div>
          <div class="macro-item protein">
            <span class="macro-value">${meal.totalProtein}g</span>
            <span class="macro-label">Protein</span>
          </div>
          <div class="macro-item carbs">
            <span class="macro-value">${meal.totalCarbs}g</span>
            <span class="macro-label">Carbs</span>
          </div>
          <div class="macro-item fat">
            <span class="macro-value">${meal.totalFat}g</span>
            <span class="macro-label">Fat</span>
          </div>
        </div>
      </div>
    `;

    const categories = [
      { key: 'breakfast', label: 'Breakfast', icon: '🌅', color: 'rgba(251, 191, 36, 0.12)' },
      { key: 'lunch', label: 'Lunch', icon: '☀️', color: 'rgba(0, 212, 255, 0.12)' },
      { key: 'dinner', label: 'Dinner', icon: '🌙', color: 'rgba(124, 58, 237, 0.12)' },
      { key: 'snacks', label: 'Snacks', icon: '🍎', color: 'rgba(16, 185, 129, 0.12)' }
    ];

    const mealContent = document.getElementById('mealPlanContent');
    if (mealContent) {
      const totalDayCal = plan.breakfast.totalCal + plan.lunch.totalCal + plan.dinner.totalCal + plan.snacks.totalCal;
      const totalDayProtein = plan.breakfast.totalProtein + plan.lunch.totalProtein + plan.dinner.totalProtein + plan.snacks.totalProtein;
      const totalDayCarbs = plan.breakfast.totalCarbs + plan.lunch.totalCarbs + plan.dinner.totalCarbs + plan.snacks.totalCarbs;
      const totalDayFat = plan.breakfast.totalFat + plan.lunch.totalFat + plan.dinner.totalFat + plan.snacks.totalFat;

      mealContent.innerHTML = `
        <div class="glass-card no-hover mb-xl">
          <h4 style="margin-bottom: var(--space-md);">📊 Daily Totals</h4>
          <div style="display: flex; gap: var(--space-2xl); flex-wrap: wrap;">
            <div>
              <span style="font-family: var(--font-heading); font-size: 1.5rem; font-weight: 800; color: var(--accent-cyan);">${totalDayCal}</span>
              <span style="font-size: 0.8rem; color: var(--text-tertiary);"> / ${plan.targetCalories} cal</span>
            </div>
            <div>
              <span style="font-weight: 700; color: var(--accent-purple);">${totalDayProtein}g</span>
              <span style="font-size: 0.8rem; color: var(--text-tertiary);"> protein</span>
            </div>
            <div>
              <span style="font-weight: 700; color: var(--warning);">${totalDayCarbs}g</span>
              <span style="font-size: 0.8rem; color: var(--text-tertiary);"> carbs</span>
            </div>
            <div>
              <span style="font-weight: 700; color: var(--accent-pink);">${totalDayFat}g</span>
              <span style="font-size: 0.8rem; color: var(--text-tertiary);"> fat</span>
            </div>
          </div>
        </div>

        ${categories.map(cat => `
          <div class="meal-category">
            <div class="meal-category-header">
              <div class="category-icon" style="background: ${cat.color};">${cat.icon}</div>
              <h3>${cat.label}</h3>
            </div>
            <div class="meal-cards-row">
              ${renderMealCard(plan[cat.key], cat.key)}
            </div>
          </div>
        `).join('')}
      `;
    }
  }

  // ---- Calorie Tracker ----

  renderCalories() {
    this.mealEngine.setProfile(this.profile);
    const todayTotals = this.mealEngine.getTodayTotals();
    const target = this.mealEngine.targetCalories;
    const remaining = Math.max(0, target - todayTotals.calories);
    const pct = Math.min(todayTotals.calories / target, 1);

    // Update calorie ring
    const ringFill = document.querySelector('.ring-fill');
    if (ringFill) {
      const circumference = 628; // 2 * PI * 100
      ringFill.style.strokeDashoffset = circumference * (1 - pct);
    }

    // Update center text
    const consumedEl = document.getElementById('calorieConsumed');
    if (consumedEl) consumedEl.textContent = todayTotals.calories;
    const remainingEl = document.getElementById('calorieRemaining');
    if (remainingEl) remainingEl.textContent = `${remaining} remaining`;
    const targetEl = document.getElementById('calorieTarget');
    if (targetEl) targetEl.textContent = `of ${target} cal`;

    // Update macro mini rings
    this.updateMacroRing('proteinRing', todayTotals.protein, this.mealEngine.macroTargets.protein);
    this.updateMacroRing('carbsRing', todayTotals.carbs, this.mealEngine.macroTargets.carbs);
    this.updateMacroRing('fatRing', todayTotals.fat, this.mealEngine.macroTargets.fat);

    // Render log entries
    this.renderCalorieLog();

    // Render weekly chart
    this.renderWeeklyChart();
  }

  updateMacroRing(id, current, target) {
    const el = document.getElementById(id);
    if (!el) return;
    const fill = el.querySelector('.mini-ring-fill');
    const value = el.querySelector('.mini-value');
    if (fill) {
      const pct = Math.min(current / (target || 1), 1);
      const circumference = 157;
      fill.style.strokeDashoffset = circumference * (1 - pct);
    }
    if (value) value.textContent = current + 'g';
  }

  renderCalorieLog() {
    const logEl = document.getElementById('calorieLogEntries');
    if (!logEl) return;

    const entries = this.mealEngine.getTodayLog();
    if (entries.length === 0) {
      logEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📝</div>
          <h3>No meals logged yet</h3>
          <p>Search or add a food above to start tracking</p>
        </div>
      `;
      return;
    }

    logEl.innerHTML = entries.map((entry, i) => `
      <div class="log-entry">
        <div class="entry-info">
          <div class="entry-icon">${entry.emoji || '🍽️'}</div>
          <div>
            <div class="entry-name">${entry.name}</div>
            <div class="entry-time">${entry.time} · ${entry.mealType}</div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: var(--space-md);">
          <span class="entry-cals">${entry.cal} cal</span>
          <button class="delete-btn" onclick="app.removeCalorieEntry(${i})">✕</button>
        </div>
      </div>
    `).join('');
  }

  renderWeeklyChart() {
    const chartEl = document.getElementById('weeklyChart');
    if (!chartEl) return;

    const history = this.mealEngine.getWeeklyHistory();
    const maxCal = Math.max(...history.map(d => d.calories), this.mealEngine.targetCalories);

    chartEl.innerHTML = history.map(day => {
      const pct = maxCal > 0 ? (day.calories / maxCal) * 100 : 0;
      return `
        <div class="week-bar ${day.isToday ? 'today' : ''}">
          <div class="bar">
            <div class="bar-fill" style="height: ${Math.max(pct, 2)}%;"></div>
          </div>
          <span class="bar-label">${day.day}</span>
        </div>
      `;
    }).join('');
  }

  // ---- Food Search & Add ----

  handleFoodSearch(query) {
    const resultsEl = document.getElementById('searchResults');
    if (!resultsEl) return;

    const results = this.mealEngine.searchFood(query);
    if (results.length === 0) {
      resultsEl.classList.remove('show');
      return;
    }

    resultsEl.classList.add('show');
    resultsEl.innerHTML = results.map(food => `
      <div class="search-result-item" onclick="app.addFoodFromSearch('${food.id}')">
        <span class="food-name">${food.emoji} ${food.name} <small style="color: var(--text-tertiary);">(${food.serving})</small></span>
        <span class="food-cal">${food.cal} cal</span>
      </div>
    `).join('');
  }

  addFoodFromSearch(foodId) {
    const mealType = document.querySelector('.meal-type-tab.active')?.dataset.meal || 'snacks';
    const food = window.FOOD_DB ? window.FOOD_DB.find(f => f.id === foodId) : null;
    
    let amount = 1;
    if (food) {
      const amountStr = window.prompt(`Add ${food.name}\nServing size: ${food.serving}\n\nEnter number of servings (e.g. 1, 0.5, 2):`, '1');
      if (amountStr === null) return;
      
      amount = parseFloat(amountStr);
      if (isNaN(amount) || amount <= 0) {
        this.showToast('Invalid amount entered.', 'error');
        return;
      }
    }

    const entry = this.mealEngine.addEntry(foodId, mealType, null, amount);
    if (entry) {
      this.renderCalories();
      // Clear search
      document.getElementById('calorieSearch').value = '';
      document.getElementById('searchResults')?.classList.remove('show');
      this.showToast(`Added ${amount}x ${entry.name} (${entry.cal} cal)`, 'success');
    }
  }

  removeCalorieEntry(index) {
    this.mealEngine.removeEntry(index);
    this.renderCalories();
    this.showToast('Entry removed', 'info');
  }

  // ---- Toast Notifications ----

  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => toast.remove(), 3500);
  }

  openAnimationModal(exerciseId, exerciseName) {
    const modal = document.getElementById('animationModal');
    const title = document.getElementById('animationModalTitle');
    const iframe = document.getElementById('ytIframe');
    if (!modal || !iframe) return;

    title.textContent = exerciseName + ' Demo';
    modal.style.display = 'flex';

    // Curated high-quality YouTube tutorial video IDs for each exercise
    const YT_VIDEOS = {
      pushup: 'IODxDxX7oi4',
      wide_pushup: 'IODxDxX7oi4',
      diamond_pushup: 'J0DnG1_S92I',
      pike_pushup: 'IODxDxX7oi4',
      wall_pushup: 'YWw-3rGaoT0',
      tricep_dip: '0326dy_-CzM',
      squat: 'YaXPRqUwItQ',
      lunge: 'QOVaHwm-Q6U',
      wall_sit: 'y-wV4Venusw',
      glute_bridge: 'wPM8icPu6H8',
      calf_raise: '-M4-G8p8fmc',
      step_up: 'YaXPRqUwItQ',
      donkey_kick: 'YaXPRqUwItQ',
      seated_leg_ext: 'YyvSfVjQeL0',
      plank: 'pSHjTRCQxIw',
      side_plank: 'pSHjTRCQxIw',
      crunch: 'pSHjTRCQxIw',
      bicycle_crunch: '9FGilxCbdz8',
      leg_raise: 'pSHjTRCQxIw',
      flutter_kick: 'pSHjTRCQxIw',
      dead_bug: 'pSHjTRCQxIw',
      shoulder_tap: 'pSHjTRCQxIw',
      burpee: 'nmwgirgXLYM',
      mountain_climber: 'nmwgirgXLYM',
      jumping_jack: 'UpH7rm0cYbM',
      high_knee: 'nmwgirgXLYM',
      default: 'IODxDxX7oi4'
    };

    const videoId = YT_VIDEOS[exerciseId] || YT_VIDEOS.default;
    // Autoplay when opened
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  }

  closeAnimationModal() {
    const modal = document.getElementById('animationModal');
    const iframe = document.getElementById('ytIframe');
    
    if (modal) modal.style.display = 'none';
    if (iframe) iframe.src = ''; // Stop the video playing when closed
  }

  openRecipeModal(mealType) {
    const modal = document.getElementById('recipeModal');
    const title = document.getElementById('recipeModalTitle');
    const body = document.getElementById('recipeModalBody');
    if (!modal || !body) return;

    const meal = this.mealEngine.currentPlan?.[mealType];
    if (!meal) return;

    title.textContent = meal.name + ' Recipe';

    const scale = this.mealEngine.targetCalories / 2000;

    const ingredientsHTML = meal.itemDetails.map(item => {
      const amt = item.recipeAmount ? Math.round(item.recipeAmount * scale) : '';
      const unit = item.recipeUnit || '';
      return `<li><strong>${amt}${unit}</strong> ${item.name}</li>`;
    }).join('');

    const instructionsHTML = (meal.recipeSteps || ['Prep ingredients.', 'Cook at medium heat until done.', 'Season to taste.', 'Serve hot.']).map(step => `<li>${step}</li>`).join('');

    const isNonVeg = meal.items.some(id => window.FOOD_DB.find(f => f.id === id && f.isNonVeg));
    
    const macroHTML = `
      <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: var(--space-sm); margin-bottom: var(--space-sm);">
        <div style="text-align: center;">
          <div style="font-weight: 700; color: var(--accent-cyan); font-size: 1.2rem;">${Math.round(meal.totalCal * scale)}</div>
          <div style="font-size: 0.7rem; color: var(--text-tertiary);">KCAL</div>
        </div>
        <div style="text-align: center;">
          <div style="font-weight: 700; color: var(--accent-purple); font-size: 1.2rem;">${Math.round(meal.totalProtein * scale)}g</div>
          <div style="font-size: 0.7rem; color: var(--text-tertiary);">PROTEIN</div>
        </div>
        <div style="text-align: center;">
          <div style="font-weight: 700; color: var(--warning); font-size: 1.2rem;">${Math.round(meal.totalCarbs * scale)}g</div>
          <div style="font-size: 0.7rem; color: var(--text-tertiary);">CARBS</div>
        </div>
        <div style="text-align: center;">
          <div style="font-weight: 700; color: var(--accent-pink); font-size: 1.2rem;">${Math.round(meal.totalFat * scale)}g</div>
          <div style="font-size: 0.7rem; color: var(--text-tertiary);">FAT</div>
        </div>
      </div>
    `;

    body.innerHTML = `
      <div style="display: flex; gap: var(--space-md); margin-bottom: var(--space-md);">
        <span class="chip active" style="text-transform: capitalize;">Cuisine: ${meal.cuisine || 'Global'}</span>
        ${isNonVeg ? '<span class="chip" style="background: rgba(239, 68, 68, 0.2); color: #fca5a5;">Non-Veg</span>' : '<span class="chip" style="background: rgba(16, 185, 129, 0.2); color: #6ee7b7;">Veg</span>'}
      </div>
      ${macroHTML}
      <h4>Ingredients <span style="font-size: 0.8rem; color: var(--text-tertiary); font-weight: normal;">(Scaled exactly to hit the macros above)</span></h4>
      <ul style="margin-top: var(--space-xs); line-height: 1.8;">${ingredientsHTML}</ul>
      <h4 style="margin-top: var(--space-lg);">Instructions</h4>
      <ol style="margin-top: var(--space-xs); line-height: 1.8; padding-left: 1.2rem;">${instructionsHTML}</ol>
    `;

    modal.style.display = 'flex';
  }

  closeRecipeModal() {
    const modal = document.getElementById('recipeModal');
    if (modal) modal.style.display = 'none';
  }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new StepUpApp();
});
