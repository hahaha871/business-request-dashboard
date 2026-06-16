"use client";

import { useEffect, useMemo, useState } from "react";
import {
  categories,
  formatDateKey,
  getSummary,
  getTopRequests,
  importanceLevels,
  isHighPriorityRequest,
  isUrgentRequest,
  requestsToCsv,
  statuses
} from "@/lib/request-utils";

const storageKey = "business-request-dashboard-items";

const emptyForm = {
  title: "",
  category: "고객 문의",
  requester: "",
  owner: "",
  dueDate: formatDateKey(),
  importance: "보통",
  status: "접수",
  memo: ""
};

export default function DashboardPage() {
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [statusFilter, setStatusFilter] = useState("전체");
  const todayKey = formatDateKey();

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (saved) {
      try {
        setRequests(JSON.parse(saved));
      } catch {
        setRequests([]);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(requests));
  }, [requests]);

  const summary = useMemo(() => getSummary(requests, todayKey), [requests, todayKey]);
  const topRequests = useMemo(() => getTopRequests(requests, todayKey), [requests, todayKey]);
  const visibleRequests = useMemo(() => {
    if (statusFilter === "전체") return requests;
    return requests.filter((request) => request.status === statusFilter);
  }, [requests, statusFilter]);

  function updateForm(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function addRequest(event) {
    event.preventDefault();
    if (!form.title.trim()) return;

    const nextRequest = {
      ...form,
      id: crypto.randomUUID(),
      title: form.title.trim(),
      requester: form.requester.trim(),
      owner: form.owner.trim(),
      memo: form.memo.trim(),
      createdAt: new Date().toISOString()
    };

    setRequests((current) => [nextRequest, ...current]);
    setForm({ ...emptyForm, dueDate: formatDateKey() });
  }

  function deleteRequest(id) {
    setRequests((current) => current.filter((request) => request.id !== id));
  }

  function downloadCsv() {
    const csv = requestsToCsv(requests, todayKey);
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `업무요청_처리현황_${todayKey}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="dashboard">
      <header className="hero">
        <div>
          <p className="eyebrow">업무 요청 처리현황</p>
          <h1>오늘 처리할 요청을 한눈에 정리하세요</h1>
          <p className="heroText">고객 문의부터 내부 협업까지, 마감과 중요도를 기준으로 우선순위를 보여주는 실습용 대시보드입니다.</p>
        </div>
        <button className="secondaryButton" type="button" onClick={downloadCsv} disabled={requests.length === 0}>
          CSV 다운로드
        </button>
      </header>

      <section className="topPanel" aria-labelledby="top-title">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">TOP 3</p>
            <h2 id="top-title">오늘 먼저 처리할 요청</h2>
          </div>
          <span className="todayBadge">오늘 {todayKey}</span>
        </div>
        {topRequests.length === 0 ? (
          <p className="emptyText">아직 처리할 요청이 없습니다.</p>
        ) : (
          <div className="topList">
            {topRequests.map((request, index) => (
              <article className="topItem" key={request.id}>
                <span className="rank">{index + 1}</span>
                <div>
                  <strong>{request.title}</strong>
                  <p>{request.requester || "요청자 미입력"} · 담당 {request.owner || "미정"} · 마감 {request.dueDate}</p>
                </div>
                <div className="tagRow">
                  {isUrgentRequest(request, todayKey) && <span className="dangerTag">긴급</span>}
                  {isHighPriorityRequest(request, todayKey) && <span className="priorityTag">우선순위 높음</span>}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="summaryGrid" aria-label="요청 요약">
        <SummaryCard label="전체 요청" value={summary.total} tone="blue" />
        <SummaryCard label="진행중 요청" value={summary.inProgress} tone="green" />
        <SummaryCard label="완료 요청" value={summary.completed} tone="gray" />
        <SummaryCard label="긴급 요청" value={summary.urgent} tone="red" />
      </section>

      <section className="workspace">
        <form className="requestForm" onSubmit={addRequest}>
          <div className="sectionHeader">
            <div>
              <p className="eyebrow">새 요청</p>
              <h2>요청 입력</h2>
            </div>
            <button className="primaryButton" type="submit">추가</button>
          </div>

          <label>
            요청명
            <input name="title" value={form.title} onChange={updateForm} placeholder="예: A사 견적 요청 회신" required />
          </label>

          <div className="formGrid">
            <label>
              요청 구분
              <select name="category" value={form.category} onChange={updateForm}>
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <label>
              요청자 또는 거래처명
              <input name="requester" value={form.requester} onChange={updateForm} placeholder="예: A사 구매팀" />
            </label>
            <label>
              담당자
              <input name="owner" value={form.owner} onChange={updateForm} placeholder="예: 김민수" />
            </label>
            <label>
              마감일
              <input name="dueDate" type="date" value={form.dueDate} onChange={updateForm} />
            </label>
            <label>
              중요도
              <select name="importance" value={form.importance} onChange={updateForm}>
                {importanceLevels.map((level) => <option key={level}>{level}</option>)}
              </select>
            </label>
            <label>
              처리 상태
              <select name="status" value={form.status} onChange={updateForm}>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
          </div>

          <label>
            메모
            <textarea name="memo" value={form.memo} onChange={updateForm} placeholder="요청 배경, 확인 사항, 회신 내용 등을 적어두세요." rows="4" />
          </label>
        </form>

        <section className="requestList" aria-labelledby="list-title">
          <div className="sectionHeader listHeader">
            <div>
              <p className="eyebrow">목록</p>
              <h2 id="list-title">요청 현황</h2>
            </div>
            <div className="filters" aria-label="상태 필터">
              {["전체", ...statuses].map((status) => (
                <button
                  className={statusFilter === status ? "filterButton active" : "filterButton"}
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {visibleRequests.length === 0 ? (
            <p className="emptyText">표시할 요청이 없습니다.</p>
          ) : (
            <div className="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>요청명</th>
                    <th>구분</th>
                    <th>요청자/거래처</th>
                    <th>담당자</th>
                    <th>마감일</th>
                    <th>중요도</th>
                    <th>상태</th>
                    <th>표시</th>
                    <th>관리</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRequests.map((request) => (
                    <tr key={request.id}>
                      <td>
                        <strong>{request.title}</strong>
                        {request.memo && <p className="memo">{request.memo}</p>}
                      </td>
                      <td>{request.category}</td>
                      <td>{request.requester || "-"}</td>
                      <td>{request.owner || "-"}</td>
                      <td>{request.dueDate}</td>
                      <td>{request.importance}</td>
                      <td><span className="statusPill">{request.status}</span></td>
                      <td>
                        <div className="tagColumn">
                          {isUrgentRequest(request, todayKey) && <span className="dangerTag">긴급</span>}
                          {isHighPriorityRequest(request, todayKey) && <span className="priorityTag">우선순위 높음</span>}
                        </div>
                      </td>
                      <td>
                        <button className="deleteButton" type="button" onClick={() => deleteRequest(request.id)}>삭제</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

function SummaryCard({ label, value, tone }) {
  return (
    <article className={`summaryCard ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}
