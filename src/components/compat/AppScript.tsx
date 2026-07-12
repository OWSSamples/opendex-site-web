import type { ScriptHTMLAttributes } from "react";

type AppScriptProps = ScriptHTMLAttributes<HTMLScriptElement> & {
  strategy?: "afterInteractive" | "beforeInteractive" | "lazyOnload" | "worker";
};

export function AppScript({ strategy: _strategy, ...props }: AppScriptProps) {
  return <script {...props} />;
}

export default AppScript;
