"use client";

/*
 * Page section registry, read by the page navigation (BackToTop). A Section
 * given a navLabel renders <SectionNavEntry>, which registers the section
 * (id, label) while it is mounted; the list is kept in DOM order. Chapters
 * that are not a <Section> (the home scene, the pinned diagrams) register
 * the same way. The footer never does.
 *
 *   <Section id="formats" navLabel="Formats">…</Section>
 *   useSectionNav("introduction", label, ref)
 */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";

export type PageSection = {
  id: string;
  label: string;
  element: HTMLElement;
};

class SectionStore {
  private entries = new Map<string, PageSection>();
  private snapshot: PageSection[] = [];
  private listeners = new Set<() => void>();

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = () => this.snapshot;

  register(entry: PageSection) {
    this.entries.set(entry.id, entry);
    this.emit();
    return () => {
      if (this.entries.get(entry.id) === entry) {
        this.entries.delete(entry.id);
        this.emit();
      }
    };
  }

  private emit() {
    this.snapshot = [...this.entries.values()]
      .filter((entry) => entry.element.isConnected)
      .sort((a, b) =>
        a.element.compareDocumentPosition(b.element) &
        Node.DOCUMENT_POSITION_FOLLOWING
          ? -1
          : 1,
      );
    this.listeners.forEach((listener) => listener());
  }
}

const SectionStoreContext = createContext<SectionStore | null>(null);
const empty: PageSection[] = [];

export function PageSectionsProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => new SectionStore());
  return (
    <SectionStoreContext.Provider value={store}>
      {children}
    </SectionStoreContext.Provider>
  );
}

/** The registered sections of the current page, in DOM order. */
export function usePageSections() {
  const store = useContext(SectionStoreContext);
  return useSyncExternalStore(
    store?.subscribe ?? (() => () => {}),
    store?.getSnapshot ?? (() => empty),
    () => empty,
  );
}

/** Registers the element of `ref` (or the element with this id) as a page section. */
export function useSectionNav(
  id: string,
  label: string | undefined,
  ref?: RefObject<HTMLElement | null>,
) {
  const store = useContext(SectionStoreContext);
  useEffect(() => {
    if (!store || !label) return;
    const element = ref?.current ?? document.getElementById(id);
    if (!element) return;
    return store.register({ id, label, element });
  }, [store, id, label, ref]);
}

/** Rendered by Section when it has a navLabel: registers it, renders nothing. */
export function SectionNavEntry({ id, label }: { id: string; label: string }) {
  useSectionNav(id, label);
  return null;
}
