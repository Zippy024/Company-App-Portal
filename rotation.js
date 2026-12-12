const endpoint = 'https://script.google.com/macros/s/AKfycbwbRETAG-e4TTf6KbXJbCdOSBLyYpqusEhyxbVdjEE1hw4AeHoPxE4d01pG5b6KtQCDAg/exec';
async function round(open = false) {
  if (!endpoint) throw Error('Missing deployment');
  const response = await fetch(endpoint, {
    credentials:'omit', cache:'no-store', signal:AbortSignal.timeout(20000),
    ...(open ? {method:'POST', body:'kanji-open'} : {})
  });
  const data = await response.json();
  if (!response.ok || ![1,2,3].includes(data.set)) throw Error('Invalid round');
  return data;
}
