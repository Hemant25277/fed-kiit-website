"use client";
import dynamic from 'next/dynamic';

const FluidGlass = dynamic(() => import('./FluidGlass'), { ssr: false });

export default function FluidGlassWrapper({ mode = 'lens' }: { mode?: string }) {
  return <FluidGlass mode={mode} />;
}
