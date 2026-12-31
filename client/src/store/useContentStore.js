import { create } from "zustand";
import { getQuestions, getEvents } from "../lib/api";

function extractList(data, key) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.data?.[key])) return data.data[key];
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function normalizeQuestions(raw = []) {
  return raw.map((q, idx) => ({
    id: q._id ?? q.id ?? `q-${idx}`,
    text: q.text ?? "",
    topic: q.topic ?? "",
    explanation: q.explanation ?? "",
    options: Array.isArray(q.options) ? q.options : [],
  }));
}

function normalizeEvents(raw = []) {
  return raw.map((ev, idx) => ({
    id: ev._id ?? ev.id ?? `ev-${idx}`,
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
    set({
      questions: normalizeQuestions(Array.isArray(questions) ? questions : []),
    }),

  setEvents: (events) =>
    set({ events: normalizeEvents(Array.isArray(events) ? events : []) }),

  clearContent: () =>
    set({ questions: [], events: [], error: null, loadedAt: null }),

  loadContent: async ({ force = false } = {}) => {
    const { loading, questions, events } = get();
    if (loading) return;
    if (!force && questions.length > 0 && events.length > 0) return;

    set({ loading: true, error: null });

    const [qRes, eRes] = await Promise.allSettled([
      getQuestions(),
      getEvents(),
    ]);

    const errors = [];
    const nextState = { loading: false };

    if (qRes.status === "fulfilled") {
      nextState.questions = normalizeQuestions(extractList(qRes.value, "questions"));
    } else {
      errors.push(qRes.reason?.message || "Failed to load questions");
    }

    if (eRes.status === "fulfilled") {
      nextState.events = normalizeEvents(extractList(eRes.value, "events"));
    } else {
      errors.push(eRes.reason?.message || "Failed to load events");
    }

    if (qRes.status === "fulfilled" || eRes.status === "fulfilled") {
      nextState.loadedAt = Date.now();
    }

    if (errors.length > 0) {
      nextState.error = errors.join(" | ");
    }

    set(nextState);
  },
}));