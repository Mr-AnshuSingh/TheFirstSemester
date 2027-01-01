'use client';

import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { Subject, SceneStep, TutorResponsePayload } from '@/types/syllabus';
import { buildUnitContext, buildOfflineTutorAnswer } from '@/lib/tutorContext';
import { getSubjectSectionProfile } from '@/lib/subjectFormats';
import { getAtlasDiagramsForUnit, AtlasDiagramRef } from '@/data/atlas2d';
import { Atlas2DCanvas, Atlas2DThumbnailCanvas } from './Atlas2DCanvas';
import {
  DEFAULT_TUTOR_PREFERENCES,
  hasCustomTutorPreferences,
  sanitizeTutorPreferences,
  TUTOR_PREFS_STORAGE_KEY,
  TutorDepth,
  TutorFormatStyle,
  TutorLanguage,
  TutorPreferences,
  TutorVisualMode,
} from '@/lib/tutorPreferences';
import { KatexText } from './KatexRenderer';
import { TutorRichContent } from './TutorRichContent';
import {
  GraduationCap,
  Camera,
  Upload,
  Mic,
  MicOff,
  RefreshCw,
  Copy,
  Check,
  X,
  AlertTriangle,
  Send,
  History,
  BookOpen,
  Brain,
  ChevronDown,
  Square,
  RotateCcw,
  Bookmark,
  SlidersHorizontal,
  Maximize2,
} from 'lucide-react';

export interface AiTutorPanelProps {
  subject: Subject;
  unitIndex: number;
  stepIndex: number;
  activeStep: SceneStep;
  onSelectUnit?: (unitIndex: number) => void;
  onOpenNotes?: () => void;
  onOpenQuiz?: () => void;
  onSaveNote?: (noteText: string) => void;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  unitKey: string;
  timestamp: string;
  image?: string | null;
  payload?: TutorResponsePayload;
  error?: string | null;
}

const SUPPORTED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_RAW_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB raw limit
const TUTOR_THREADS_STORAGE_KEY = 'thefirstsemester.ai_tutor_threads.v1';
const MAX_STORED_MESSAGES_PER_UNIT = 20;

