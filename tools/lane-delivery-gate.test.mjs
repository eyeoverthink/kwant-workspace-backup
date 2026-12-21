// Run: node tools/lane-delivery-gate.test.mjs
import { LANES, REPOSITORY, classifyDelivery, classifyFleet } from "./lane-delivery-gate.mjs";
const BASE="a".repeat(40), HEAD="b".repeat(40), BLOB="c".repeat(40);
const path="opencinema/backend/opencinema/cypher_evidence.py";
function good(lane="devin-a") {
  return {repository:REPOSITORY,branch:LANES[lane],head:HEAD,headAfterReadback:HEAD,
    compare:{repository_full_name:REPOSITORY,base:BASE,head:HEAD,base_commit:{sha:BASE},
      merge_base_commit:{sha:BASE},status:"ahead",ahead_by:2,behind_by:0,total_commits:2,
      too_large:null,files:[{filename:path,status:"modified",previous_filename:null}]},
    readbacks:[{path,blob:BLOB,commit:HEAD}],reportedTests:{passed:32,failed:0}};
}
function check(b,message) { if(!b) throw new Error(message); }
export function runTests() {
  let n=0;
  const t=(name,fn)=>{fn();n++; return name;};
  const invalid=(edit)=>{const o=good();edit(o);check(classifyDelivery("devin-a",BASE,o).publication==="invalid-evidence","Expected rejection");};
  t("missing",()=>check(classifyDelivery("devin-a",BASE,null).publication==="not-observed","Missing must not publish"));
  t("branch only",()=>{const o=good();o.head=o.headAfterReadback=BASE;check(classifyDelivery("devin-a",BASE,o).publication==="branch-only","Branch creation alone is not code delivery");});
  t("observed",()=>{const r=classifyDelivery("devin-a",BASE,good());check(r.publication==="remote-source-observed"&&r.integration==="hold"&&r.review==="pending","Observed is not reviewed");});
  t("wrong repo",()=>invalid(o=>o.repository="wrong/repo"));
  t("wrong branch",()=>invalid(o=>o.branch="main"));
  t("head race",()=>invalid(o=>o.headAfterReadback="d".repeat(40)));
  t("wrong merge base",()=>invalid(o=>o.compare.merge_base_commit.sha="d".repeat(40)));
  t("diverged",()=>invalid(o=>o.compare.behind_by=1));
  t("truncated",()=>invalid(o=>o.compare.too_large=true));
  t("empty change",()=>invalid(o=>o.compare.files=[]));
  t("missing one readback",()=>invalid(o=>o.readbacks=[]));
  t("readback from stale commit",()=>invalid(o=>o.readbacks[0].commit=BASE));
  t("duplicate readback",()=>invalid(o=>o.readbacks.push({...o.readbacks[0]})));
  t("opaque blob",()=>invalid(o=>o.readbacks[0].blob="not-a-sha"));
  t("private material",()=>invalid(o=>{o.compare.files[0].filename="opencinema/pilot/examiner/rubric.json";o.readbacks[0].path=o.compare.files[0].filename;}));
  t("media",()=>invalid(o=>{o.compare.files[0].filename="integrations/cut.mp4";o.readbacks[0].path=o.compare.files[0].filename;}));
  t("rename/deletion",()=>invalid(o=>{o.compare.files[0].status="removed";}));
  t("unsafe case alias",()=>invalid(o=>{o.compare.files.push({filename:path.toUpperCase(),status:"added"});o.readbacks.push({path:path.toUpperCase(),blob:BLOB,commit:HEAD});}));
  t("path traversal",()=>invalid(o=>{o.compare.files[0].filename="opencinema/pilot/../private.json";o.readbacks[0].path=o.compare.files[0].filename;}));
  t("claim only",()=>invalid(o=>{delete o.compare;o.reportedTests={passed:999};}));
  t("test counts do not certify",()=>{const o=good();o.reportedTests={passed:195,failed:3,grade:100};const r=classifyDelivery("devin-a",BASE,o);check(r.reportedTests.failed===3&&!Object.hasOwn(r.reportedTests,"grade")&&r.integration==="hold","Failed reports and unrelated claims cannot promote");});
  t("overlap",()=>{const r=classifyFleet(BASE,{"devin-a":good(),"devin-b":good("devin-b")});check(r.overlaps.length===1&&r.publicationCount===2&&r.disposition==="hold-for-independent-review","Overlapping modifications must be visible and held");});
  t("phase guide missing",()=>check(classifyDelivery("devin-a",BASE,good()).documentation.status==="pending-phase-guide","No guide proof without pair"));
  t("phase guide pair",()=>{const o=good();for (const p of ["integrations/phase-guides/new-phase/README.md","integrations/phase-guides/new-phase/additions.svg"]) {o.compare.files.push({filename:p,status:"added",previous_filename:null});o.readbacks.push({path:p,blob:BLOB,commit:HEAD});}const r=classifyDelivery("devin-a",BASE,o);check(r.publication==="remote-source-observed"&&r.documentation.status==="readme-diagram-pair-observed"&&r.integration==="hold","Guide pair is observed, never promoted");});
  t("unrelated SVG denied",()=>invalid(o=>{o.compare.files[0].filename="integrations/other.svg";o.readbacks[0].path="integrations/other.svg";}));
  t("unpaired diagram not sufficient",()=>{const o=good(), p="integrations/phase-guides/new-phase/additions.svg";o.compare.files.push({filename:p,status:"added",previous_filename:null});o.readbacks.push({path:p,blob:BLOB,commit:HEAD});check(classifyDelivery("devin-a",BASE,o).documentation.status==="pending-phase-guide","Diagram alone cannot establish guide pair");});
  t("unobserved",()=>check(classifyFleet(BASE,{}).publicationCount===0,"No fictitious progress"));
  return n;
}
console.log(runTests()+" delivery gate checks passed");
