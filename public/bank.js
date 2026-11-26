(function () {
  const bank = {};

  for (const site of ['clinic', 'island']) {
    const a = site === 'clinic';
    const items = [];

    const add = (level, prompt, target, opts = {}) =>
      items.push({
        id: site + '-' + items.length,
        level,
        prompt,
        target,
        ...opts
      });

    // LEVEL 1
    const words = a ? [
      ['건강한', 'healthy'],
      ['습관', 'habit'],
      ['🪥 양치하기', 'brush your teeth'],
      ['🧼 손 씻기', 'wash your hands'],
      ['🥦 채소 먹기', 'eat vegetables']
    ] : [
      ['신선한', 'fresh'],
      ['🏃 운동하기', 'exercise'],
      ['📚 도서관 가기', 'go to the library'],
      ['💧 물 마시기', 'drink water'],
      ['🍳 아침 먹기', 'eat breakfast']
    ];

    const acts = words.slice(a ? 2 : 1).map(x => x[1]);
    const q = x => 'How often do you ' + x + '?';
    const many = 'How many healthy habits do you have?';

    words.forEach(([p, t]) =>
      add(1, p, t, { word: true })
    );

    // LEVEL 2
    const replies = a ? [
      'Once a day.',
      'Five times a day.',
      'Twice a week.'
    ] : [
      'Three times a week.',
      'Twice a week.',
      'Six times a day.',
      'Four times a week.'
    ];

    acts.forEach((x, i) =>
      add(
        2,
        '다음 활동의 빈도를 질문하세요: ' + x,
        q(x),
        { reply: replies[i] }
      )
    );

    add(
      2,
      '건강 습관의 개수를 질문하세요.',
      many,
      {
        reply: a
          ? 'I have two healthy habits.'
          : 'I have five healthy habits.'
      }
    );

    // LEVEL 3
    const sentences = a ? [
      [
        '나는 일주일에 한 번 신선한 채소를 먹어요.',
        'I eat fresh vegetables once a week.'
      ],
      [
        '나는 하루에 세 번 양치해요.',
        'I brush my teeth three times a day.'
      ],
      [
        '나는 손을 자주 씻어요.',
        'I wash my hands often.'
      ],
      [
        '잘했어요! (좋은 습관에 대한 칭찬)',
        'Good for you!'
      ],
      [
        '채소를 더 자주 먹어야 해요.',
        'You should eat vegetables more often.'
      ]
    ] : [
      [
        '나는 매일 아침을 먹어요.',
        'I eat breakfast every day.'
      ],
      [
        '나는 매일 물을 충분히 마셔요.',
        'I drink enough water every day.'
      ],
      [
        '나는 일주일에 두 번 운동해요.',
        'I exercise twice a week.'
      ],
      [
        '운동을 더 자주 해야 해요.',
        'You should exercise more often.'
      ],
      [
        '건강한 습관은 건강한 삶을 만들어요!',
        'Healthy habits make a healthy life!'
      ]
    ];

    sentences.forEach(([p, t]) =>
      add(3, t, t)
    );

    // FINAL TEST
    const finalWords = a ? [
      ['양치하기', 'Brush your teeth.'],
      ['손 씻기', 'Wash your hands.'],
      ['채소 먹기', 'Eat vegetables.']
    ] : [
      ['운동하기', 'Exercise.'],
      ['물 마시기', 'Drink water.'],
      ['아침 먹기', 'Eat breakfast.']
    ];

    finalWords.forEach(([p, t]) =>
      add(4, p, t, { final: true })
    );

    add(
      4,
      a
        ? '얼마나 자주 양치하는지 질문하세요.'
        : '얼마나 자주 운동하는지 질문하세요.',
      q(acts[0]),
      { final: true }
    );

    add(
      4,
      '건강 습관의 개수를 질문하세요.',
      many,
      { final: true }
    );

    sentences.forEach(([p, t]) =>
      add(4, p, t, { final: true })
    );

    bank[site] = items;
  }

  if (typeof module !== 'undefined') {
    module.exports = bank;
  } else {
    window.BANK = bank;
  }
})();
