function norm(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function editDistance(a: string, b: string): number {
  const left = a.slice(0, 32);
  const right = b.slice(0, 32);
  const rows = left.length + 1;
  const cols = right.length + 1;
  const dp: number[] = new Array(cols);
  for (let j = 0; j < cols; j += 1) dp[j] = j;
  for (let i = 1; i < rows; i += 1) {
    let prev = dp[0]!;
    dp[0] = i;
    for (let j = 1; j < cols; j += 1) {
      const temp = dp[j]!;
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j]! + 1, dp[j - 1]! + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[cols - 1]!;
}

/** 0–100. Higher means the title is a closer fuzzy match for the query. */
export function fuzzyScore(query: string, name: string): number {
  const a = norm(query);
  const b = norm(name);
  if (!a || !b) return 0;
  if (b === a) return 100;
  if (b.startsWith(a)) return 92;
  if (b.includes(a)) return 84;

  const tokensA = a.split(" ");
  const tokensB = b.split(" ");
  let tokenHits = 0;
  for (const token of tokensA) {
    if (tokensB.some((other) => other.startsWith(token) || (token.length > 3 && other.includes(token)))) {
      tokenHits += 1;
    }
  }

  const compactA = a.replace(/ /g, "");
  const compactB = b.replace(/ /g, "");
  let matched = 0;
  for (const char of compactB) {
    if (char === compactA[matched]) matched += 1;
  }
  const sub = compactA.length ? matched / compactA.length : 0;
  const denom = Math.max(compactA.length, Math.min(compactB.length, 32), 1);
  const edit = 1 - editDistance(compactA, compactB) / denom;
  const tokenScore = tokensA.length ? tokenHits / tokensA.length : 0;
  return Math.round(sub * 40 + Math.max(0, edit) * 35 + tokenScore * 25);
}
