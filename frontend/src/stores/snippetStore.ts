import { create } from 'zustand'

export interface CodeSnippet {
  id: string
  title: string
  description: string
  code: string
  language: string
  tags: string[]
  isFavorite: boolean
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

interface SnippetState {
  snippets: CodeSnippet[]
  currentSnippet: CodeSnippet | null
  loading: boolean
  error: string | null
  setSnippets: (snippets: CodeSnippet[]) => void
  setCurrentSnippet: (snippet: CodeSnippet | null) => void
  addSnippet: (snippet: CodeSnippet) => void
  updateSnippet: (id: string, data: Partial<CodeSnippet>) => void
  deleteSnippet: (id: string) => void
  toggleFavorite: (id: string) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

export const useSnippetStore = create<SnippetState>((set) => ({
  snippets: [],
  currentSnippet: null,
  loading: false,
  error: null,
  setSnippets: (snippets) => set({ snippets }),
  setCurrentSnippet: (snippet) => set({ currentSnippet: snippet }),
  addSnippet: (snippet) => set((state) => ({ 
    snippets: [snippet, ...state.snippets] 
  })),
  updateSnippet: (id, data) => set((state) => ({
    snippets: state.snippets.map((s) => 
      s.id === id ? { ...s, ...data } : s
    ),
    currentSnippet: state.currentSnippet?.id === id 
      ? { ...state.currentSnippet, ...data }
      : state.currentSnippet
  })),
  deleteSnippet: (id) => set((state) => ({
    snippets: state.snippets.filter((s) => s.id !== id),
    currentSnippet: state.currentSnippet?.id === id ? null : state.currentSnippet
  })),
  toggleFavorite: (id) => set((state) => ({
    snippets: state.snippets.map((s) => 
      s.id === id ? { ...s, isFavorite: !s.isFavorite } : s
    )
  })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}))
