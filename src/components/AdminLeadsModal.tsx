import React, { useState, useEffect } from "react";
import {
  X,
  RefreshCw,
  Download,
  Search,
  Phone,
  MessageSquare,
  Clock,
  Trash2,
  CheckCircle2,
  Edit3,
  Save,
} from "lucide-react";
import { ConsultationLead, LeadStatus } from "../types";

interface AdminLeadsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLeadsUpdated?: () => void;
}

export const AdminLeadsModal: React.FC<AdminLeadsModalProps> = ({
  isOpen,
  onClose,
  onLeadsUpdated,
}) => {
  const [leads, setLeads] = useState<ConsultationLead[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [editingMemoId, setEditingMemoId] = useState<string | null>(null);
  const [memoDraft, setMemoDraft] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState("");

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      if (data.success && Array.isArray(data.leads)) {
        setLeads(data.leads);
        if (onLeadsUpdated) onLeadsUpdated();
      }
    } catch (err) {
      console.error("Failed to fetch leads:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLeads();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(""), 2500);
  };

  const handleStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
        );
        showToast("상담 상태가 변경되었습니다.");
        if (onLeadsUpdated) onLeadsUpdated();
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleSaveMemo = async (leadId: string) => {
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminMemo: memoDraft }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, adminMemo: memoDraft } : l))
        );
        setEditingMemoId(null);
        showToast("메모가 저장되었습니다.");
      }
    } catch (err) {
      console.error("Error saving memo:", err);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    try {
      const res = await fetch(`/api/leads/${leadId}`, { method: "DELETE" });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== leadId));
        setConfirmDeleteId(null);
        showToast("신청 내역이 삭제되었습니다.");
        if (onLeadsUpdated) onLeadsUpdated();
      }
    } catch (err) {
      console.error("Error deleting lead:", err);
    }
  };

  const getStatusLabel = (status: LeadStatus) => {
    switch (status) {
      case "new":
        return "신규 접수";
      case "contacting":
        return "상담 진행중";
      case "completed":
        return "상담 완료";
      case "hold":
        return "보류";
      default:
        return "신규 접수";
    }
  };

  const handleExportCSV = () => {
    if (leads.length === 0) {
      showToast("다운로드할 신청 내역이 없습니다.");
      return;
    }

    const headers = [
      "접수번호",
      "접수일시",
      "상태",
      "사업장명",
      "성함/직책",
      "연락처",
      "업종",
      "희망플랜",
      "약정기간",
      "문의유형",
      "문의내용",
      "관리자메모",
    ];
    const rows = leads.map((l) => [
      l.id,
      new Date(l.createdAt).toLocaleString("ko-KR"),
      getStatusLabel(l.status),
      `"${(l.companyName || "").replace(/"/g, '""')}"`,
      `"${(l.contactName || "").replace(/"/g, '""')}"`,
      l.phone,
      `"${(l.industry || "").replace(/"/g, '""')}"`,
      `"${(l.plan || "").replace(/"/g, '""')}"`,
      `"${(l.contractTerm || "").replace(/"/g, '""')}"`,
      `"${(l.inquiryType || "").replace(/"/g, '""')}"`,
      `"${(l.message || "").replace(/"/g, '""')}"`,
      `"${(l.adminMemo || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `커넥트스마트전단지AI_상담목록_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const filteredLeads = leads.filter((lead) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      lead.companyName.toLowerCase().includes(q) ||
      lead.contactName.toLowerCase().includes(q) ||
      lead.phone.includes(searchQuery) ||
      (lead.message && lead.message.toLowerCase().includes(q));
    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const countNew = leads.filter((l) => l.status === "new").length;
  const countContacting = leads.filter((l) => l.status === "contacting").length;
  const countCompleted = leads.filter((l) => l.status === "completed").length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="상담 및 무료체험 접수 현황"
    >
      <div
        className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[88vh] max-h-[820px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0B1221] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 shrink-0">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold">
              커넥트 스마트 전단지 AI · 상담 및 무료체험 접수 현황
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              전체 {leads.length}건 · 신규 {countNew}건 · 진행 {countContacting}건 · 완료{" "}
              {countCompleted}건
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-sky-400" />
              <span>CSV 다운로드</span>
            </button>
            <button
              type="button"
              onClick={fetchLeads}
              disabled={loading}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="새로고침"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {toastMsg && (
          <div className="bg-emerald-700 text-white text-xs font-bold px-4 py-2 text-center flex items-center justify-center gap-1.5 shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="p-4 bg-white border-b border-slate-200 flex flex-col sm:flex-row gap-3 items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
            {[
              { key: "all", label: `전체 (${leads.length})` },
              { key: "new", label: `신규 (${countNew})` },
              { key: "contacting", label: `진행중 (${countContacting})` },
              { key: "completed", label: `완료 (${countCompleted})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  statusFilter === tab.key
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="상호, 성함, 연락처 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-8 pr-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Leads List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-slate-50 space-y-3.5">
          {filteredLeads.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-500">
              표시할 신청 내역이 없습니다.
            </div>
          ) : (
            filteredLeads.map((lead) => {
              const isEditing = editingMemoId === lead.id;
              return (
                <div
                  key={lead.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-bold text-slate-900">
                        {getStatusLabel(lead.status)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-mono-num">
                        <Clock className="w-3 h-3" />
                        {new Date(lead.createdAt).toLocaleString("ko-KR")}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={lead.status}
                        onChange={(e) =>
                          handleStatusChange(lead.id, e.target.value as LeadStatus)
                        }
                        className="text-xs font-bold px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-slate-700"
                      >
                        <option value="new">신규 접수</option>
                        <option value="contacting">상담 진행중</option>
                        <option value="completed">상담 완료</option>
                        <option value="hold">보류</option>
                      </select>

                      {confirmDeleteId === lead.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDeleteLead(lead.id)}
                            className="px-2 py-1 rounded bg-rose-600 text-white text-xs font-bold cursor-pointer"
                          >
                            삭제 확인
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1 rounded bg-slate-100 text-slate-600 text-xs font-bold cursor-pointer"
                          >
                            취소
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(lead.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          aria-label="삭제"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-8 space-y-2">
                      <div className="text-base font-extrabold text-slate-950">
                        {lead.companyName}{" "}
                        <span className="text-sm font-semibold text-slate-600">
                          ({lead.contactName})
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 flex flex-wrap gap-x-2 gap-y-1">
                        <span>{lead.industry}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-blue-700">{lead.plan}</span>
                        {lead.contractTerm && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{lead.contractTerm}</span>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <a
                          href={`tel:${lead.phone.replace(/[^0-9]/g, "")}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold font-mono-num"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{lead.phone}</span>
                        </a>
                        <a
                          href={`sms:${lead.phone.replace(/[^0-9]/g, "")}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-blue-700" />
                          <span>문자 보내기</span>
                        </a>
                      </div>

                      {lead.message && (
                        <p className="mt-2 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed whitespace-pre-line">
                          {lead.message}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-4 bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                        <span className="inline-flex items-center gap-1">
                          <Edit3 className="w-3.5 h-3.5 text-blue-700" />
                          <span>상담 메모</span>
                        </span>
                        {!isEditing && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingMemoId(lead.id);
                              setMemoDraft(lead.adminMemo || "");
                            }}
                            className="text-blue-700 hover:underline cursor-pointer"
                          >
                            {lead.adminMemo ? "수정" : "작성"}
                          </button>
                        )}
                      </div>

                      {isEditing ? (
                        <div className="space-y-2">
                          <textarea
                            rows={3}
                            value={memoDraft}
                            onChange={(e) => setMemoDraft(e.target.value)}
                            className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white resize-none focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                          <div className="flex justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingMemoId(null)}
                              className="px-2.5 py-1 rounded text-xs text-slate-600 hover:bg-slate-200 cursor-pointer"
                            >
                              취소
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveMemo(lead.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-blue-700 text-white text-xs font-bold cursor-pointer"
                            >
                              <Save className="w-3 h-3" />
                              <span>저장</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                          {lead.adminMemo || "등록된 메모가 없습니다."}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
