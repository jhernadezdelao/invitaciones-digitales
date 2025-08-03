
import React from 'react';
import { Link } from 'react-router-dom';
import { useInvitationData } from '../hooks/useInvitationData';
import { InvitationDetails } from '../types';
import { PlusCircleIcon, PencilIcon, EyeIcon, UsersIcon } from '../components/Icons';

const InvitationCard: React.FC<{ invitation: InvitationDetails }> = ({ invitation }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
        <img src={invitation.mainPhotoUrl} alt={invitation.eventName} className="w-full h-48 object-cover" />
        <div className="p-5">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${invitation.status === 'Publicada' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {invitation.status}
            </span>
            <h3 className="font-serif text-2xl font-bold text-stone-800 mt-3">{invitation.eventName}</h3>
            <p className="text-stone-500 text-sm mt-1">{new Date(invitation.mainDate).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>
        </div>
        <div className="px-5 py-3 bg-gray-50 border-t flex justify-end space-x-2">
            <Link to={`/invite/${invitation.id}`} title="Previsualizar" className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-100 rounded-full transition-colors">
                <EyeIcon className="w-5 h-5" />
            </Link>
            <Link to={`/rsvp/${invitation.id}`} title="Ver RSVPs" className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-100 rounded-full transition-colors">
                <UsersIcon className="w-5 h-5" />
            </Link>
            <Link to={`/edit/${invitation.id}`} title="Editar" className="p-2 text-gray-500 hover:text-yellow-600 hover:bg-yellow-100 rounded-full transition-colors">
                <PencilIcon className="w-5 h-5" />
            </Link>
        </div>
    </div>
);


const OrganizerDashboard: React.FC = () => {
    const { invitations } = useInvitationData();

    return (
        <div className="max-w-7xl mx-auto p-4 md:p-8">
            <header className="flex justify-between items-center mb-8">
                <h1 className="font-serif text-4xl font-bold text-stone-800">Mis Invitaciones</h1>
                 <Link to="/edit/new" className="inline-flex items-center px-4 py-2 bg-stone-700 text-white rounded-lg hover:bg-stone-800 transition-colors shadow-sm">
                    <PlusCircleIcon className="w-5 h-5 mr-2" />
                    Crear Invitación
                </Link>
            </header>
            
            {invitations.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {invitations.map(inv => <InvitationCard key={inv.id} invitation={inv} />)}
                </div>
            ) : (
                <div className="text-center py-20 border-2 border-dashed border-gray-300 rounded-lg">
                    <h2 className="text-xl font-semibold text-gray-700">No tienes invitaciones todavía.</h2>
                    <p className="text-gray-500 mt-2">¡Comienza creando tu primera invitación!</p>
                     <Link to="/edit/new" className="mt-6 inline-flex items-center px-4 py-2 bg-stone-700 text-white rounded-lg hover:bg-stone-800 transition-colors">
                        <PlusCircleIcon className="w-5 h-5 mr-2" />
                        Crear Invitación
                    </Link>
                </div>
            )}
        </div>
    );
};

export default OrganizerDashboard;
