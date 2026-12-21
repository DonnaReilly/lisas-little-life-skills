const MODULES = [
  {
    id: 'm1',
    short: '1. Getting Started',
    badge: 'Module 1 · Adventure Begins',
    title: 'Getting Started — Your Adventure Begins',
    summary: 'Meet Lisa, explore the five-step adventure staircase, and discover how your amazing brain grows stronger every time you try something new.',
    quote: "“My name's Lisa, and I'm a teaching assistant who's spent years helping kids just like you learn and grow. Know this: you're more capable than you think, and there's no rushing and no wrong way!”",
    lessons: [
      {
        num: 'Lesson 1',
        title: "Welcome & What You'll Learn",
        desc: 'Big skills are learned a little bit at a time — just like riding a bike — and practicing matters more than being perfect.',
        activity: 'Pick 3 exciting skills to try and tick off your adventure checklist.'
      },
      {
        num: 'Lesson 2',
        title: 'Meet Your Amazing Brain',
        desc: 'Your brain is a powerful control centre that builds brand-new connections every time you practice something tricky.',
        activity: 'Share one thing you couldn’t do before that you can do now!'
      }
    ]
  },
  {
    id: 'm2',
    short: '2. Emotional Smarts',
    badge: 'Module 2 · Big Feelings',
    title: 'Emotional Smarts — Managing Big Feelings',
    summary: 'Turn wiggly tummies and tight fists into calm, confident moments with the 5-4-3-2-1 Senses Game, Animal Breaths, and a real Calm Down Kit.',
    quote: "“Everyone has big feelings, even grown-ups. Naming five senses crowds out worry, and Bunny, Snake, and Lion breaths tell your body: we're safe now.”",
    lessons: [
      {
        num: 'Lesson 3',
        title: 'Naming Your Feelings',
        desc: 'Feelings are helpful signals inside us. Naming happy, sad, mad, scared, or excited makes big feelings much easier to handle.',
        activity: 'Point to where feelings show up in your body and name them out loud.'
      },
      {
        num: 'Lesson 4',
        title: 'Calm Down Toolkit',
        desc: 'Play the 5-4-3-2-1 Senses Game, practice Bunny, Snake & Lion Breaths, and fill a real box or bag with calming favourites.',
        activity: 'Pick 4 soothing items to build your very own Calm Down Kit at home.'
      },
      {
        num: 'Lesson 5',
        title: 'Being Kind to Yourself',
        desc: 'Give yourself the same warm kindness you give your best friend whenever you make a mistake or feel wobbly.',
        activity: 'Practice your favourite encouraging "I can try again!" phrase.'
      }
    ]
  },
  {
    id: 'm3',
    short: '3. Friendship & Kindness',
    badge: 'Module 3 · Kind Hearts',
    title: 'Friendship & Kindness Skills',
    summary: 'Gentle, playful ways to notice how friends feel, say hello bravely, share toys fairly, and fix tiny disagreements with kind words.',
    quote: "“Kindness and taking turns are like sunshine on the playground — little choices help everyone feel welcome.”",
    lessons: [
      {
        num: 'Lesson 6',
        title: "Understanding Others' Feelings",
        desc: 'Look at faces, voices, and body clues to notice when a friend feels joyful, shy, or needs a kind hand.',
        activity: 'Play the Feeling Face Detective game with a grown-up.'
      },
      {
        num: 'Lesson 7',
        title: 'Making New Friends',
        desc: 'Simple, friendly ways to smile, ask to join a game, and share what you love to play.',
        activity: 'Rehearse 2 friendly playground hellos.'
      },
      {
        num: 'Lesson 8',
        title: 'Sharing and Taking Turns',
        desc: 'Learn why taking turns makes games twice as fun and how timers or counting make waiting easier.',
        activity: 'Try a 2-minute turn-taking game with a favourite toy.'
      },
      {
        num: 'Lesson 9',
        title: 'Solving Small Disagreements',
        desc: 'Use calm words to say what you need, listen to your friend, and pick a fair plan together.',
        activity: 'Walk through the 3-step Peace Plan in your workbook.'
      }
    ]
  },
  {
    id: 'm4',
    short: '4. Everyday Independence',
    badge: 'Module 4 · I Can Do It!',
    title: 'Everyday Independence — Daily Life Skills',
    summary: 'Turn morning rushes, tidy-up time, and brand-new tasks into proud "I did it myself!" moments.',
    quote: "“Every little helper job you do builds real independence — one tidy corner and one brave try at a time.”",
    lessons: [
      {
        num: 'Lesson 10',
        title: 'Morning and Bedtime Routines',
        desc: 'Follow simple picture-friendly steps for getting dressed, brushing teeth, and winding down calmly at night.',
        activity: 'Check off your Morning & Bedtime Helper list.'
      },
      {
        num: 'Lesson 11',
        title: 'Tidying Up and Taking Care of Things',
        desc: 'Give toys, shoes, and books a cosy home so looking after your belongings feels like a fun treasure match.',
        activity: 'Beat a 3-minute tidy-up song together.'
      },
      {
        num: 'Lesson 12',
        title: 'Trying New Things Without Giving Up',
        desc: 'Learn the magic of the word "yet" when tying shoes, tasting a new food, or trying a tricky puzzle.',
        activity: 'Pick one new "Not Yet" skill to practice 3 times this week.'
      }
    ]
  },
  {
    id: 'm5',
    short: '5. Confidence & Creativity',
    badge: 'Module 5 · Shine Bright',
    title: 'Confidence & Creativity — Showing What You Know',
    summary: 'Help little voices speak up bravely, play imaginative problem-solving games, and celebrate every proud milestone.',
    quote: "“Every single step you take, even a wobbly one, counts as real progress. Time to celebrate how far you’ve grown!”",
    lessons: [
      {
        num: 'Lesson 13',
        title: 'Speaking Up and Asking for Help',
        desc: 'Practice using a clear, brave voice when you need a hand, have a question, or want to share an idea.',
        activity: 'Try the "Excuse me, can you help me please?" role-play.'
      },
      {
        num: 'Lesson 14',
        title: 'Creative Problem Solving Games',
        desc: 'Invent silly, clever solutions to everyday puzzles using imagination and playful thinking.',
        activity: 'Brainstorm 3 creative ideas for a rainy-day adventure.'
      },
      {
        num: 'Lesson 15',
        title: 'Celebrating Your Progress & Action Plan',
        desc: 'Look back at every big skill you practiced and fill in your very own Do-It Workbook Action Plan.',
        activity: 'Complete Your Action Plan and earn your Academy Star Celebration!'
      }
    ]
  }
];

