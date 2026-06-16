export const categories = [
  "고객 문의",
  "거래처 요청",
  "견적/발주",
  "납기 확인",
  "품질/인증",
  "내부 협업",
  "기타"
];

export const importanceLevels = ["높음", "보통", "낮음"];
export const statuses = ["접수", "진행중", "완료", "보류"];

export function toDateOnly(value) {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function daysUntil(dueDate, todayKey = formatDateKey()) {
  const due = toDateOnly(dueDate);
  const today = toDateOnly(todayKey);
  if (!due || !today) return Number.POSITIVE_INFINITY;
  return Math.ceil((due.getTime() - today.getTime()) / 86400000);
}

export function isUrgentRequest(request, todayKey = formatDateKey()) {
  return request.status !== "완료" && daysUntil(request.dueDate, todayKey) <= 0;
}

export function isHighPriorityRequest(request, todayKey = formatDateKey()) {
  const remainingDays = daysUntil(request.dueDate, todayKey);
  return isUrgentRequest(request, todayKey) || (request.importance === "높음" && remainingDays <= 3);
}

function importanceScore(importance) {
  if (importance === "높음") return 3;
  if (importance === "보통") return 2;
  return 1;
}

export function getSummary(requests, todayKey = formatDateKey()) {
  return {
    total: requests.length,
    inProgress: requests.filter((request) => request.status === "진행중").length,
    completed: requests.filter((request) => request.status === "완료").length,
    urgent: requests.filter((request) => isUrgentRequest(request, todayKey)).length
  };
}

export function getTopRequests(requests, todayKey = formatDateKey(), limit = 3) {
  return [...requests]
    .filter((request) => request.status !== "완료")
    .sort((left, right) => {
      const leftUrgent = Number(isUrgentRequest(left, todayKey));
      const rightUrgent = Number(isUrgentRequest(right, todayKey));
      if (rightUrgent !== leftUrgent) return rightUrgent - leftUrgent;

      const leftPriority = Number(isHighPriorityRequest(left, todayKey));
      const rightPriority = Number(isHighPriorityRequest(right, todayKey));
      if (rightPriority !== leftPriority) return rightPriority - leftPriority;

      const leftDays = daysUntil(left.dueDate, todayKey);
      const rightDays = daysUntil(right.dueDate, todayKey);
      if (leftDays !== rightDays) return leftDays - rightDays;

      return importanceScore(right.importance) - importanceScore(left.importance);
    })
    .slice(0, limit);
}

function csvCell(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

export function requestsToCsv(requests, todayKey = formatDateKey()) {
  const headers = [
    "요청명",
    "요청 구분",
    "요청자 또는 거래처명",
    "담당자",
    "마감일",
    "중요도",
    "처리 상태",
    "긴급 여부",
    "우선순위 높음",
    "메모"
  ];

  const rows = requests.map((request) => [
    request.title,
    request.category,
    request.requester,
    request.owner,
    request.dueDate,
    request.importance,
    request.status,
    isUrgentRequest(request, todayKey) ? "긴급" : "",
    isHighPriorityRequest(request, todayKey) ? "높음" : "",
    request.memo
  ]);

  return [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
}
