"use client";
import { GenericTextProcessorTool } from './GenericTextProcessorTool';
import { callAiTool } from '@/lib/tools/aiToolApi';

export function ChatGPTTurnitinCheckerTool() {
  return (
    <>
    <p className="mb-4 text-sm text-slate-700">
      This tool sends your text to our server for an AI-assisted writing review. It does not submit
      text to Turnitin, check against Turnitin&apos;s source database, or return an official score.
    </p>
    <GenericTextProcessorTool
      toolType="detector"
      processText={(text) => callAiTool('turnitin_checker', text)}
      inputLabel="Text to Check"
      outputLabel="AI-Assisted Writing Review"
      inputPlaceholder="Paste text to review..."
      outputPlaceholder="Your writing review will appear here."
      processButtonLabel="Review Writing"
    />
    </>
  );
}
