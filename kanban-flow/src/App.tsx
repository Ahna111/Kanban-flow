/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KanbanBoard } from './components/KanbanBoard';

export default function App() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased selection:bg-primary/10">
      <div className="fixed inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
      <KanbanBoard />
    </div>
  );
}
