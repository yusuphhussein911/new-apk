import { Calculator } from '@/components/calculator';

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <h1 className="sr-only">Arithmetic calculator</h1>
      <Calculator />
    </main>
  );
}
