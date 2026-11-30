/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { GuidanceScreen } from './components/GuidanceScreen';
import { HomeScreen } from './components/HomeScreen';
import { MyActionsScreen } from './components/MyActionsScreen';
import { TopNav } from './components/TopNav';
import { UnderstandingScreen } from './components/UnderstandingScreen';
import { UploadScreen } from './components/UploadScreen';
import { INITIAL_SAMPLE_TASKS, SAMPLE_DOCUMENTS } from './data/sampleDocuments';
import { UI_TRANSLATIONS } from './data/translations';
import {
  documentAnalysisService,
  requestGeminiDocumentAnalysis,
} from './services/documentAnalysisService';
import {
  ActionStep,
  ActiveDocumentState,
  CitizenTask,
  ScreenId,
  SupportedLanguage,
  UploadedPdfDocument,
} from './types/document';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [activeDocument, setActiveDocument] = useState<ActiveDocumentState>({
    kind: 'sample',
    sample: SAMPLE_DOCUMENTS[0],
  });
  const [isExtracting, setIsExtracting] = useState(false);
  const [tasks, setTasks] = useState<CitizenTask[]>(INITIAL_SAMPLE_TASKS);
  const activeAnalysisRequestRef = useRef<number>(0);

  const navigateTo = (screen: ScreenId) => {
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const runGeminiAnalysisForPdf = async (
    pdf: UploadedPdfDocument,
    targetLanguage: SupportedLanguage
  ) => {
    if (pdf.extractionStatus !== 'extracted' || !pdf.extractedText.trim()) {
      return;
    }

    const requestToken = ++activeAnalysisRequestRef.current;

    setActiveDocument((prev) => {
      if (prev.kind !== 'uploaded-pdf' || prev.pdf.id !== pdf.id) return prev;
      return {
        kind: 'uploaded-pdf',
        pdf: {
          ...prev.pdf,
          aiStatus: 'analyzing',
          aiError: undefined,
        },
      };
    });

    try {
      const analysis = await requestGeminiDocumentAnalysis(
        pdf.extractedText,
        targetLanguage
      );
      if (activeAnalysisRequestRef.current !== requestToken) return;

      setActiveDocument((prev) => {
        if (prev.kind !== 'uploaded-pdf' || prev.pdf.id !== pdf.id) return prev;
        return {
          kind: 'uploaded-pdf',
          pdf: {
            ...prev.pdf,
            aiStatus: 'succeeded',
            aiError: undefined,
            aiAnalysisByLang: {
              ...prev.pdf.aiAnalysisByLang,
              [targetLanguage]: analysis,
            },
          },
        };
      });
    } catch (error) {
      if (activeAnalysisRequestRef.current !== requestToken) return;
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'AI document analysis failed. Please try again.';

      setActiveDocument((prev) => {
        if (prev.kind !== 'uploaded-pdf' || prev.pdf.id !== pdf.id) return prev;
        return {
          kind: 'uploaded-pdf',
          pdf: {
            ...prev.pdf,
            aiStatus: 'error',
            aiError: errorMessage,
          },
        };
      });
    }
  };

  const handleLanguageChange = (newLang: SupportedLanguage) => {
    setLanguage(newLang);
    if (
      activeDocument.kind === 'uploaded-pdf' &&
      activeDocument.pdf.extractionStatus === 'extracted' &&
      !activeDocument.pdf.aiAnalysisByLang[newLang]
    ) {
      void runGeminiAnalysisForPdf(activeDocument.pdf, newLang);
    }
  };

  const handleSelectSample = async (sampleId: string) => {
    activeAnalysisRequestRef.current += 1;
    const response = await documentAnalysisService.analyze({
      sourceType: 'sample',
      sampleId,
      language,
    });
    setActiveDocument(response.activeDocument);
    navigateTo('understanding');
  };

  const handleExtractPdf = async (file: File) => {
    setIsExtracting(true);
    try {
      const response = await documentAnalysisService.analyze({
        sourceType: 'uploaded-pdf',
        file,
        language,
      });
      setActiveDocument(response.activeDocument);
      navigateTo('understanding');

      if (
        response.activeDocument.kind === 'uploaded-pdf' &&
        response.activeDocument.pdf.extractionStatus === 'extracted'
      ) {
        void runGeminiAnalysisForPdf(response.activeDocument.pdf, language);
      }
    } finally {
      setIsExtracting(false);
    }
  };

  const handleRetryAiAnalysis = () => {
    if (
      activeDocument.kind === 'uploaded-pdf' &&
      activeDocument.pdf.extractionStatus === 'extracted'
    ) {
      void runGeminiAnalysisForPdf(activeDocument.pdf, language);
    }
  };

  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' }
          : task
      )
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const handleAddActionStep = (
    step: ActionStep,
    documentId: string,
    documentTitle: string
  ) => {
    const generatedId = `step-${documentId}-${step.id}`;
    setTasks((prev) => {
      if (prev.some((item) => item.id === generatedId)) {
        return prev;
      }
      const newTask: CitizenTask = {
        id: generatedId,
        documentId,
        documentTitle,
        title: step.title,
        notes: step.description,
        deadlineText: step.deadlineText,
        deadlineSupportedByDoc: step.deadlineSupportedByDoc,
        status: 'pending',
        priority: step.priority,
        verification: step.verification,
      };
      return [newTask, ...prev];
    });
  };

  const handleAddCustomTask = (title: string, notes: string) => {
    const customTask: CitizenTask = {
      id: `custom-${Date.now()}`,
      documentId: 'personal-reminder',
      documentTitle: 'Personal Citizen Note',
      title,
      notes,
      deadlineSupportedByDoc: false,
      status: 'pending',
      priority: 'important',
      verification: 'not_verified',
    };
    setTasks((prev) => [customTask, ...prev]);
  };

  const handleResetSampleTasks = () => {
    setTasks(INITIAL_SAMPLE_TASKS);
  };

  const pendingCount = tasks.filter((item) => item.status === 'pending').length;
  const t = UI_TRANSLATIONS[language];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <TopNav
        activeScreen={activeScreen}
        onNavigate={navigateTo}
        language={language}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-24 md:pb-12">
        {activeScreen === 'home' && (
          <HomeScreen
            language={language}
            onLanguageChange={handleLanguageChange}
            onNavigate={navigateTo}
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onOpenSampleQuickly={handleSelectSample}
          />
        )}

        {activeScreen === 'upload' && (
          <UploadScreen
            language={language}
            isExtracting={isExtracting}
            onSelectSample={handleSelectSample}
            onExtractPdf={handleExtractPdf}
          />
        )}

        {activeScreen === 'understanding' && (
          <UnderstandingScreen
            activeDocument={activeDocument}
            language={language}
            onLanguageChange={handleLanguageChange}
            onSelectSample={handleSelectSample}
            onRetryAiAnalysis={handleRetryAiAnalysis}
            onNavigate={navigateTo}
          />
        )}

        {activeScreen === 'guidance' && (
          <GuidanceScreen
            activeDocument={activeDocument}
            language={language}
            onLanguageChange={handleLanguageChange}
            tasks={tasks}
            onAddActionStep={handleAddActionStep}
            onRetryAiAnalysis={handleRetryAiAnalysis}
            onNavigate={navigateTo}
          />
        )}

        {activeScreen === 'actions' && (
          <MyActionsScreen
            language={language}
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onAddCustomTask={handleAddCustomTask}
            onResetSampleTasks={handleResetSampleTasks}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-[var(--color-border-hairline)] bg-white">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--color-ink-muted)]">
          <p>
            <strong className="text-[var(--color-ink)]">PAPER2PATH AI</strong> · {t.tagline}
          </p>
          <p>In-browser PDF extraction & server-side Gemini AI · No documents are stored</p>
        </div>
      </footer>

      <BottomNav
        activeScreen={activeScreen}
        onNavigate={navigateTo}
        language={language}
        pendingCount={pendingCount}
      />
    </div>
  );
}
