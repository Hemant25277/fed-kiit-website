import { Metadata } from 'next';
import FluidGlassWrapper from '@/components/FluidGlassWrapper';
import GridScanWrapper from '@/components/GridScanWrapper';

export const metadata: Metadata = {
  title: 'Showcase | FED KIIT',
  description: 'Explore the FED KIIT startup ecosystem and events showcase.',
};

export default function ShowcasePage() {
  return (
    <main className="w-screen h-screen overflow-hidden bg-[#050816] relative">
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <GridScanWrapper
          sensitivity={0.55}
          lineThickness={1}
          linesColor="#FF8A4C"
          gridScale={0.1}
          scanColor="#3B82F6"
          scanOpacity={0.4}
          enablePost={true}
          bloomIntensity={0.6}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
        />
      </div>
      <div className="relative z-10 w-full h-full pointer-events-none">
        <div className="pointer-events-auto w-full h-full">
          <FluidGlassWrapper mode="bar" />
        </div>
      </div>
    </main>
  );
}