export const AiTutorPanel: React.FC<AiTutorPanelProps> = ({
  subject,
  unitIndex,
  stepIndex,
  activeStep,
  onSelectUnit,
  onOpenNotes,
  onOpenQuiz,
  onSaveNote,
}) => {
  const unit = subject.units[unitIndex];
  const unitKey = `${subject.id}:${unitIndex}`;

  // Per-unit in-memory chat threads
  const [threads, setThreads] = useState<Record<string, ChatMessage[]>>({});
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedNoteId, setSavedNoteId] = useState<string | null>(null);
  const [unitMenuOpen, setUnitMenuOpen] = useState(false);
  const [showHistory, setShowHistory] = useState<boolean>(true);
  const [threadsHydrated, setThreadsHydrated] = useState<boolean>(false);
  const [preferences, setPreferences] = useState<TutorPreferences>(DEFAULT_TUTOR_PREFERENCES);
  const [prefsHydrated, setPrefsHydrated] = useState<boolean>(false);
  const [showAllDiagrams, setShowAllDiagrams] = useState(false);
  const [diagramModal, setDiagramModal] = useState<AtlasDiagramRef | null>(null);
  const [showPrefs, setShowPrefs] = useState<boolean>(false);

  // Camera & live scanner states
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraFacing, setCameraFacing] = useState<'environment' | 'user'>('environment');
  const [isListening, setIsListening] = useState(false);

  // Refs
  const abortControllerRef = useRef<AbortController | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const nativeCameraInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const unitMenuRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Hydrate persisted per-unit chat threads across tab switches and page reloads
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(TUTOR_THREADS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const validated: Record<string, ChatMessage[]> = {};
          for (const [key, list] of Object.entries(parsed as Record<string, unknown>)) {
            if (!Array.isArray(list)) continue;
            const validMsgs = list.filter(
              (m): m is ChatMessage =>
                Boolean(m) &&
                typeof m === 'object' &&
                typeof (m as ChatMessage).id === 'string' &&
                ((m as ChatMessage).role === 'user' || (m as ChatMessage).role === 'assistant') &&
                typeof (m as ChatMessage).content === 'string'
            );
            if (validMsgs.length > 0) {
              validated[key] = validMsgs.slice(-MAX_STORED_MESSAGES_PER_UNIT);
            }
          }
          setThreads(validated);
        }
      }
    } catch {
      // Ignore storage read/parse errors
    } finally {
      setThreadsHydrated(true);
    }

    try {
      const rawPrefs = window.localStorage.getItem(TUTOR_PREFS_STORAGE_KEY);
      if (rawPrefs) {
        const parsedPrefs = JSON.parse(rawPrefs) as Partial<TutorPreferences>;
        setPreferences(sanitizeTutorPreferences(parsedPrefs));
      }
    } catch {
      // Ignore storage read/parse errors
    } finally {
      setPrefsHydrated(true);
    }
  }, []);

  // Persist user tutor preferences cleanly
  useEffect(() => {
    if (!prefsHydrated) return;
    try {
      window.localStorage.setItem(TUTOR_PREFS_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [preferences, prefsHydrated]);

  // Persist lightweight text threads only after hydration render settles (avoids overwriting with {} on remount)
  useEffect(() => {
    if (!threadsHydrated) return;
    try {
      const compact: Record<string, ChatMessage[]> = {};
      for (const [k, list] of Object.entries(threads)) {
        if (!Array.isArray(list) || list.length === 0) continue;
        compact[k] = list.slice(-MAX_STORED_MESSAGES_PER_UNIT).map((m) => ({
          ...m,
          image: null,
        }));
      }
      window.localStorage.setItem(TUTOR_THREADS_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [threads, threadsHydrated]);

  // Active unit messages
  const currentMessages = useMemo(() => threads[unitKey] || [], [threads, unitKey]);

  // Unit-level 2D Atlas diagrams for quick preview thumbnails
  const unitDiagrams = useMemo(
    () =>
      getAtlasDiagramsForUnit(subject.id, unitIndex, {
        isClassicalAiArchive: subject.code === '100105-ARCHIVE',
      }),
    [subject.id, subject.code, unitIndex]
  );

  // Client-side image compression: max 1600px width/height, 0.8 JPEG quality
  const compressImageFile = useCallback((file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!SUPPORTED_MIME_TYPES.includes(file.type)) {
        reject(new Error(`Unsupported file format (${file.type || 'unknown'}). Please upload a JPG, PNG, or WebP image.`));
        return;
      }
      if (file.size > MAX_RAW_IMAGE_SIZE) {
        reject(new Error(`Image is too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Max raw size is 10MB.`));
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1600;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(e.target?.result as string);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.onerror = () => reject(new Error('Failed to load image into browser canvas.'));
        img.src = e.target?.result as string;
      };
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    });
  }, []);

  // Ctrl+V paste support for images anywhere in this component
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) {
            compressImageFile(file)
              .then((dataUrl) => {
                setAttachedImage(dataUrl);
                setApiError(null);
              })
              .catch((err: Error) => {
                setApiError(err.message);
              });
            break;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [compressImageFile]);

  // Click outside listener to close "Change unit" menu
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (unitMenuRef.current && !unitMenuRef.current.contains(e.target as Node)) {
        setUnitMenuOpen(false);
      }
    };
    if (unitMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [unitMenuOpen]);

  // Stop generation helper
  const stopGeneration = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLoading(false);
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  const closeCameraModal = useCallback(() => {
    stopCamera();
    setShowCameraModal(false);
  }, [stopCamera]);

  // Escape key handler: closes modals/menus and stops in-flight generation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (unitMenuOpen) {
          e.preventDefault();
          setUnitMenuOpen(false);
          return;
        }
        if (diagramModal) {
          e.preventDefault();
          setDiagramModal(null);
          return;
        }
        if (showCameraModal) {
          e.preventDefault();
          closeCameraModal();
          return;
        }
        if (loading) {
          e.preventDefault();
          stopGeneration();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [unitMenuOpen, diagramModal, showCameraModal, loading, stopGeneration, closeCameraModal]);

  // Cleanup abort controller on unmount or unit switch
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
      stopCamera();
    };
  }, [stopCamera]);

  // When subject or unitIndex changes, abort any ongoing in-flight request
  const prevUnitRef = useRef(unitKey);
  useEffect(() => {
    if (prevUnitRef.current !== unitKey) {
      prevUnitRef.current = unitKey;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
        setLoading(false);
      }
      setAttachedImage(null);
      setApiError(null);
    }
  }, [unitKey]);

  // Camera stream controls
  const startCamera = async (facing: 'environment' | 'user' = cameraFacing) => {
    setCameraError(null);
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch {
      setCameraError('Camera access denied or unavailable. Please grant camera permission or use "Upload Image".');
    }
  };

  const openCameraModal = () => {
    setShowCameraModal(true);
    setTimeout(() => {
      startCamera(cameraFacing);
    }, 100);
  };

  const toggleCameraFacing = () => {
    const newFacing = cameraFacing === 'environment' ? 'user' : 'environment';
    setCameraFacing(newFacing);
    startCamera(newFacing);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
      setAttachedImage(dataUrl);
      closeCameraModal();
    }
  };

  // Speech-to-text
  const toggleSpeechRecognition = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any })
        .SpeechRecognition ||
      (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any })
        .webkitSpeechRecognition;

    if (!SpeechRec) {
      alert('Speech recognition is not supported in this browser. Please type your question.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuestion((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  // File upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setApiError(null);
      const dataUrl = await compressImageFile(file);
      setAttachedImage(dataUrl);
    } catch (err: any) {
      setApiError(err?.message || 'Failed to process image file.');
    }
    e.target.value = '';
  };

  // Main Ask / Solve doubt function
  const askTutor = async (qText?: string, imagePayload?: string | null) => {
    const query = (qText ?? question).trim();
    const currentImg = imagePayload !== undefined ? imagePayload : attachedImage;

    const finalQuestion =
      query ||
      (currentImg
        ? `Please read the problem in the attached image, transcribe it, check each step, and solve it step-by-step with complete mathematical working.`
        : '');

    if (!finalQuestion) return;

    // Capture target unit key at time of dispatch
    const targetUnitKey = unitKey;
    const targetSubject = subject;
    const targetUnitIndex = unitIndex;
    const targetUnit = unit;

    // Build last 6 prior text turns for multi-turn follow-up context before appending new user turn
    const historyTurns = (threads[targetUnitKey] || [])
      .filter((m) => !m.error && typeof m.content === 'string' && m.content.trim().length > 0)
      .slice(-6)
      .map((m) => ({
        role: m.role === 'assistant' ? ('model' as const) : ('user' as const),
        text: m.content.trim().slice(0, 1950),
      }));

    // Add user message to in-memory + persisted thread
    const userMsgId = `user-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      role: 'user',
      content: finalQuestion,
      unitKey: targetUnitKey,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      image: currentImg,
    };

    setThreads((prev) => ({
      ...prev,
      [targetUnitKey]: [...(prev[targetUnitKey] || []), userMsg],
    }));

    setQuestion('');
    setAttachedImage(null);
    setLoading(true);
    setApiError(null);

    // Abort previous in-flight request if any
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const createFallback = (): TutorResponsePayload => {
      const unitCtx = buildUnitContext(targetSubject.id, targetUnitIndex);
      const fallbackLabel =
        (targetSubject.id === 'beee' || targetSubject.id === 'phy') && targetUnitIndex === 5
          ? 'Practical Lab'
          : targetSubject.id === 'pps'
          ? `Lab Set ${targetUnitIndex + 1}`
          : `Unit ${targetUnitIndex + 1}`;
      const ans = unitCtx
        ? buildOfflineTutorAnswer(unitCtx, finalQuestion, preferences)
        : `### Academic Syllabus Solution\n${fallbackLabel}: ${targetUnit.t}\n\n${targetUnit.s}`;
      return {
        answer: ans,
        source: 'offline_template',
        isLiveAi: false,
        contextUsed: {
          subjectName: targetSubject.name,
          subjectCode: targetSubject.code,
          unitNumber: targetUnitIndex + 1,
          unitTitle: targetUnit.t,
        },
      };
    };

    let isTimeout = false;
    const timeoutId = setTimeout(() => {
      isTimeout = true;
      controller.abort();
    }, 27000);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          subjectId: targetSubject.id,
          unitIndex: targetUnitIndex,
          stepIndex,
          question: finalQuestion,
          preferences,
          ...(historyTurns.length > 0 ? { history: historyTurns } : {}),
          ...(currentImg ? { image: currentImg } : {}),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data || !data.answer) {
        const errorMsg =
          data?.error ||
          (res.status === 429
            ? 'Rate limit exceeded: 15 questions per minute. Please pause for a moment.'
            : `Server responded with status ${res.status}. Displaying offline syllabus-grounded solution.`);
        setApiError(errorMsg);

        const fallbackPayload = createFallback();
        const assistantMsg: ChatMessage = {
          id: `asst-${Date.now()}`,
          role: 'assistant',
          content: fallbackPayload.answer,
          unitKey: targetUnitKey,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          payload: fallbackPayload,
          error: errorMsg,
        };

        setThreads((prev) => ({
          ...prev,
          [targetUnitKey]: [...(prev[targetUnitKey] || []), assistantMsg],
        }));
        return;
      }

      const responsePayload = data as TutorResponsePayload;
      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        role: 'assistant',
        content: responsePayload.answer,
        unitKey: targetUnitKey,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        payload: responsePayload,
      };

      setThreads((prev) => ({
        ...prev,
        [targetUnitKey]: [...(prev[targetUnitKey] || []), assistantMsg],
      }));
    } catch (err: any) {
      if (err.name === 'AbortError' && !isTimeout) {
        // Request was canceled by user or unmount; ignore
        return;
      }
      const errorMsg = isTimeout
        ? 'Online request timed out (27s). Displaying instant syllabus-grounded solution.'
        : 'Network connection issue. Displaying offline syllabus-grounded solution.';
      setApiError(errorMsg);

      const fallbackPayload = createFallback();
      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        role: 'assistant',
        content: fallbackPayload.answer,
        unitKey: targetUnitKey,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        payload: fallbackPayload,
        error: errorMsg,
      };

      setThreads((prev) => ({
        ...prev,
        [targetUnitKey]: [...(prev[targetUnitKey] || []), assistantMsg],
      }));
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  // Copy solution to clipboard as complete Markdown
  const copySolutionToClipboard = (payload: TutorResponsePayload) => {
    const textParts = [payload.answer];
    if (payload.formulaHighlight && payload.formulaHighlight.length > 0) {
      textParts.push(`\n### Key Formulas\n${payload.formulaHighlight.map((f) => `- ${f}`).join('\n')}`);
    }
    if (payload.markingSchemeSteps && payload.markingSchemeSteps.length > 0) {
      textParts.push(
        `\n### Step-by-Step Solution Guide\n${payload.markingSchemeSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}`
      );
    }
    if (payload.trapWarning) {
      textParts.push(`\n### Examiner Trap Alert\n> ⚠️ ${payload.trapWarning}`);
    }
    const textToCopy = textParts.join('\n\n');
    try {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(textToCopy)
          .then(() => {
            setCopiedId(payload.answer);
            setTimeout(() => setCopiedId(null), 2000);
          })
          .catch(() => {
            setApiError('Clipboard copy was blocked by browser permissions.');
          });
      } else {
        setApiError('Clipboard API is unavailable in this browser context.');
      }
    } catch {
      setApiError('Could not copy solution to clipboard.');
    }
  };

  // Save solution to unit notes
  const saveSolutionToNotes = (payload: TutorResponsePayload) => {
    if (!onSaveNote) return;
    onSaveNote(payload.answer);
    setSavedNoteId(payload.answer);
    setTimeout(() => setSavedNoteId(null), 2000);
  };

  // Group messages into Q&A conversation exchanges
  const conversations = useMemo(() => {
    const list: Array<{ id: string; user: ChatMessage; assistant?: ChatMessage }> = [];
    for (let i = 0; i < currentMessages.length; i++) {
      const msg = currentMessages[i];
      if (msg.role === 'user') {
        list.push({ id: msg.id, user: msg });
      } else if (msg.role === 'assistant' && list.length > 0) {
        list[list.length - 1].assistant = msg;
      }
    }
    return list;
  }, [currentMessages]);

  const latestConversation = conversations.length > 0 ? conversations[conversations.length - 1] : null;
  const previousConversations =
    conversations.length > 1 ? conversations.slice(0, conversations.length - 1).reverse() : [];

  const renderUserMessage = (msg: ChatMessage) => (
    <div key={msg.id} className="flex justify-end animate-fadeIn">
      <div className="max-w-[85%] bg-ink text-paper rounded-xl p-3 shadow-sm space-y-2 text-sm">
        {msg.image && (
          <div className="rounded overflow-hidden border border-paper/30 bg-black/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={msg.image} alt="User doubt attachment" className="max-h-48 object-contain w-full" />
          </div>
        )}
        <p className="font-sans leading-relaxed whitespace-pre-wrap">{msg.content}</p>
        <div className="text-[10px] font-mono text-paper/70 text-right">{msg.timestamp}</div>
      </div>
    </div>
  );

  const findRequestedDiagrams = useCallback(
    (query: string): AtlasDiagramRef[] => {
      if (!query || unitDiagrams.length === 0) return [];
      const asksForDiagram =
        /\b(diagram|diagrams|figure|fig|draw|sketch|chart|graph|circuit|plot|visual|visualize|visualise|illustration|atlas)\b/i.test(
          query
        );
      if (!asksForDiagram) return [];

      const stop = new Set([
        'the', 'and', 'for', 'with', 'that', 'this', 'from', 'show', 'give', 'draw', 'make',
        'me', 'of', 'in', 'to', 'a', 'an', 'on', 'is', 'it', 'by', 'as', 'or', 'explain',
        'diagram', 'diagrams', 'figure', 'fig', 'sketch', 'chart', 'graph', 'circuit',
        'plot', 'visual', 'visualize', 'visualise', 'illustration', 'atlas', 'please',
      ]);
      const tokens = query
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((t) => t.length >= 2 && !stop.has(t));

      if (tokens.length === 0) return unitDiagrams.slice(0, 1);

      const scored = unitDiagrams
        .map((d) => {
          const hay = `${d.topicTitle} ${d.entry.cap || ''} ${d.entry.fm || ''}`.toLowerCase();
          let score = 0;
          for (const tok of tokens) {
            if (hay.includes(tok)) score += tok.length >= 4 ? 2 : 1;
          }
          return { d, score };
        })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score);

      return scored.length > 0 ? scored.slice(0, 2).map((x) => x.d) : unitDiagrams.slice(0, 1);
    },
    [unitDiagrams]
  );

  const renderAssistantCard = (msg: ChatMessage, userMsg: ChatMessage) => {
    const payload = msg.payload;
    if (!payload) return null;
    const requestedDiagrams =
      preferences.visuals !== 'text_only' ? findRequestedDiagrams(userMsg?.content || '') : [];

    return (
      <div
        key={msg.id}
        className="p-4 rounded-xl bg-[var(--surface-note)] border-2 border-ink shadow-sketch space-y-3.5 text-base leading-relaxed animate-fadeIn"
      >
        {/* Header Action Bar */}
        <div className="flex items-center justify-between pb-2 border-b border-ink/20 flex-wrap gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            {payload.isLiveAi ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border border-accentTeal/40 bg-accentTeal/10 text-accentTeal">
                <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                <span>AI Tutor Answer</span>
              </span>
            ) : (
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border bg-paper text-dim border-ink/30">
                Offline Syllabus Grounded
              </span>
            )}
            {payload.appliedFormat && (
              <>
                {payload.appliedFormat.depth !== 'auto' && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-paper border border-ink/20 text-dim capitalize">
                    {payload.appliedFormat.depth}
                  </span>
                )}
                {payload.appliedFormat.style !== 'auto' && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-paper border border-ink/20 text-dim capitalize">
                    {payload.appliedFormat.style}
                  </span>
                )}
                {payload.appliedFormat.language !== 'auto' && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-paper border border-ink/20 text-dim capitalize">
                    {payload.appliedFormat.language}
                  </span>
                )}
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Copy as Markdown Button */}
            <button
              type="button"
              onClick={() => copySolutionToClipboard(payload)}
              className="btn text-xs px-2.5 py-1 bg-paper hover:bg-gold/20 flex items-center gap-1"
              title="Copy complete solution as Markdown"
            >
              {copiedId === payload.answer ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accentTeal" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-ink" />
                  <span>Copy as Markdown</span>
                </>
              )}
            </button>

            {/* Save to My Notes Button */}
            {onSaveNote && (
              <button
                type="button"
                onClick={() => saveSolutionToNotes(payload)}
                className="btn text-xs px-2.5 py-1 bg-paper hover:bg-gold/20 flex items-center gap-1"
                title="Save answer to personal unit study notes"
              >
                {savedNoteId === payload.answer ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-accentTeal" />
                    <span>Saved!</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5 text-ink" />
                    <span>Save to My Notes</span>
                  </>
                )}
              </button>
            )}

            {/* Retry Button on Error/Fallback */}
            {msg.error && (
              <button
                type="button"
                onClick={() => askTutor(userMsg.content, userMsg.image)}
                className="btn text-xs px-2.5 py-1 bg-paper hover:bg-gold/20 flex items-center gap-1 text-accentRed min-h-[36px]"
                title="Retry sending question to AI"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            )}
          </div>
        </div>

        {/* Adaptive Solution Body (No forced rigid labels) */}
        <div className="text-sm sm:text-[15px] text-ink leading-relaxed font-sans bg-paper/70 p-3.5 sm:p-4 rounded-lg border border-ink/20 shadow-sm overflow-x-auto ai-tutor-prose">
          <TutorRichContent content={payload.answer} />
        </div>

        {/* Key Formulas */}
        {payload.formulaHighlight && payload.formulaHighlight.length > 0 && (
          <div>
            <strong className="text-accentRed uppercase tracking-wider block text-xs mb-1 font-mono font-bold">
              Key Formulas &amp; Moves to Write on Paper:
            </strong>
            <ul className="keys space-y-1 text-sm sm:text-[15px] font-mono ai-tutor-prose">
              {payload.formulaHighlight.map((f, i) => (
                <li key={i}>
                  <KatexText htmlOrText={f} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Step-by-Step Rubric */}
        {payload.markingSchemeSteps && payload.markingSchemeSteps.length > 0 && (
          <div>
            <strong className="text-ink uppercase tracking-wider block text-xs mb-1 font-mono font-bold">
              Step-by-Step Full-Marks Rubric:
            </strong>
            <ol className="list-decimal pl-5 space-y-1 text-dim text-sm sm:text-[15px] font-sans ai-tutor-prose">
              {payload.markingSchemeSteps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>
        )}

        {/* Examiner Trap Warning */}
        {payload.trapWarning && (
          <div className="p-3 rounded bg-[var(--surface-warn)] border border-accentRed text-ink space-y-1">
            <div className="flex items-center gap-1.5 text-accentRed font-bold font-mono text-xs">
              <AlertTriangle className="w-4 h-4" />
              <span>EXAMINER TRAP ALERT:</span>
            </div>
            <p className="text-sm sm:text-[15px] font-sans ai-tutor-prose">{payload.trapWarning}</p>
          </div>
        )}

        {/* 2D Atlas Diagrams: hidden by default; shown only when the user specifically asks for a diagram */}
        {requestedDiagrams.length > 0 ? (
          <div className="pt-3 border-t border-dashed border-ink/20 space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-accentTeal" />
                <span className="font-hand text-base font-bold text-ink">
                  Requested diagram{requestedDiagrams.length > 1 ? `s (${requestedDiagrams.length})` : ''}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {onOpenNotes && (
                  <button
                    type="button"
                    onClick={onOpenNotes}
                    className="btn text-xs px-2 py-0.5 bg-paper hover:bg-gold/20 flex items-center gap-1"
                  >
                    <BookOpen className="w-3 h-3 text-ink" />
                    <span>Open in Notes</span>
                  </button>
                )}
                {onOpenQuiz && (
                  <button
                    type="button"
                    onClick={onOpenQuiz}
                    className="btn text-xs px-2 py-0.5 bg-paper hover:bg-gold/20 flex items-center gap-1"
                  >
                    <Brain className="w-3 h-3 text-ink" />
                    <span>Quiz this unit</span>
                  </button>
                )}
              </div>
            </div>

            <div className={`grid gap-2 ${requestedDiagrams.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 max-w-md'}`}>
              {requestedDiagrams.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDiagramModal(d)}
                  className="group text-left p-1.5 rounded-lg border border-ink/20 bg-paper hover:border-ink hover:shadow-sm transition flex flex-col justify-between"
                >
                  <div className="aspect-[5/3] w-full rounded bg-paper2 overflow-hidden pointer-events-none border border-ink/10">
                    <Atlas2DThumbnailCanvas diagram={d} />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] font-sans font-medium text-ink w-full">
                    <span className="truncate">{d.topicTitle}</span>
                    <Maximize2 className="w-3 h-3 text-dim group-hover:text-ink shrink-0 ml-1" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          (onOpenNotes || onOpenQuiz) && (
            <div className="pt-3 border-t border-dashed border-ink/20 flex items-center gap-2 flex-wrap">
              {onOpenNotes && (
                <button
                  type="button"
                  onClick={onOpenNotes}
                  className="btn text-xs px-2.5 py-1 bg-paper hover:bg-gold/20 flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5 text-ink" />
                  <span>Open in Notes</span>
                </button>
              )}
              {onOpenQuiz && (
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="btn text-xs px-2.5 py-1 bg-paper hover:bg-gold/20 flex items-center gap-1"
                >
                  <Brain className="w-3.5 h-3.5 text-ink" />
                  <span>Quiz this unit</span>
                </button>
              )}
            </div>
          )
        )}

        {/* Follow-up Prompts */}
        <div className="pt-2 border-t border-dashed border-ink/20 flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-mono text-dim">Follow-up:</span>
          {[
            'Explain in simple English',
            'Give me a quick comparison table',
            'Make it shorter without bullet points',
          ].map((fu, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setQuestion(fu);
                askTutor(fu);
              }}
              className="text-xs px-2.5 py-1 rounded bg-paper hover:bg-ink hover:text-paper border border-ink/30 transition font-sans"
            >
              {fu}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="box space-y-4 max-w-full">
      {/* Hidden File & Camera Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileUpload}
      />
      <input
        ref={nativeCameraInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Main Solver Card */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-paper border-2 border-ink shadow-sketch space-y-3">
        {/* Header Section */}
        <div className="border-b border-dashed border-ink/20 pb-2.5 space-y-1.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 min-w-0">
              <GraduationCap className="w-5 h-5 text-accentRed shrink-0" />
              <h3 className="font-hand text-xl sm:text-2xl font-bold text-accentRed tracking-wide">
                AI Doubt Solver &amp; Tutor
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowPrefs((prev) => !prev)}
                aria-expanded={showPrefs}
                title="Customize language, explanation depth, and formatting defaults"
                className={`text-xs px-2.5 py-1.5 min-h-[36px] rounded font-mono font-bold border transition shrink-0 flex items-center gap-1.5 ${
                  showPrefs || hasCustomTutorPreferences(preferences)
                    ? 'border-accentTeal bg-accentTeal/10 text-accentTeal'
                    : 'border-ink/30 bg-paper2 hover:bg-gold/20 text-dim hover:text-ink'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Style</span>
                {hasCustomTutorPreferences(preferences) && (
                  <span className="w-1.5 h-1.5 rounded-full bg-accentTeal inline-block" aria-hidden="true" />
                )}
              </button>
              {currentMessages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setThreads((prev) => ({ ...prev, [unitKey]: [] }));
                    setApiError(null);
                  }}
                  title="Clear this unit's chat history"
                  className="text-xs px-2.5 py-1.5 min-h-[36px] rounded font-mono font-bold border border-ink/30 bg-paper2 hover:bg-gold/20 text-dim hover:text-ink shrink-0 flex items-center gap-1 transition"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
          <p className="text-sm text-dim font-sans">
            Adaptive AI Tutor · Responds in Your Requested Format, Depth, Language &amp; Visuals
          </p>
        </div>

        {/* Collapsible User Learning Preferences */}
        {showPrefs && (
          <div className="p-3 rounded-lg bg-paper2/70 border border-ink/25 space-y-2.5 animate-fadeIn">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-mono font-bold text-ink uppercase tracking-wider">
                Learning &amp; Format Preferences
              </span>
              {hasCustomTutorPreferences(preferences) && (
                <button
                  type="button"
                  onClick={() => setPreferences(DEFAULT_TUTOR_PREFERENCES)}
                  className="text-xs font-mono font-bold text-accentRed hover:underline"
                >
                  Reset to Auto
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <label className="space-y-1 text-xs font-sans block">
                <span className="font-mono text-dim block">Language</span>
                <select
                  aria-label="Preferred language"
                  value={preferences.language}
                  onChange={(e) =>
                    setPreferences((p) => ({ ...p, language: e.target.value as TutorLanguage }))
                  }
                  className="w-full px-2.5 py-1.5 rounded bg-paper border border-ink/30 text-xs font-sans text-ink"
                >
                  <option value="auto">Auto (Match Question)</option>
                  <option value="english">English</option>
                  <option value="hindi">Hindi (हिन्दी)</option>
                  <option value="hinglish">Hinglish</option>
                </select>
              </label>

              <label className="space-y-1 text-xs font-sans block">
                <span className="font-mono text-dim block">Explanation Depth</span>
                <select
                  aria-label="Explanation depth"
                  value={preferences.depth}
                  onChange={(e) =>
                    setPreferences((p) => ({ ...p, depth: e.target.value as TutorDepth }))
                  }
                  className="w-full px-2.5 py-1.5 rounded bg-paper border border-ink/30 text-xs font-sans text-ink"
                >
                  <option value="auto">Auto (Smart Fit)</option>
                  <option value="quick">Quick Answer</option>
                  <option value="simple">Simple (Beginner)</option>
                  <option value="detailed">Detailed Explanation</option>
                  <option value="advanced">Advanced Technical</option>
                  <option value="exam">Exam Preparation</option>
                </select>
              </label>

              <label className="space-y-1 text-xs font-sans block">
                <span className="font-mono text-dim block">Response Format</span>
                <select
                  aria-label="Response format"
                  value={preferences.style}
                  onChange={(e) =>
                    setPreferences((p) => ({ ...p, style: e.target.value as TutorFormatStyle }))
                  }
                  className="w-full px-2.5 py-1.5 rounded bg-paper border border-ink/30 text-xs font-sans text-ink"
                >
                  <option value="auto">Auto (Best Fit)</option>
                  <option value="paragraphs">Paragraphs Only</option>
                  <option value="bullets">Bullet Points</option>
                  <option value="table">Comparison Table</option>
                  <option value="formulas">Formulas Only</option>
                  <option value="notes">Structured Notes</option>
                </select>
              </label>

              <label className="space-y-1 text-xs font-sans block">
                <span className="font-mono text-dim block">Visuals &amp; Diagrams</span>
                <select
                  aria-label="Visuals preference"
                  value={preferences.visuals}
                  onChange={(e) =>
                    setPreferences((p) => ({ ...p, visuals: e.target.value as TutorVisualMode }))
                  }
                  className="w-full px-2.5 py-1.5 rounded bg-paper border border-ink/30 text-xs font-sans text-ink"
                >
                  <option value="auto">Only When Requested</option>
                  <option value="with_visuals">Include When Helpful</option>
                  <option value="text_only">Text Only (No Diagrams)</option>
                </select>
              </label>
            </div>

            <p className="text-[11px] font-sans text-dim">
              Explicit instructions in your question (e.g. &ldquo;no bullet points&rdquo;, &ldquo;in Hindi&rdquo;, &ldquo;only a table&rdquo;) always override saved defaults.
            </p>
          </div>
        )}

        {/* Unit Context Chip Bar with Keyboard-Accessible Change Unit Menu */}
        <div className="relative text-sm text-dim bg-paper2/80 p-2.5 rounded-lg border border-ink/20 font-sans flex items-center justify-between flex-wrap gap-2">
          <div className="flex flex-wrap items-center gap-2 min-w-0 flex-1">
            <div className="flex items-start gap-1.5 min-w-0 flex-1">
              <BookOpen className="w-4 h-4 text-accentTeal shrink-0 mt-0.5" />
              <span className="text-sm text-ink whitespace-normal break-words leading-snug">
                Context: <strong>{subject.name || subject.co}</strong> ({subject.code}) ·{' '}
                {(subject.id === 'beee' || subject.id === 'phy') && unitIndex === 5
                  ? 'Practical Lab'
                  : subject.id === 'pps'
                  ? `Lab Set ${unitIndex + 1}`
                  : `Unit ${unitIndex + 1}`}
                : <strong>{unit.t}</strong>
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold border border-accentTeal/40 bg-accentTeal/10 text-accentTeal shrink-0">
              {getSubjectSectionProfile(subject.id).tutorBadge}
            </span>
          </div>

          {/* Change Unit Dropdown Button */}
          {onSelectUnit && (
            <div className="relative shrink-0" ref={unitMenuRef}>
              <button
                type="button"
                onClick={() => setUnitMenuOpen((prev) => !prev)}
                aria-expanded={unitMenuOpen}
                aria-haspopup="true"
                aria-label="Change syllabus unit"
                className="text-xs px-2.5 py-1.5 min-h-[36px] rounded font-mono font-bold bg-paper border border-ink/30 text-ink hover:bg-gold/20 transition flex items-center gap-1"
              >
                <span>Change unit</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${unitMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {unitMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full mt-1.5 w-64 max-w-[calc(100vw-2rem)] bg-paper border-2 border-ink shadow-sketch rounded-lg z-30 p-1 space-y-0.5 animate-fadeIn"
                >
                  <div className="px-2 py-1 text-[11px] font-mono text-dim border-b border-ink/20 mb-1">
                    Select Unit for {subject.co}:
                  </div>
                  {subject.units.map((u, idx) => {
                    const isSelected = idx === unitIndex;
                    return (
                      <button
                        key={idx}
                        role="menuitem"
                        type="button"
                        onClick={() => {
                          onSelectUnit(idx);
                          setUnitMenuOpen(false);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 text-xs rounded font-sans transition-colors flex items-center justify-between gap-1.5 ${
                          isSelected ? 'bg-ink text-paper font-bold' : 'hover:bg-gold/20 text-ink'
                        }`}
                      >
                        <span className="truncate">
                          {(subject.id === 'beee' || subject.id === 'phy') && idx === 5
                            ? `Practical Lab: ${u.t}`
                            : subject.id === 'pps'
                            ? `Lab Set ${idx + 1}: ${u.t}`
                            : `Unit ${idx + 1}: ${u.t}`}
                        </span>
                        {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* API Error / Rate Limit Banner */}
        {apiError && (
          <div className="p-3 rounded-lg bg-[var(--surface-highlight)] border border-accentGold text-ink text-xs font-mono flex items-start justify-between gap-2 animate-fadeIn">
            <div className="flex items-start gap-2 min-w-0">
              <AlertTriangle className="w-4 h-4 text-accentGold shrink-0 mt-0.5" />
              <div className="break-words">
                <span className="font-bold">Notice:</span> {apiError}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setApiError(null)}
              className="text-dim hover:text-ink p-0.5 shrink-0"
              aria-label="Dismiss notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Attached Photo Preview */}
        {attachedImage && (
          <div className="p-2.5 rounded-lg bg-gold/10 border-[1.5px] border-ink/40 flex items-center justify-between gap-3 animate-fadeIn">
            <div className="flex items-center gap-2.5 min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={attachedImage}
                alt="Problem attachment preview"
                className="w-14 h-14 object-cover rounded border border-ink shadow-sm shrink-0 bg-paper"
              />
              <div className="min-w-0">
                <span className="text-xs font-bold text-accentRed font-mono flex items-center gap-1">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Problem Photo Attached</span>
                </span>
                <span className="text-xs sm:text-sm text-dim truncate block font-sans">
                  Ready for OCR and step-by-step mathematical working.
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAttachedImage(null)}
              className="px-2.5 py-1 text-xs font-mono font-bold text-accentRed bg-paper border border-accentRed/40 rounded hover:bg-accentRed hover:text-paper transition shrink-0 flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          </div>
        )}

        {/* Smart Syllabus Presets */}
        <div className="flex flex-wrap gap-1.5 w-full max-w-full min-w-0">
          {attachedImage
            ? [
                `Solve this handwritten problem step-by-step with full workings.`,
                `Find where I made a mistake in this calculation and correct it.`,
                `Transcribe the formula in this image and derive it.`,
                `Provide the full-marks 7-mark university answer for this question.`,
              ].map((preset, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setQuestion(preset);
                    askTutor(preset);
                  }}
                  className="text-xs sm:text-sm px-3 py-1.5 rounded-lg bg-gold/15 hover:bg-ink hover:text-paper border border-ink/40 transition text-left font-sans disabled:opacity-50 max-w-full whitespace-normal break-words min-w-0"
                >
                  {preset}
                </button>
              ))
            : [
                ...getSubjectSectionProfile(subject.id).tutorStarters,
                `Explain "${activeStep.t}" in simple words`,
                `Compare key concepts of ${unit.t} in a table`,
              ].map((preset, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setQuestion(preset);
                    askTutor(preset);
                  }}
                  className="text-xs sm:text-sm px-3 py-1.5 rounded-lg bg-paper2 hover:bg-ink hover:text-paper border border-ink/40 transition text-left font-sans disabled:opacity-50 max-w-full whitespace-normal break-words min-w-0"
                >
                  {preset}
                </button>
              ))}
        </div>

        {/* Input & Action Toolbar */}
        <div className="space-y-2">
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (!loading && (question.trim() || attachedImage)) {
                    askTutor();
                  }
                }
              }}
              rows={2}
              placeholder={
                attachedImage
                  ? `Add specific instructions (e.g. "solve step 2 only"), or click Solve...`
                  : `Ask any question, numerical, or snap a photo of paper/notebook... (Ctrl+V to paste screenshot)`
              }
              className="w-full px-3 py-2 text-sm sm:text-base bg-[var(--surface-card)] border-[1.5px] border-ink rounded-lg focus:outline-none focus:ring-1 focus:ring-ink font-sans resize-none text-ink"
            />
            {isListening && (
              <span className="absolute bottom-2 right-2 text-xs font-mono text-accentRed animate-pulse flex items-center gap-1 bg-paper px-2 py-0.5 rounded border border-accentRed/40">
                <span className="w-2 h-2 rounded-full bg-accentRed inline-block" />
                Listening...
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              {/* Live WebCam Scanner Button */}
              <button
                type="button"
                onClick={openCameraModal}
                disabled={loading}
                title="Open live camera viewfinder to snap problem photo"
                className="btn px-2.5 sm:px-3 py-1 text-xs sm:text-sm flex items-center gap-1 bg-paper hover:bg-gold/20 disabled:opacity-50"
              >
                <Camera className="w-3.5 h-3.5 text-ink" />
                <span>Camera</span>
              </button>

              {/* Native Mobile Camera Snap */}
              <button
                type="button"
                onClick={() => nativeCameraInputRef.current?.click()}
                disabled={loading}
                title="Capture directly with phone camera"
                className="btn px-2.5 sm:px-3 py-1 text-xs sm:text-sm flex items-center gap-1 bg-paper hover:bg-gold/20 disabled:opacity-50"
              >
                <Camera className="w-3.5 h-3.5 text-ink" />
                <span>Snap Photo</span>
              </button>

              {/* Upload Image */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={loading}
                title="Upload problem photo or screenshot (JPG, PNG, WebP)"
                className="btn px-2.5 sm:px-3 py-1 text-xs sm:text-sm flex items-center gap-1 bg-paper hover:bg-gold/20 disabled:opacity-50"
              >
                <Upload className="w-3.5 h-3.5 text-ink" />
                <span>Upload Image</span>
              </button>

              {/* Voice Input */}
              <button
                type="button"
                onClick={toggleSpeechRecognition}
                disabled={loading}
                title="Speak your doubt via microphone"
                className={`px-2.5 sm:px-3 py-1 text-xs sm:text-sm flex items-center gap-1 disabled:opacity-50 ${
                  isListening ? 'btn red' : 'btn hover:bg-gold/20'
                }`}
              >
                {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-ink" />}
                <span>{isListening ? 'Stop' : 'Voice'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-dim hidden md:inline">
                Enter to send, Shift+Enter for new line
              </span>

              {loading ? (
                <button
                  type="button"
                  onClick={stopGeneration}
                  className="btn red px-4 py-1.5 text-sm font-bold shadow-sm flex items-center gap-1.5 transition"
                  title="Stop generating response (Esc)"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => askTutor()}
                  disabled={!question.trim() && !attachedImage}
                  className="btn red text-sm px-4 py-1.5 font-bold shadow-sm disabled:opacity-50 flex items-center gap-1.5"
                >
                  {attachedImage ? (
                    <>
                      <Camera className="w-4 h-4" />
                      <span>Solve Photo Problem</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Ask Tutor</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Camera Live Viewfinder Modal */}
      {showCameraModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-ink/75 animate-fadeIn">
          <div className="bg-paper max-w-lg w-full rounded-xl border-2 border-ink shadow-sketchy p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-ink/30 pb-2">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-ink" />
                <h4 className="font-hand text-xl font-bold text-ink">Capture Problem with Camera</h4>
              </div>
              <button type="button" onClick={closeCameraModal} className="btn text-xs px-2 py-0.5">
                Close
              </button>
            </div>

            {cameraError ? (
              <div className="p-3 bg-[var(--surface-warn)] rounded border border-accentRed text-xs space-y-2">
                <p className="text-accentRed font-bold">{cameraError}</p>
                <div className="flex gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      closeCameraModal();
                      nativeCameraInputRef.current?.click();
                    }}
                    className="btn gold text-xs"
                  >
                    Use Native Mobile Camera
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeCameraModal();
                      fileInputRef.current?.click();
                    }}
                    className="btn text-xs"
                  >
                    Upload from Gallery
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="relative rounded-lg overflow-hidden border-2 border-ink bg-black aspect-video flex items-center justify-center">
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                  <div className="absolute inset-4 border-2 border-dashed border-white/60 pointer-events-none rounded flex items-center justify-center">
                    <span className="bg-black/60 text-white text-xs font-mono px-2 py-1 rounded">
                      Align equation / problem inside frame
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={toggleCameraFacing}
                    className="btn text-xs px-2.5 py-1 flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Switch Camera</span>
                  </button>
                  <button
                    type="button"
                    onClick={capturePhoto}
                    className="btn red text-sm font-hand font-bold px-5 py-2 shadow-sm flex items-center gap-1.5"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Snap Photo &amp; Attach</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Live 2D Atlas Diagram Preview Modal */}
      {diagramModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-ink/75 animate-fadeIn"
          onClick={() => setDiagramModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-paper max-w-4xl w-full rounded-xl border-2 border-ink shadow-sketchy p-4 space-y-3 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-ink/30 pb-2">
              <div className="flex items-center gap-2 min-w-0">
                <BookOpen className="w-4 h-4 text-accentTeal shrink-0" />
                <h4 className="font-hand text-lg font-bold text-ink truncate">
                  {diagramModal.topicTitle}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setDiagramModal(null)}
                className="btn text-xs px-2 py-0.5 shrink-0"
              >
                Close (Esc)
              </button>
            </div>
            <Atlas2DCanvas diagram={diagramModal} />
          </div>
        </div>
      )}

      {/* Chat Messages Region with aria-live="polite" */}
      <div
        aria-live="polite"
        className="space-y-4"
      >
        {/* Loading Skeleton Pulse when asking tutor without any conversation started yet */}
        {loading && conversations.length === 0 && (
          <div
            aria-busy="true"
            className="p-4 rounded-xl bg-paper2/60 border-2 border-dashed border-ink/30 animate-pulse space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accentRed animate-ping" />
                <span className="font-mono text-xs text-ink font-bold">
                  AI Tutor is analyzing Unit {unitIndex + 1} syllabus &amp; formulating solution...
                </span>
              </div>
              <button
                type="button"
                onClick={stopGeneration}
                className="text-xs font-mono font-bold text-accentRed underline p-1"
              >
                Stop
              </button>
            </div>
            <div className="h-4 bg-ink/10 rounded w-3/4" />
            <div className="h-4 bg-ink/10 rounded w-5/6" />
            <div className="h-16 bg-ink/5 rounded w-full" />
            <div className="h-4 bg-ink/10 rounded w-2/3" />
          </div>
        )}

        {/* LATEST CONVERSATION: ALWAYS DISPLAYED AT THE TOP */}
        {latestConversation && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-accentRed uppercase tracking-wider pb-1 border-b border-dashed border-ink/20">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accentRed" />
                Latest Conversation
              </span>
              <span className="text-dim">{latestConversation.user.timestamp}</span>
            </div>

            {renderUserMessage(latestConversation.user)}

            {latestConversation.assistant ? (
              renderAssistantCard(latestConversation.assistant, latestConversation.user)
            ) : loading ? (
              <div
                aria-busy="true"
                className="p-4 rounded-xl bg-paper2/60 border-2 border-dashed border-ink/30 animate-pulse space-y-3.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-accentRed animate-ping" />
                    <span className="font-mono text-xs text-ink font-bold">
                      AI Tutor is formulating solution...
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={stopGeneration}
                    className="text-xs font-mono font-bold text-accentRed underline p-1"
                  >
                    Stop
                  </button>
                </div>
                <div className="h-4 bg-ink/10 rounded w-3/4" />
                <div className="h-4 bg-ink/10 rounded w-5/6" />
                <div className="h-16 bg-ink/5 rounded w-full" />
                <div className="h-4 bg-ink/10 rounded w-2/3" />
              </div>
            ) : null}
          </div>
        )}

        {/* PREVIOUS CHATS HISTORY SECTION */}
        {previousConversations.length > 0 && (
          <div className="pt-3 border-t-2 border-dashed border-ink/30 space-y-3">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-paper border border-ink/30 shadow-sketch">
              <div className="flex items-center gap-2 min-w-0">
                <History className="w-4 h-4 text-accentRed shrink-0" />
                <span className="font-hand text-lg font-bold text-ink truncate">
                  Previous Chats in this Unit ({previousConversations.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowHistory((h) => !h)}
                className="btn text-xs px-3 py-1 font-mono font-bold shrink-0"
              >
                {showHistory ? '▲ Hide History' : '▼ View History'}
              </button>
            </div>

            {showHistory && (
              <div className="space-y-4 animate-fadeIn">
                {previousConversations.map((conv) => (
                  <div
                    key={conv.id}
                    className="space-y-3 p-3.5 rounded-xl bg-paper2/60 border border-ink/30 shadow-sm"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-dim pb-1 border-b border-ink/15">
                      <span>Previous Question</span>
                      <span>{conv.user.timestamp}</span>
                    </div>
                    {renderUserMessage(conv.user)}
                    {conv.assistant && renderAssistantCard(conv.assistant, conv.user)}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};
