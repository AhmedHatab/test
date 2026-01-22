import Navbar from '@/components/Navbar';
import InstructorDashboard from '@/components/InstructorDashboard';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow p-4 md:p-8">
        <InstructorDashboard />
      </main>
    </div>
  );
}