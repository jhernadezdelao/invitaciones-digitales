
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useInvitationData } from '../hooks/useInvitationData';
import { InvitationDetails, ItineraryItem, SpecialMention, EventType } from '../types';
import { PlusCircleIcon, TrashIcon } from '../components/Icons';
import { templateCatalog } from '../config/templateCatalog';


const InvitationEditor: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { getInvitationById, updateInvitation, createInvitation } = useInvitationData();
    
    const isNew = id === 'new';
    const [invitation, setInvitation] = useState<Partial<InvitationDetails>>({});
    const [step, setStep] = useState(isNew ? 1 : 2);

    useEffect(() => {
        if (!isNew && id) {
            const existingInvitation = getInvitationById(id);
            if (existingInvitation) {
                setInvitation(existingInvitation);
                setStep(2);
            } else {
                navigate('/'); 
            }
        }
    }, [id, isNew, getInvitationById, navigate]);

    const handleSelectEventType = (eventType: EventType) => {
        setInvitation({
            eventType,
            template: templateCatalog[eventType][0].id, // Default to first template of type
            eventName: '',
            hostNames: '',
            mainDate: '',
            mainTime: '18:00',
            mainLocation: '',
            mainLocationUrl: 'https://maps.google.com',
            welcomeMessage: '',
            mainPhotoUrl: 'https://picsum.photos/1200/800',
            status: 'Borrador',
            itinerary: [],
            specialMentions: [],
            padrinos: [],
            courtOfHonor: [],
        });
        setStep(2);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setInvitation(prev => ({ ...prev, [name]: value }));
    };

    const handleDynamicListChange = (listName: 'itinerary' | 'specialMentions' | 'padrinos' | 'courtOfHonor', index: number, field: keyof ItineraryItem | keyof SpecialMention, value: string | string[]) => {
        setInvitation(prev => {
            const list = [...(prev[listName] || [])] as any[];
            list[index] = { ...list[index], [field]: value };
            return { ...prev, [listName]: list };
        });
    };

    const addDynamicListItem = (listName: 'itinerary' | 'specialMentions' | 'padrinos' | 'courtOfHonor') => {
        const newItem = listName === 'itinerary' ? { time: '20:00', activity: '', description: '' } : { title: '', names: [] };
        setInvitation(prev => ({
            ...prev,
            [listName]: [...(prev[listName] || []), newItem]
        }));
    };

    const removeDynamicListItem = (listName: 'itinerary' | 'specialMentions' | 'padrinos' | 'courtOfHonor', index: number) => {
        setInvitation(prev => ({
            ...prev,
            [listName]: (prev[listName] || []).filter((_, i) => i !== index)
        }));
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isNew) {
            const newId = `inv-${Date.now()}`;
            createInvitation({ ...invitation, id: newId } as InvitationDetails);
        } else {
            updateInvitation(invitation as InvitationDetails);
        }
        navigate('/');
    };
    
    if (step === 1) {
        return (
            <div className="max-w-4xl mx-auto p-4 md:p-8 text-center">
                <header className="mb-12">
                    <h1 className="font-serif text-4xl font-bold text-stone-800">Crear Nueva Invitación</h1>
                    <p className="text-stone-500 mt-2 text-xl">Primero, elige el tipo de evento.</p>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {Object.keys(templateCatalog).map(key => {
                       const eventType = key as EventType;
                       const { name, thumbnailUrl } = templateCatalog[eventType][0]; // Use first template for visuals
                       return (
                           <button key={eventType} onClick={() => handleSelectEventType(eventType)} className="block p-4 bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all text-center">
                               <img src={thumbnailUrl} alt={name} className="w-full h-48 object-cover rounded-md mb-4"/>
                               <h2 className="font-serif text-2xl font-bold text-stone-700 capitalize">{eventType === 'xv' ? 'XV Años' : eventType}</h2>
                           </button>
                       )
                   })}
                </div>
            </div>
        );
    }
    
    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8">
            <header className="mb-8">
                <h1 className="font-serif text-4xl font-bold text-stone-800">
                    {isNew ? 'Crear Nueva Invitación' : 'Editar Invitación'}
                </h1>
                <p className="text-stone-500 mt-1">Completa los detalles de tu evento de <span className="font-bold capitalize">{invitation.eventType === 'xv' ? 'XV Años' : invitation.eventType}</span>.</p>
            </header>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-8">
                
                {/* --- Template Selector --- */}
                <fieldset className="border-b pb-8">
                    <legend className="text-lg font-serif font-semibold text-stone-700 mb-4">Elige una Plantilla</legend>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {(templateCatalog[invitation.eventType!] || []).map(template => (
                             <label key={template.id} className={`block rounded-lg overflow-hidden border-4 transition-all ${invitation.template === template.id ? 'border-stone-700 shadow-xl' : 'border-transparent'}`}>
                                <input type="radio" name="template" value={template.id} checked={invitation.template === template.id} onChange={handleChange} className="sr-only"/>
                                <img src={template.thumbnailUrl} alt={template.name} className="w-full h-32 object-cover cursor-pointer" />
                                <span className="block text-center text-sm p-2 bg-gray-50 text-gray-700">{template.name}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b pb-8">
                    <div>
                        <label htmlFor="eventName" className="block text-sm font-bold text-gray-700 mb-1">Nombre del Evento</label>
                        <input type="text" name="eventName" id="eventName" value={invitation.eventName} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" required />
                    </div>
                     <div>
                        <label htmlFor="hostNames" className="block text-sm font-bold text-gray-700 mb-1">Nombre(s) del Festejado(a/s)</label>
                        <input type="text" name="hostNames" id="hostNames" value={invitation.hostNames} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" required />
                    </div>
                </fieldset>

                <fieldset className="border-b pb-8">
                    <legend className="text-lg font-serif font-semibold text-stone-700 mb-4">Fecha y Ubicación Principal</legend>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <label htmlFor="mainDate" className="block text-sm font-bold text-gray-700 mb-1">Fecha</label>
                            <input type="date" name="mainDate" id="mainDate" value={invitation.mainDate} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" required />
                        </div>
                        <div>
                            <label htmlFor="mainTime" className="block text-sm font-bold text-gray-700 mb-1">Hora</label>
                            <input type="time" name="mainTime" id="mainTime" value={invitation.mainTime} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" required />
                        </div>
                         <div className="md:col-span-2">
                            <label htmlFor="mainLocation" className="block text-sm font-bold text-gray-700 mb-1">Lugar</label>
                            <input type="text" name="mainLocation" id="mainLocation" value={invitation.mainLocation} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" placeholder="Ej: Hacienda Los Robles" />
                        </div>
                    </div>
                </fieldset>

                {/* --- Wedding-specific fields --- */}
                {invitation.eventType === 'wedding' && (
                <fieldset className="border-b pb-8">
                     <legend className="text-lg font-serif font-semibold text-stone-700 mb-4">Padres y Menciones de Boda</legend>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label htmlFor="parents_bride" className="block text-sm font-bold text-gray-700 mb-1">Padres de la Novia (separados por coma)</label>
                            <input type="text" name="parents_bride" id="parents_bride" value={(invitation.parents_bride || []).join(', ')} onChange={e => setInvitation(p => ({...p, parents_bride: e.target.value.split(',').map(n => n.trim())}))} className="w-full p-2 border border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <label htmlFor="parents_groom" className="block text-sm font-bold text-gray-700 mb-1">Padres del Novio (separados por coma)</label>
                            <input type="text" name="parents_groom" id="parents_groom" value={(invitation.parents_groom || []).join(', ')} onChange={e => setInvitation(p => ({...p, parents_groom: e.target.value.split(',').map(n => n.trim())}))} className="w-full p-2 border border-gray-300 rounded-md" />
                        </div>
                     </div>
                     <DynamicListEditor title="Menciones de Honor (Damas, Best men)" list={invitation.specialMentions || []} onAdd={() => addDynamicListItem('specialMentions')} onRemove={(i) => removeDynamicListItem('specialMentions', i)} onChange={(i, f, v) => handleDynamicListChange('specialMentions', i, f, v)} />
                </fieldset>
                )}
                
                {/* --- XV-specific fields --- */}
                {invitation.eventType === 'xv' && (
                <fieldset className="border-b pb-8">
                     <legend className="text-lg font-serif font-semibold text-stone-700 mb-4">Padrinos y Corte de Honor</legend>
                     <div className="space-y-6">
                        <DynamicListEditor title="Padrinos" list={invitation.padrinos || []} onAdd={() => addDynamicListItem('padrinos')} onRemove={(i) => removeDynamicListItem('padrinos', i)} onChange={(i, f, v) => handleDynamicListChange('padrinos', i, f, v)} />
                        <DynamicListEditor title="Corte de Honor (Chambelanes, Damas)" list={invitation.courtOfHonor || []} onAdd={() => addDynamicListItem('courtOfHonor')} onRemove={(i) => removeDynamicListItem('courtOfHonor', i)} onChange={(i, f, v) => handleDynamicListChange('courtOfHonor', i, f, v)} />
                     </div>
                </fieldset>
                )}

                 <fieldset className="border-b pb-8">
                    <legend className="text-lg font-serif font-semibold text-stone-700 mb-4">Itinerario del Evento</legend>
                    <DynamicListEditor isItinerary list={invitation.itinerary || []} onAdd={() => addDynamicListItem('itinerary')} onRemove={(i) => removeDynamicListItem('itinerary', i)} onChange={(i, f, v) => handleDynamicListChange('itinerary', i, f, v)} />
                </fieldset>

                <fieldset>
                     <legend className="text-lg font-serif font-semibold text-stone-700 mb-4">Mensaje y Foto</legend>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="welcomeMessage" className="block text-sm font-bold text-gray-700 mb-1">Mensaje de Bienvenida</label>
                            <textarea name="welcomeMessage" id="welcomeMessage" value={invitation.welcomeMessage} onChange={handleChange} rows={4} className="w-full p-2 border border-gray-300 rounded-md"></textarea>
                        </div>
                        <div>
                            <label htmlFor="mainPhotoUrl" className="block text-sm font-bold text-gray-700 mb-1">URL de Foto Principal</label>
                            <input type="url" name="mainPhotoUrl" id="mainPhotoUrl" value={invitation.mainPhotoUrl} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" />
                            {invitation.mainPhotoUrl && <img src={invitation.mainPhotoUrl} alt="Preview" className="w-full h-24 object-cover mt-2 rounded-md" />}
                        </div>
                     </div>
                </fieldset>

                 <div className="flex justify-end space-x-4 pt-4">
                    <Link to="/" className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100">
                        Cancelar
                    </Link>
                    <button type="submit" className="px-6 py-2 bg-stone-700 text-white rounded-lg hover:bg-stone-800">
                        {isNew ? 'Crear Invitación' : 'Guardar Cambios'}
                    </button>
                 </div>
            </form>
        </div>
    );
};


// Helper component for dynamic lists to reduce repetition
const DynamicListEditor: React.FC<{
    title?: string;
    list: (ItineraryItem[] | SpecialMention[]);
    onAdd: () => void;
    onRemove: (index: number) => void;
    onChange: (index: number, field: keyof ItineraryItem | keyof SpecialMention, value: string | string[]) => void;
    isItinerary?: boolean;
}> = ({ title, list, onAdd, onRemove, onChange, isItinerary }) => {
    return (
        <div>
            {title && <h3 className="text-md font-bold text-gray-600 mb-2">{title}</h3>}
            <div className="space-y-4">
                {(list as any[]).map((item, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-8 gap-3 items-center bg-gray-50 p-3 rounded-md">
                        {isItinerary ? (
                            <>
                                <input type="time" value={(item as ItineraryItem).time} onChange={(e) => onChange(index, 'time', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md md:col-span-2" />
                                <input type="text" placeholder="Actividad" value={(item as ItineraryItem).activity} onChange={(e) => onChange(index, 'activity', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md md:col-span-3" />
                                <input type="text" placeholder="Descripción (opcional)" value={(item as ItineraryItem).description} onChange={(e) => onChange(index, 'description', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md md:col-span-2" />
                            </>
                        ) : (
                            <>
                                <input type="text" placeholder="Título (Ej: Padrinos)" value={(item as SpecialMention).title} onChange={(e) => onChange(index, 'title', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md md:col-span-3" />
                                <textarea placeholder="Nombres, separados por comas" value={((item as SpecialMention).names || []).join(', ')} onChange={(e) => onChange(index, 'names', e.target.value.split(',').map(n => n.trim()))} rows={1} className="w-full p-2 border border-gray-300 rounded-md md:col-span-4"></textarea>
                            </>
                        )}
                         <TrashIcon onClick={() => onRemove(index)} className="w-8 h-8 p-1 text-red-500 hover:bg-red-100 rounded-full cursor-pointer transition-colors md:col-span-1 justify-self-center"/>
                    </div>
                ))}
            </div>
             <button type="button" onClick={onAdd} className="mt-4 inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-stone-600 hover:bg-stone-700">
                <PlusCircleIcon className="w-5 h-5 mr-2" />
                Añadir
            </button>
        </div>
    );
};

export default InvitationEditor;
