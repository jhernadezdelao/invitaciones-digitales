
import React, { useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useInvitationData } from '../hooks/useInvitationData';
import { Guest, RsvpStatus } from '../types';
import { CheckCircleIcon, XCircleIcon, QuestionMarkCircleIcon } from '../components/Icons';

const RsvpStatusBadge: React.FC<{ status: RsvpStatus }> = ({ status }) => {
    switch (status) {
        case RsvpStatus.Confirmed:
            return <span className="flex items-center text-green-700"><CheckCircleIcon className="w-5 h-5 mr-2" /> {status}</span>;
        case RsvpStatus.Declined:
            return <span className="flex items-center text-red-700"><XCircleIcon className="w-5 h-5 mr-2" /> {status}</span>;
        case RsvpStatus.Pending:
        default:
            return <span className="flex items-center text-gray-500"><QuestionMarkCircleIcon className="w-5 h-5 mr-2" /> {status}</span>;
    }
};

const RsvpManager: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { getInvitationById, getGuestsByInvitationId } = useInvitationData();

    const invitation = useMemo(() => id ? getInvitationById(id) : undefined, [id, getInvitationById]);
    const guests = useMemo(() => id ? getGuestsByInvitationId(id) : [], [id, getGuestsByInvitationId]);

    if (!id) return <Navigate to="/" />;
    if (!invitation) return <div className="text-center p-10">Invitación no encontrada.</div>;

    const confirmedGuests = guests.filter(g => g.rsvpStatus === RsvpStatus.Confirmed);
    const totalAttendees = confirmedGuests.reduce((sum, guest) => sum + guest.attendees, 0);
    const declinedCount = guests.filter(g => g.rsvpStatus === RsvpStatus.Declined).length;
    const pendingCount = guests.filter(g => g.rsvpStatus === RsvpStatus.Pending).length;

    return (
        <div className="max-w-7xl mx-auto p-4 md:p-8">
            <header className="mb-8">
                 <Link to="/" className="text-sm text-stone-600 hover:text-stone-800 mb-2 block">&larr; Volver al Dashboard</Link>
                <h1 className="font-serif text-4xl font-bold text-stone-800">RSVP para: {invitation.eventName}</h1>
                <p className="text-stone-500 mt-1">Monitorea las respuestas de tus invitados en tiempo real.</p>
            </header>

            {/* Scorecards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-green-100 p-6 rounded-lg shadow">
                    <h2 className="text-lg font-bold text-green-800">Asistentes Confirmados</h2>
                    <p className="text-5xl font-bold text-green-700 mt-2">{totalAttendees}</p>
                    <p className="text-sm text-green-600">{confirmedGuests.length} grupos confirmados</p>
                </div>
                 <div className="bg-red-100 p-6 rounded-lg shadow">
                    <h2 className="text-lg font-bold text-red-800">No Asistirán</h2>
                    <p className="text-5xl font-bold text-red-700 mt-2">{declinedCount}</p>
                </div>
                 <div className="bg-gray-100 p-6 rounded-lg shadow">
                    <h2 className="text-lg font-bold text-gray-800">Pendientes</h2>
                    <p className="text-5xl font-bold text-gray-700 mt-2">{pendingCount}</p>
                </div>
            </div>

            {/* Guest List */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre del Invitado</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estatus</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"># Asistentes</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mensaje</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {guests.map((guest: Guest) => (
                                <tr key={guest.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">{guest.name}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <RsvpStatusBadge status={guest.rsvpStatus} />
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-center">{guest.attendees > 0 ? guest.attendees : '-'}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{guest.message || '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default RsvpManager;
