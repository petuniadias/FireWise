import { create } from "zustand";
import { getQuestions, getEvents } from "../lib/api";

function normalizeQuestions(raw = []) {
  return raw.map((q, idx) => ({
    id: q.id ?? `q-${idx}`,
    text: q.text ?? "",
    topic: q.topic ?? "",
    explanation: q.explanation ?? "",
    options: Array.isArray(q.options) ? q.options : [],
  }));
}

function normalizeEvents(raw = []) {
  return raw.map((ev, idx) => ({
    id: ev.id ?? `ev-${idx}`,
    description: ev.description ?? "",
    options: Array.isArray(ev.options) ? ev.options : [],
  }));
}

export const useContentStore = create((set, get) => ({
  questions: [],
  events: [],
  loading: false,
  error: null,
  loadedAt: null,

  setLoading: (loading) => set({ loading: Boolean(loading) }),
  setError: (error) => set({ error: error ?? null }),

  setQuestions: (questions) =>
    set({ questions: normalizeQuestions(Array.isArray(questions) ? questions : []) }),

  setEvents: (events) =>
    set({ events: normalizeEvents(Array.isArray(events) ? events : []) }),

  clearContent: () =>
    set({ questions: [], events: [], error: null, loadedAt: null }),

  loadContent: async ({ force = false } = {}) => {
    const { loading, questions, events } = get();
    if (loading) return;
    if (!force && questions.length > 0 && events.length > 0) return;

    set({ loading: true, error: null });

    try {
      const [qData, eData] = await Promise.all([getQuestions(), getEvents()]);
      set({
        questions: normalizeQuestions(Array.isArray(qData) ? qData : qData?.questions ?? []),
        events: normalizeEvents(Array.isArray(eData) ? eData : eData?.events ?? []),
        loading: false,
        loadedAt: Date.now(),
      });
    } catch (err) {
      set({ loading: false, error: err?.message || "Failed to load content" });
    }
  },
}));