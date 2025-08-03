
import React, { useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useInvitationData } from '../hooks/useInvitationData';
import { RsvpStatus } from '../types';
import { templateCatalog, TemplateComponentProps } from '../config/templateCatalog';
import DefaultTemplate from '../components/templates/shared/DefaultTemplate';


const InvitationView: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { getInvitationById, getGuestsByInvitationId, updateGuestRsvp } = useInvitationData();
    
    const guestToRsvp = useMemo(() => {
        if (!id) return undefined;
        const guests = getGuestsByInvitationId(id);
        return guests.find(g => g.rsvpStatus === RsvpStatus.Pending);
    }, [id, getGuestsByInvitationId]);

    if (!id) return <Navigate to="/" />;
    
    const invitation = getInvitationById(id);

    if (!invitation) {
        return <div className="text-center p-10 font-serif text-2xl text-stone-700">Invitación no encontrada.</div>;
    }
    
    const handleRsvp = (status: RsvpStatus, attendees: number, message: string) => {
        if(guestToRsvp) {
             updateGuestRsvp(guestToRsvp.id, status, attendees, message);
        }
    };

    const templateProps: TemplateComponentProps = {
        invitation,
        guestToRsvp,
        onRsvp: handleRsvp,
    };

    const TemplateComponent = templateCatalog[invitation.eventType]?.find(t => t.id === invitation.template)?.component || DefaultTemplate;

    return <TemplateComponent {...templateProps} />;
};

export default InvitationView;
