// Lightweight Git delivery receipt classifier. It NEVER merges or promotes a lane.
// Input observations must come from trusted Git/GitHub reads, not agent claims.
// This is not a secret scanner, cryptographic attestation, or test runner.
export const REPOSITORY = "eyeoverthink/kwant-workspace-backup";
export const LANES = Object.freeze({
  "devin-a": "devin-a/atlas-graduation-17",
  "devin-b": "devin-b/scene-clearance-17",
  "gpt-5283": "gpt-5283/pi-director-student-03",
  "harmonicus": "integration/lane-delivery-17",
});
const sha = v => typeof v === "string" && /^[a-f0-9]{40}$/.test(v);
const isObject = v => v !== null && typeof v === "object" && !Array.isArray(v);
function sameList(a,b) {
  return a.length===b.length && [...a].sort().every((x,i)=>x===[...b].sort()[i]);
}
// Candidate lane scope: reviewed source, tests and sanitized documentation only.
// This metadata filter cannot detect private content hidden inside permitted files.
function safePath(p) {
  return typeof p==="string" && p.length<=300 &&
    /^(?:opencinema\/(?:backend|frontend\/src|pilot|tests)\/|integrations\/|tools\/|README\.md$|migration-sha256\.json$)/.test(p) &&
    !p.includes("\\") && !p.includes(":") &&
    p.split("/").every(s=>/^[A-Za-z0-9_][A-Za-z0-9_.-]*$/.test(s) && ![".",".."].includes(s)) &&
    !/(?:^|\/)(?:data|exports|examiner|student|private|secrets?|credentials?|node_modules|__pycache__)(?:\/|$)/i.test(p) &&
    !/(?:^|[\/_.-])(?:answer-key|rubric|packet|raw-plan|transcript|token|credential|secret)(?:[\/_.-]|$)/i.test(p) &&
    (/\.(?:py|mjs|cjs|js|ts|tsx|css|html|json|md|txt|yml|yaml|sh|ps1)$/.test(p) ||
      /^integrations\/phase-guides\/[a-z0-9]+(?:-[a-z0-9]+)*\/additions\.svg$/.test(p));
}
export function classifyDelivery(lane, baseline, obs) {
  const result={lane,branch:LANES[lane]??null,publication:"not-observed",review:"pending",
    integration:"hold",head:null,files:[],reasons:[],warnings:[]};
  const fail=message=>{result.publication="invalid-evidence";result.reasons.push(message);return result;};
  if (!Object.hasOwn(LANES,lane) || !sha(baseline)) return fail("Unknown lane or invalid coordinator baseline");
  if (!isObject(obs)) return result;
  if (obs.repository!==REPOSITORY || obs.branch!==result.branch) return fail("Wrong repository or branch");
  if (obs.head===null && (obs.missing===true)) return result;
  if (!sha(obs.head)) return fail("Missing or invalid observed head");
  result.head=obs.head;
  if (obs.headAfterReadback!==obs.head) return fail("Branch moved or was not rechecked after readback");
  if (obs.head===baseline) {
    result.publication="branch-only";result.reasons.push("No commit ahead of baseline");return result;
  }
  const d=obs.compare;
  if (!isObject(d) || d.repository_full_name!==REPOSITORY ||
      d.base!==baseline || d.head!==obs.head ||
      d.base_commit?.sha!==baseline || d.merge_base_commit?.sha!==baseline ||
      d.status!=="ahead" || d.behind_by!==0 || !Number.isSafeInteger(d.ahead_by) || d.ahead_by<1 ||
      d.total_commits!==d.ahead_by || d.too_large===true ||
      !Array.isArray(d.files) || !d.files.length || d.files.length>=300)
    return fail("Incomplete, divergent, empty, or unpinned compare");
  const paths=d.files.map(f=>f?.filename);
  if (paths.some(p=>!safePath(p)) || new Set(paths.map(p=>p.toLowerCase())).size!==paths.length ||
      d.files.some(f=>!["added","modified"].includes(f.status) || f.previous_filename))
    return fail("Path scope, ambiguous case, rename or deletion requires manual review");
  const reads=obs.readbacks;
  if (!Array.isArray(reads) || reads.some(r=>!isObject(r) || r.commit!==obs.head || !sha(r.blob) || !safePath(r.path)) ||
      reads.length!==paths.length || !sameList(paths,reads.map(r=>r.path)))
    return fail("Missing, duplicate, stale or invalid exact-commit file readback");
  // Remote file SHAs are observed Git blobs, not local byte matching.
  result.files=reads.map(r=>({path:r.path,blob:r.blob})).sort((a,b)=>a.path.localeCompare(b.path));
  // Observe exact README / SVG pairs; this does not parse or authenticate guide content.
  const phaseGuides=paths.filter(p=>/^integrations\/phase-guides\/[a-z0-9]+(?:-[a-z0-9]+)*\/README\.md$/.test(p));
  const completeGuides=phaseGuides.filter(p=>paths.includes(p.replace(/README\.md$/, "additions.svg")));
  result.documentation={status:completeGuides.length?"readme-diagram-pair-observed":"pending-phase-guide",paths:completeGuides};
  if (!completeGuides.length) result.warnings.push("No changed phase README and diagram pair observed; return incomplete future-phase handoff");
  else result.warnings.push("Diagram path allowed only for phase guide; run verify-phase-guides.py and inspect contents before acceptance");
  result.publication="remote-source-observed";
  result.reasons.push("Exact branch and ancestor observed; each changed file read at the pinned commit");
  const declared=obs.reportedTests;
  result.reportedTests=isObject(declared) ? Object.fromEntries(
    Object.entries(declared).filter(([k,v])=>/^(?:passed|failed|skipped|deselected|adversarial_passed)$/.test(k) &&
      Number.isSafeInteger(v) && v>=0)) : {};
  if (!Object.keys(result.reportedTests).length) result.warnings.push("No declared test counts");
  else result.warnings.push("Agent-reported tests; no independent replay inferred");
  if (!paths.some(p=>/\/tests\/|\.test\./.test(p))) result.warnings.push("No changed test file; review coverage");
  if (d.files.some(f=>f.status==="modified" && f.filename!=="migration-sha256.json") &&
      !paths.includes("migration-sha256.json"))
    result.warnings.push("Modified files may require manifest refresh at integration; do not merge blindly");
  result.warnings.push("Metadata path screening is not private-content screening; inspect changed content before merge");
  result.warnings.push("Remote publication does not establish independent review, graduation or live delivery");
  return result;
}
export function classifyFleet(baseline, observations) {
  const lanes=Object.keys(LANES).map(l=>classifyDelivery(l,baseline,observations?.[l]));
  const owners=new Map();
  for(const lane of lanes.filter(l=>l.publication==="remote-source-observed"))
    for(const f of lane.files) {
      const key=f.path.toLowerCase();
      const existing=owners.get(key)??{path:f.path,lanes:[]};
      existing.lanes.push(lane.lane);owners.set(key,existing);
    }
  const overlaps=[...owners.values()].filter(x=>x.lanes.length>1);
  return {baseline,lanes,overlaps,publicationCount:lanes.filter(l=>l.publication==="remote-source-observed").length,
    disposition:"hold-for-independent-review",
    note:"No automatic acceptance or merge. Recheck head after changes, rerun tests, inspect content, resolve overlaps and refresh manifest."};
}
