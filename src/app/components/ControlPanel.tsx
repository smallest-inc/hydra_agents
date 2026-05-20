"use client";

import { AGENT_PRESETS, findPreset } from "@/app/agents/presets";

const VOICES = [
  { value: "leda", label: "Leda" },
  { value: "aoede", label: "Aoede" },
  { value: "autonoe", label: "Autonoe" },
  { value: "charon", label: "Charon" },
  { value: "fenrir", label: "Fenrir" },
  { value: "zephyr", label: "Zephyr" },
];

export interface ControlPanelProps {
  agentId: string;
  voice: string;
  instructions: string;
  generateInitialResponse: boolean;
  apiKey: string;
  wsUrl: string;
  onChangeVoice: (v: string) => void;
  onChangeInstructions: (v: string) => void;
  onToggleInitialResponse: (v: boolean) => void;
  onChangeApiKey: (v: string) => void;
  onChangeWsUrl: (v: string) => void;
  onResetPreset: () => void;
}

export default function ControlPanel(props: ControlPanelProps) {
  const preset = findPreset(props.agentId);
  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="px-4 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-brand-400" />
        <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-ink-300">
          Configuration
        </span>
      </div>
      <div className="flex-1 overflow-y-auto scroll p-4 space-y-4">
        <section>
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="label">selected agent</span>
            <button
              className="text-[10px] font-mono text-ink-400 hover:text-ink-100"
              onClick={props.onResetPreset}
            >
              reset to preset
            </button>
          </div>
          <div className="rounded-xl border border-white/10 bg-ink-900/60 px-3 py-2.5 flex items-center gap-3">
            <span className="text-xl">{preset.emoji}</span>
            <div className="min-w-0">
              <div className="text-sm text-ink-100">{preset.name}</div>
              <div className="text-[11px] text-ink-400 leading-snug">
                {preset.tagline}
              </div>
            </div>
          </div>
        </section>

        <section>
          <label className="label" htmlFor="ws-url">
            websocket url
          </label>
          <input
            id="ws-url"
            className="input font-mono text-[12px]"
            value={props.wsUrl}
            onChange={(e) => props.onChangeWsUrl(e.target.value)}
            spellCheck={false}
            placeholder="wss://api.dev.smallest.ai/waves/v1/s2s?model=hydra"
          />
        </section>

        <section>
          <label className="label" htmlFor="api-key">
            smallest api key
          </label>
          <input
            id="api-key"
            className="input font-mono text-[12px]"
            type="password"
            value={props.apiKey}
            onChange={(e) => props.onChangeApiKey(e.target.value)}
            placeholder="sk-…"
            autoComplete="off"
          />
          <p className="mt-1.5 text-[11px] text-ink-400 leading-snug">
            Stays in your browser — appended as <code className="text-ink-200">?api_key=</code>{" "}
            on connect.
          </p>
        </section>

        <section>
          <label className="label" htmlFor="voice">
            voice
          </label>
          <select
            id="voice"
            className="select"
            value={props.voice}
            onChange={(e) => props.onChangeVoice(e.target.value)}
          >
            {VOICES.map((v) => (
              <option key={v.value} value={v.value}>
                {v.label}
              </option>
            ))}
          </select>
        </section>

        <section>
          <label className="label" htmlFor="instructions">
            instructions / persona
          </label>
          <textarea
            id="instructions"
            className="textarea text-[12px] leading-relaxed"
            rows={8}
            value={props.instructions}
            onChange={(e) => props.onChangeInstructions(e.target.value)}
          />
        </section>

        <section>
          <label className="flex items-center gap-2 text-sm cursor-pointer text-ink-200">
            <input
              type="checkbox"
              className="accent-brand-400"
              checked={props.generateInitialResponse}
              onChange={(e) => props.onToggleInitialResponse(e.target.checked)}
            />
            agent speaks first
            <span className="text-[11px] text-ink-400">
              (LLM-generated greeting on connect)
            </span>
          </label>
        </section>

        {preset.tools.length > 0 && (
          <section>
            <span className="label">tools</span>
            <div className="rounded-xl border border-white/10 bg-ink-900/60 px-3 py-2.5">
              <div className="text-[11px] text-ink-300 mb-1.5">
                {preset.tools.length} client-side tool
                {preset.tools.length === 1 ? "" : "s"} attached.
              </div>
              <div className="flex flex-wrap gap-1.5">
                {preset.tools.map((t) => (
                  <span key={t.name} className="chip">
                    {t.name}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-ink-400 leading-snug">
                Tools are executed locally — the demo replies with{" "}
                <code className="text-ink-200">function_call_output</code> on
                the same WebSocket.
              </p>
            </div>
          </section>
        )}

        <section>
          <span className="label">presets</span>
          <div className="grid grid-cols-2 gap-1.5">
            {AGENT_PRESETS.map((p) => (
              <span key={p.id} className="chip">
                {p.emoji} {p.name}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