// 1. Reveal post-PayPal download banner when ?paid=1 is present
(function checkPaidState() {
  const params = new URLSearchParams(window.location.search);
  const banner = document.getElementById('download');
  if (params.get('paid') === '1' && banner) {
    banner.hidden = false;
  }
})();

// 2. Module Explorer
const moduleTabs = document.getElementById('moduleTabs');
const moduleStage = document.getElementById('moduleStage');

function renderModule(modId) {
  const mod = MODULES.find(m => m.id === modId) || MODULES[0];
  moduleTabs.querySelectorAll('.mod-tab').forEach(btn => {
    const active = btn.dataset.modId === mod.id;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  moduleStage.innerHTML = `
    <div class="mod-header">
      <div>
        <span class="pill-lavender">${mod.badge}</span>
        <h3>${mod.title}</h3>
        <p>${mod.summary}</p>
      </div>
    </div>
    <div class="mod-quote">
      <strong>From Lisa's Narration Script</strong>
      ${mod.quote}
    </div>
    <div class="lessons-grid">
      ${mod.lessons.map(l => `
        <article class="lesson-card">
          <span class="lesson-num">${l.num}</span>
          <h4>${l.title}</h4>
          <p>${l.desc}</p>
          <div class="lesson-try"><strong>Your Turn:</strong> ${l.activity}</div>
        </article>
      `).join('')}
    </div>
  `;
}

moduleTabs.innerHTML = MODULES.map((m, i) => `
  <button type="button" class="mod-tab ${i === 0 ? 'active' : ''}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" data-mod-id="${m.id}">${m.short}</button>
`).join('');

moduleTabs.addEventListener('click', e => {
  const btn = e.target.closest('.mod-tab');
  if (btn) renderModule(btn.dataset.modId);
});
renderModule('m1');

// 3. Animal Breaths Play Corner
const ANIMALS = {
  bunny: {
    label: '3 Sniffs!',
    title: 'Bunny Breaths',
    desc: 'Take three quick little bunny sniffs through your nose, then let out one big, soft breath out!',
    cue: 'Sniff · Sniff · Sniff... Whoooosh!'
  },
  snake: {
    label: 'Ssssss...',
    title: 'Snake Breaths',
    desc: 'Breathe in nice and slow through your nose, then let out a long, gentle sssssss sound like a friendly garden snake.',
    cue: 'Breathe in slow... Sssssssss!'
  },
  lion: {
    label: 'Big HA!',
    title: 'Lion Breaths',
    desc: 'Take a big brave breath in, open wide, and roar out a happy "HA!" — perfect for letting out wiggly frustration.',
    cue: 'Big breath in... HAAAA!'
  }
};

const animalBtns = document.querySelectorAll('.animal-btn');
const breathOrb = document.getElementById('breathOrb');
const breathEmoji = document.getElementById('breathEmoji');
const breathTitle = document.getElementById('breathTitle');
const breathDesc = document.getElementById('breathDesc');
const breathTryBtn = document.getElementById('breathTryBtn');
let currentAnimal = 'bunny';
let breathTimer = null;

function setAnimal(key) {
  currentAnimal = key;
  const a = ANIMALS[key];
  animalBtns.forEach(b => b.classList.toggle('active', b.dataset.animal === key));
  breathOrb.classList.remove('breathing');
  breathEmoji.textContent = a.label;
  breathTitle.textContent = a.title;
  breathDesc.textContent = a.desc;
}

animalBtns.forEach(btn => btn.addEventListener('click', () => setAnimal(btn.dataset.animal)));

breathTryBtn.addEventListener('click', () => {
  if (breathTimer) clearTimeout(breathTimer);
  const a = ANIMALS[currentAnimal];
  breathOrb.classList.add('breathing');
  breathEmoji.textContent = a.cue;
  breathTimer = setTimeout(() => {
    breathOrb.classList.remove('breathing');
    breathEmoji.textContent = 'Great Job!';
  }, 2400);
});

// 4. Interactive Gold Star Chart
const STAR_SKILLS = [
  'Say "I can do this!"',
  'Name a big feeling',
  'Try an Animal Breath',
  'Share & take turns',
  'Tidy up one cosy spot',
  'Ask for help bravely'
];

const starList = document.getElementById('starList');
const starCount = document.getElementById('starCount');
const starBarFill = document.getElementById('starBarFill');
const starCheer = document.getElementById('starCheer');
const earnedStars = new Set();

function renderStarChart() {
  starList.innerHTML = STAR_SKILLS.map((label, idx) => {
    const on = earnedStars.has(idx);
    return `
      <button type="button" class="star-item ${on ? 'earned' : ''}" data-star-idx="${idx}" aria-pressed="${on}">
        <span class="star-dot" aria-hidden="true">${on ? '★' : '☆'}</span>
        <span>${label}</span>
      </button>
    `;
  }).join('');

  const n = earnedStars.size;
  starCount.textContent = `${n} / ${STAR_SKILLS.length} Stars Earned`;
  starBarFill.style.width = `${Math.round((n / STAR_SKILLS.length) * 100)}%`;
  if (n === 0) {
    starCheer.textContent = 'Tap any skill above to earn your first gold star!';
  } else if (n < STAR_SKILLS.length) {
    starCheer.textContent = 'Woohoo! Every little step counts — keep going!';
  } else {
    starCheer.textContent = 'Super Star Celebration! You lit up every single skill!';
  }
}

starList.addEventListener('click', e => {
  const btn = e.target.closest('.star-item');
  if (!btn) return;
  const idx = Number(btn.dataset.starIdx);
  if (earnedStars.has(idx)) earnedStars.delete(idx);
  else earnedStars.add(idx);
  renderStarChart();
});
renderStarChart();

// 5. Parent FAQ Accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const panel = item.querySelector('.faq-a');
    const icon = btn.querySelector('.faq-icon');
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    panel.hidden = open;
    icon.textContent = open ? '+' : '−';
  });
});

// 6. Mobile Drawer
const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
menuToggle.addEventListener('click', () => {
  const open = !mobileDrawer.hidden;
  mobileDrawer.hidden = open;
  menuToggle.setAttribute('aria-expanded', String(!open));
});
mobileDrawer.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileDrawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});
