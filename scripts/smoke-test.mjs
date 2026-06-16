import assert from "node:assert/strict";
import {
  getSummary,
  getTopRequests,
  isHighPriorityRequest,
  isUrgentRequest,
  requestsToCsv
} from "../src/lib/request-utils.js";

const today = "2026-06-16";
const requests = [
  {
    id: "1",
    title: "지난 납기 확인",
    category: "납기 확인",
    requester: "A사",
    owner: "김민수",
    dueDate: "2026-06-15",
    importance: "보통",
    status: "진행중",
    memo: "회신 필요"
  },
  {
    id: "2",
    title: "중요 견적 요청",
    category: "견적/발주",
    requester: "B사",
    owner: "이서연",
    dueDate: "2026-06-18",
    importance: "높음",
    status: "접수",
    memo: ""
  },
  {
    id: "3",
    title: "완료된 품질 자료",
    category: "품질/인증",
    requester: "C사",
    owner: "박지훈",
    dueDate: "2026-06-16",
    importance: "높음",
    status: "완료",
    memo: "송부 완료"
  }
];

assert.equal(isUrgentRequest(requests[0], today), true);
assert.equal(isUrgentRequest(requests[2], today), false);
assert.equal(isHighPriorityRequest(requests[1], today), true);
assert.deepEqual(getSummary(requests, today), {
  total: 3,
  inProgress: 1,
  completed: 1,
  urgent: 1
});
assert.equal(getTopRequests(requests, today)[0].title, "지난 납기 확인");
assert.match(requestsToCsv(requests, today), /"우선순위 높음"/);

console.log("Smoke test passed");
