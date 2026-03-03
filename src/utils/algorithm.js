const clean = s => (s || '').toLowerCase().replace(/[^a-z]/g, '')

function uniqueChars(s) {
  return [...new Set(s)] // A string is iterable, so .split('') is not necessary.
}

function vowelCount(s) {
  return (s.match(/[aeiou]/g) || []).length
}

export function calculateCompatibility(a, b) {
  const A = clean(a)
  const B = clean(b)
  if (!A || !B) return 40

  if (A === B) return 99

  // Character match count (normalized)
  // More efficient than B.includes() in a loop for longer strings.
  const setB = new Set(B);
  const matchCount = [...A].filter(char => setB.has(char)).length;
  const charMatchScore = matchCount / Math.max(A.length, B.length);

  // Vowel similarity
  const va = vowelCount(A)
  const vb = vowelCount(B)
  const vowelScore = 1 - Math.abs(va - vb) / Math.max(va, vb, 1)

  // Length compatibility
  const lengthScore = 1 - Math.abs(A.length - B.length) / Math.max(A.length, B.length)

  // Common letters ratio
  const uA = uniqueChars(A)
  const uB = uniqueChars(B)
  const common = uA.filter(x => uB.includes(x)).length
  const union = new Set([...uA, ...uB]).size // Using .size is more direct for a Set.
  const commonScore = union ? common / union : 0

  // Weighted combination
  const raw =
    0.45 * charMatchScore + // Character overlap is most important
    0.2 * vowelScore +      // Vowel patterns add to the feel
    0.2 * lengthScore +     // Similar length is a factor
    0.15 * commonScore;     // Ratio of unique common letters

  // Clamp the raw score to be between 0 and 1, then scale it to the 40-99 range.
  const finalScore = Math.round(40 + Math.max(0, Math.min(1, raw)) * 59);
  return finalScore;
}

export function generatePrediction(score, a, b) {
  const nameA = a || 'You'
  const nameB = b || 'Them'
  let title = ''
  let message = ''
  let story = ''

  if (score >= 90) {
    title = 'Soulmates'
    message = `A cosmic spark — ${nameA} and ${nameB} are meant to be.`
    story = `An instant connection leads to a lifetime of shared smiles.`
  } else if (score >= 75) {
    title = 'Strong chemistry'
    message = `Electric vibes — this relationship has strong potential.`
    story = `Expect butterflies and memorable firsts.`
  } else if (score >= 60) {
    title = 'Potential couple'
    message = `Worth exploring — there's solid potential here.`
    story = `Take it slow; a meaningful bond can blossom.`
  } else {
    title = 'Complicated'
    message = `Tread carefully — there are challenges ahead.`
    story = `Fun moments are possible, but communication will matter.`
  }

  // Fun warning if low
  if (score < 50) message += ' (Funny warning: maybe stick to being friends!)'

  return { title, message, story }
}
