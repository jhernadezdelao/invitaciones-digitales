
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import OrganizerDashboard from './pages/OrganizerDashboard';
import InvitationEditor from './pages/InvitationEditor';
import RsvpManager from './pages/RsvpManager';
import InvitationView from './pages/InvitationView';

const App: React.FC = () => {
    return (
        <div className="min-h-screen bg-[#F8F7F4]">
            <Routes>
                <Route path="/" element={<OrganizerDashboard />} />
                <Route path="/edit/:id" element={<InvitationEditor />} />
                <Route path="/rsvp/:id" element={<RsvpManager />} />
                <Route path="/invite/:id" element={<InvitationView />} />
                <Route path="*" element={<OrganizerDashboard />} /> {/* Fallback route */}
            </Routes>
        </div>
    );
};

export default App;
