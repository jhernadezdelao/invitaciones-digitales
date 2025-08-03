
import React, { useState } from 'react';
import { RsvpStatus, Guest } from '../../types';
import { CheckCircleIcon } from '../Icons';

export interface RsvpTheme {
    buttonClasses: string;
    activeButtonClasses: string;
    inputClasses: string;
    submitButtonClasses: string;
    successContainerClasses: string;
    successIconClasses: string;
    successTitleClasses: string;
    successTextClasses: string;
}

interface RsvpFormProps {
    guest?: Guest;
    onRsvp: (status: RsvpStatus, attendees: number, message: string) => void;
    theme: RsvpTheme;
}

export const RsvpForm: React.FC<RsvpFormProps> = ({ guest, onRsvp, theme }) => {
    const [status, setStatus] = useState<RsvpStatus | null>(null);
    const [attendees, setAttendees] = useState(1);
    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (status) {
            onRsvp(status, status === RsvpStatus.Confirmed ? attendees : 0, message);
            setSubmitted(true);
        }
    };
    
    if (submitted || !guest) {
        const messageText = guest ? "Tu respuesta ha sido registrada." : "Gracias, tu respuesta ya ha sido registrada."
        return (
            <div className={theme.successContainerClasses}>
                <CheckCircleIcon className={theme.successIconClasses} />
                <h3 className={theme.successTitleClasses}>¡Gracias!</h3>
                <p className={theme.successTextClasses}>{messageText}</p>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <div className="flex justify-center space-x-4">
                    <button type="button" onClick={() => setStatus(RsvpStatus.Confirmed)} className={`${theme.buttonClasses} ${status === RsvpStatus.Confirmed ? theme.activeButtonClasses : ''}`}>
                        Sí, Asistiré
                    </button>
                    <button type="button" onClick={() => setStatus(RsvpStatus.Declined)} className={`${theme.buttonClasses} ${status === RsvpStatus.Declined ? theme.activeButtonClasses : ''}`}>
                        No Podré Asistir
                    </button>
                </div>
            </div>
            {status === RsvpStatus.Confirmed && (
                <div className="max-w-xs mx-auto text-left transition-opacity duration-500 opacity-100">
                    <label htmlFor="attendees" className="block text-sm font-medium mb-1">Número de Asistentes</label>
                    <input type="number" id="attendees" value={attendees} onChange={(e) => setAttendees(Math.max(1, parseInt(e.target.value)))} className={theme.inputClasses} min="1" />
                </div>
            )}
             <div className="max-w-xs mx-auto text-left">
                    <label htmlFor="message" className="block text-sm font-medium mb-1">Mensaje para los anfitriones (opcional)</label>
                    <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={3} className={theme.inputClasses} placeholder="¡Felicidades!"></textarea>
                </div>
            <div>
                <button type="submit" disabled={!status} className={theme.submitButtonClasses}>
                    Enviar Confirmación
                </button>
            </div>
        </form>
    );
};
