// Each committed round advances the selected levels once.
function getRounds(records) {
  const current = [1, 1, 1];
  const history = [];
  for (const key of Object.keys(records).sort()) {
    const { advance, date } = records[key];
    if (!['all', 1, 2, 3].includes(advance)) continue;
    current.forEach((set, i) => {
      if (advance === 'all' || advance === i + 1) current[i] = set % 3 + 1;
    });
    history.unshift({ date, sets: [...current] });
  }
  return { current, history };
}
