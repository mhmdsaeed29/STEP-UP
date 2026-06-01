/* ============================================
   Project STEP-UP — Anatomy Highlight Engine
   Renders a static human anatomy diagram and 
   pulsates active muscle groups.
   ============================================ */

class ExerciseAnimator {
  constructor(canvasOrId) {
    this.canvas = typeof canvasOrId === 'string' ? document.getElementById(canvasOrId) : canvasOrId;
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.width = this.canvas.width;
    this.height = this.canvas.height;
    
    this.currentExercise = null;
    this.time = 0;
    this.animationId = null;

    // Load static high-quality anatomy image
    this.anatomyImage = new Image();
    this.anatomyImage.src = 'assets/anatomy_base.png';

    // Map of muscle coordinates (relative to center of a 300x250 canvas scale)
    this.muscleMap = {
      chest: [{x: -15, y: -40, r: 20}, {x: 15, y: -40, r: 20}],
      abs: [{x: 0, y: 0, r: 18}, {x: 0, y: 25, r: 16}],
      core: [{x: 0, y: 15, r: 25}],
      shoulders: [{x: -45, y: -50, r: 18}, {x: 45, y: -50, r: 18}],
      back: [{x: 0, y: -20, r: 35}], 
      biceps: [{x: -55, y: -15, r: 15}, {x: 55, y: -15, r: 15}],
      triceps: [{x: -65, y: -15, r: 15}, {x: 65, y: -15, r: 15}],
      forearms: [{x: -60, y: 20, r: 12}, {x: 60, y: 20, r: 12}],
      quads: [{x: -25, y: 70, r: 22}, {x: 25, y: 70, r: 22}],
      hamstrings: [{x: -30, y: 75, r: 20}, {x: 30, y: 75, r: 20}],
      glutes: [{x: -25, y: 50, r: 25}, {x: 25, y: 50, r: 25}],
      calves: [{x: -30, y: 120, r: 15}, {x: 30, y: 120, r: 15}],
    };
  }

  setExercise(exerciseId) {
    // Need to access EXERCISE_DB from global scope
    this.currentExercise = typeof EXERCISE_DB !== 'undefined' ? EXERCISE_DB[exerciseId] : null;
    this.time = 0;
    if (this.currentExercise) {
      this.start();
    }
  }

  start() {
    if (!this.canvas) return;
    this.stop();
    let lastTime = performance.now();
    
    const loop = (timestamp) => {
      const dt = (timestamp - lastTime) / 1000;
      lastTime = timestamp;
      
      // We still update "time" to pulsate the muscle highlights rhythmically
      this.time += dt * 0.5; // Controls pulse speed
      
      this.render();
      this.animationId = requestAnimationFrame(loop);
    };
    
    this.animationId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    if (!this.currentExercise) {
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.font = '14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('No exercise selected', this.width / 2, this.height / 2);
      return;
    }

    const scale = Math.min(this.width / 300, this.height / 350);
    const offsetX = this.width / 2;
    const offsetY = this.height / 2;

    ctx.save();
    
    // Draw the static anatomy background image
    if (this.anatomyImage.complete && this.anatomyImage.naturalHeight !== 0) {
      const imgAspect = this.anatomyImage.width / this.anatomyImage.height;
      let drawW = this.width * 0.8;
      let drawH = drawW / imgAspect;
      
      if (drawH > this.height * 0.9) {
        drawH = this.height * 0.9;
        drawW = drawH * imgAspect;
      }
      
      ctx.globalAlpha = 0.8;
      ctx.drawImage(this.anatomyImage, offsetX - drawW/2, offsetY - drawH/2, drawW, drawH);
      ctx.globalAlpha = 1.0;
    } else {
      // Fallback silhouette if image hasn't loaded yet
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.ellipse(offsetX, offsetY, 60 * scale, 120 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    // Calculate pulsating glow intensity (0.3 to 0.8)
    const pulsePhase = (Math.sin(this.time * Math.PI * 2) + 1) / 2;
    const glowAlpha = 0.3 + (pulsePhase * 0.5);

    // Draw glowing red highlights for active muscles
    const muscles = this.currentExercise.muscles || [];
    
    ctx.globalCompositeOperation = 'screen';
    
    muscles.forEach(muscle => {
      const points = this.muscleMap[muscle];
      if (points) {
        points.forEach(p => {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          grad.addColorStop(0, `rgba(255, 0, 0, ${glowAlpha})`);
          grad.addColorStop(0.5, `rgba(239, 68, 68, ${glowAlpha * 0.7})`);
          grad.addColorStop(1, 'rgba(255, 0, 0, 0)');
          
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    });

    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();

    // Draw muscle labels
    this.drawMuscleLabels(ctx, muscles, glowAlpha);
  }

  drawMuscleLabels(ctx, muscles, glowAlpha) {
    if (muscles.length === 0) return;
    
    ctx.save();
    ctx.fillStyle = `rgba(239, 68, 68, ${glowAlpha + 0.2})`; // Pulsating text color
    ctx.font = '600 12px Inter, sans-serif';
    ctx.textAlign = 'left';
    
    let labelY = 30;
    ctx.fillText('TARGET MUSCLES:', 20, labelY);
    
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '12px Inter, sans-serif';
    muscles.forEach(m => {
      labelY += 18;
      ctx.fillText('• ' + m.toUpperCase(), 20, labelY);
    });
    
    ctx.restore();
  }
}
